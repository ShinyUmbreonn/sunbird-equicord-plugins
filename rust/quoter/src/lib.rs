//! Port of Equicord's Quoter: "Quote" in a message's menu makes a picture of
//! the message with its author, to send or to save.

use std::cell::RefCell;

use exports::sunbird::plugin::ui_handler::Event;
use quote_card::{Emoji, HEIGHT, Picture, Quote, Text as CardText, WIDTH, draw, to_gif, to_png};
use sunbird::plugin::{
   discord::Response,
   discord_write::{Write, WriteMethod, send},
   entities::Message,
   files::{FileError, save_as},
   http::{Method, Request, fetch},
   json::Value,
   log::{Level, write},
   storage,
   types::{Icon, Place},
   ui::{
      Action, Align, Button, ButtonStyle, Choice, Component, Dialog, DialogSize, Image, Input, InputStyle, MessageAction,
      Mounted, Node, Space, Stack, Text, TextStyle, Toggle, UiError, add_message_action, open_dialog, toast,
   },
};

const CDN: &str = "https://cdn.discordapp.com";
const TWEMOJI: &str = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/72x72";
const SAVED: &str = "options";
/// Each is a download, one after another.
const MOST_EMOJIS: usize = 40;

#[derive(Clone, Copy, PartialEq, Eq, sunbird_sdk::Tag)]
enum Hook {
   Menu,
   Dialog,
   Grayscale,
   Gif,
   ShowWatermark,
   Watermark,
   Export,
   Send,
}

#[derive(Clone)]
struct Options {
   grayscale:      bool,
   gif:            bool,
   show_watermark: bool,
   watermark:      String,
}

impl Options {
   fn load() -> Self {
      let saved = storage::get(SAVED).and_then(|json| Value::parse(&json));
      let on = |key| saved.as_ref().and_then(|s| s.get(key)?.boolean()).unwrap_or(false);
      Self {
         grayscale:      on("grayscale"),
         gif:            on("gif"),
         show_watermark: on("showWatermark"),
         watermark:      saved
            .as_ref()
            .and_then(|s| s.get("watermark")?.text())
            .unwrap_or_else(|| "Made with Sunbird".to_owned()),
      }
   }

   fn save(&self) {
      let json = format!(
         r#"{{"grayscale":{},"gif":{},"showWatermark":{},"watermark":{}}}"#,
         self.grayscale,
         self.gif,
         self.show_watermark,
         quoted(&self.watermark)
      );
      if storage::set(SAVED, &json).is_err() {
         write(Level::Warn, "the quote options were not saved");
      }
   }
}

/// What a quote needs of its message.
#[derive(Clone)]
struct Quoted {
   channel:  u64,
   text:     String,
   name:     String,
   username: String,
   avatar:   String,
}

struct Open {
   quoted:  Quoted,
   options: Options,
   /// The switches, to redraw as they change.
   toggles: Vec<(Hook, Node)>,
   /// Export and Send, off while one of them works.
   buttons: Vec<(Hook, Node)>,
   busy:    bool,
   _dialog: Mounted,
}

thread_local! {
   static OPEN: RefCell<Option<Open>> = const { RefCell::new(None) };
   static ACTION: RefCell<Option<Action>> = const { RefCell::new(None) };
}

/// `text` as a JSON string.
fn quoted(text: &str) -> String {
   let mut out = String::from("\"");
   for c in text.chars() {
      match c {
         '"' => out.push_str("\\\""),
         '\\' => out.push_str("\\\\"),
         c if c.is_control() => out.push_str(&format!("\\u{:04x}", u32::from(c))),
         c => out.push(c),
      }
   }
   out.push('"');
   out
}

/// `<@id>` as `@username`, for the people the message mentions.
fn named_mentions(content: &str, mentions: &[(u64, String)]) -> String {
   mentions.iter().fold(content.to_owned(), |text, (id, name)| {
      let name = format!("@{name}");
      text.replace(&format!("<@{id}>"), &name).replace(&format!("<@!{id}>"), &name)
   })
}

fn read(message: &Message) -> Option<Quoted> {
   let json = message.json();
   let author = json.get("author")?;
   let text = |value: &Value, key: &str| value.get(key).and_then(|v| v.text()).filter(|v| !v.is_empty());
   let id = author.get("id")?.unsigned()?;
   let username = text(&author, "username")?;
   let mentions = json
      .get("mentions")
      .map(|list| list.items())
      .unwrap_or_default()
      .iter()
      .filter_map(|user| Some((user.get("id")?.unsigned()?, text(user, "username")?)))
      .collect::<Vec<_>>();
   Some(Quoted {
      channel:  message.channel()?,
      text:     named_mentions(&message.content()?, &mentions),
      name:     text(&author, "global_name").unwrap_or_else(|| username.clone()),
      avatar:   text(&author, "avatar").map_or_else(
         || format!("{CDN}/embed/avatars/{}.png", (id >> 22) % 6),
         |hash| format!("{CDN}/avatars/{id}/{hash}.png?size=512"),
      ),
      username,
   })
}

fn node(tag: Hook, component: &Component) -> Result<Node, UiError> {
   Node::create(tag.into(), component)
}

const fn stack(gap: Space, align: Align) -> Stack {
   Stack { gap, align, wrap: false }
}

fn text(value: String, style: TextStyle) -> Component {
   Component::Text(Text { value, style, color: None })
}

fn toggle(tag: Hook, options: &Options) -> Component {
   let (label, on) = match tag {
      Hook::Grayscale => ("Grayscale", options.grayscale),
      Hook::Gif => ("Save as GIF", options.gif),
      _ => ("Show Watermark", options.show_watermark),
   };
   Component::Toggle(Toggle { label: label.to_owned(), on })
}

fn button(tag: Hook, busy: bool) -> Component {
   let (label, style) = match tag {
      Hook::Send => ("Send", ButtonStyle::Primary),
      _ => ("Export", ButtonStyle::Secondary),
   };
   Component::Button(Button {
      label: if busy { "Working…" } else { label }.to_owned(),
      icon: None,
      style,
      active: false,
      disabled: busy,
   })
}

fn open(quoted: Quoted) -> Result<Open, UiError> {
   let options = Options::load();
   let root = node(Hook::Dialog, &Component::Column(stack(Space::Md, Align::Stretch)))?;

   // Dialogs draw pictures from the web only, so the preview is the quote laid
   // out in text beside the avatar.
   let preview = node(Hook::Dialog, &Component::Row(stack(Space::Lg, Align::Center)))?;
   let picture = Image { url: quoted.avatar.clone(), width: 128, height: 128 };
   preview.insert(&node(Hook::Dialog, &Component::Image(picture))?, None);
   let words = node(Hook::Dialog, &Component::Column(stack(Space::Xs, Align::Start)))?;
   let mut short = quoted.text.chars().take(280).collect::<String>();
   if short.len() < quoted.text.len() {
      short.push('…');
   }
   for (value, style) in [
      (short, TextStyle::Heading),
      (format!("- {}", quoted.name), TextStyle::Body),
      (format!("@{}", quoted.username), TextStyle::Muted),
   ] {
      words.insert(&node(Hook::Dialog, &text(value, style))?, None);
   }
   preview.insert(&words, None);
   root.insert(&preview, None);

   let mut toggles = Vec::new();
   for tag in [Hook::Grayscale, Hook::Gif, Hook::ShowWatermark] {
      let made = node(tag, &toggle(tag, &options))?;
      root.insert(&made, None);
      toggles.push((tag, made));
   }
   root.insert(
      &node(
         Hook::Watermark,
         &Component::Input(Input {
            initial:     options.watermark.clone(),
            placeholder: "Watermark text (max 32 characters)".to_owned(),
            style:       InputStyle::Plain,
            multiline:   false,
         }),
      )?,
      None,
   );

   let footer = node(Hook::Dialog, &Component::Row(stack(Space::Sm, Align::Center)))?;
   let mut buttons = Vec::new();
   for tag in [Hook::Export, Hook::Send] {
      let made = node(tag, &button(tag, false))?;
      footer.insert(&made, None);
      buttons.push((tag, made));
   }
   let dialog = open_dialog(
      &Dialog { title: "Catch Them In 4K.".to_owned(), subtitle: None, size: DialogSize::Medium },
      &root,
      Some(&footer),
   )?;
   Ok(Open { quoted, options, toggles, buttons, busy: false, _dialog: dialog })
}

async fn download(url: String) -> Result<Picture, String> {
   let response = fetch(Request { method: Method::Get, url, headers: vec![], body: None })
      .await
      .map_err(|err| format!("{err:?}"))?;
   if response.status != 200 {
      return Err(format!("HTTP {}", response.status));
   }
   Picture::from_png(&response.body)
}

/// `text` with the pictures of its emojis. One that doesn't load leaves a gap.
async fn with_emojis(text: &str) -> CardText {
   let mut text = CardText::new(text);
   for at in 0..text.emojis.len().min(MOST_EMOJIS) {
      let url = match &text.emojis[at] {
         Emoji::Custom(id) => format!("{CDN}/emojis/{id}.png?size=64"),
         Emoji::Unicode(name) => format!("{TWEMOJI}/{name}.png"),
      };
      match download(url).await {
         Ok(picture) => text.drawn[at] = Some(picture),
         Err(err) => write(Level::Warn, &format!("an emoji did not load: {err}")),
      }
   }
   text
}

async fn picture(quoted: &Quoted, options: &Options) -> Result<Vec<u8>, String> {
   let avatar = download(quoted.avatar.clone())
      .await
      .map_err(|err| format!("Couldn't load the avatar ({err})"))?;
   let text = with_emojis(&quoted.text).await;
   let name = with_emojis(&quoted.name).await;
   let pixels = draw(&Quote {
      avatar:    &avatar,
      text:      &text,
      name:      &name,
      username:  &CardText::new(&quoted.username),
      watermark: if options.show_watermark { options.watermark.trim() } else { "" },
      grayscale: options.grayscale,
   });
   let encode = if options.gif { to_gif } else { to_png };
   encode(&pixels, WIDTH, HEIGHT)
}

/// Quoter's name for the file: how the quote starts, and who said it.
fn file_name(quoted: &Quoted, options: &Options) -> String {
   let start = quoted.text.split_whitespace().take(6).collect::<Vec<_>>().join(" ");
   let start = start
      .chars()
      .filter(|c| !c.is_control() && !r#"/\:*?"<>|"#.contains(*c))
      .take(10)
      .collect::<String>();
   let start = start.trim();
   let start = if start.is_empty() { "quote" } else { start };
   format!("{start} - {}.{}", quoted.username, if options.gif { "gif" } else { "png" })
}

async fn post(path: String, body: String) -> Result<Response, String> {
   let response = send(Write { method: WriteMethod::Post, path, body: Some(body) })
      .await
      .map_err(|err| format!("Couldn't reach Discord ({})", err.name()))?;
   if (200..300).contains(&response.status) {
      return Ok(response);
   }
   let why = Value::parse(&response.body).and_then(|body| body.get("message")?.text());
   Err(format!("Discord refused the quote ({})", why.unwrap_or_else(|| response.status.to_string())))
}

/// Sends the picture as Discord's own client does: ask for a place to upload
/// to, upload, then send a message that names the upload.
async fn send_quote(quoted: &Quoted, name: &str, bytes: Vec<u8>) -> Result<(), String> {
   let (channel, name) = (quoted.channel, self::quoted(name));
   let slot = post(
      format!("/channels/{channel}/attachments"),
      format!(r#"{{"files":[{{"id":"0","filename":{name},"file_size":{}}}]}}"#, bytes.len()),
   )
   .await?;
   let place = Value::parse(&slot.body).and_then(|body| {
      let slot = body.get("attachments")?.items().into_iter().next()?;
      Some((slot.get("upload_url")?.text()?, slot.get("upload_filename")?.text()?))
   });
   let Some((url, uploaded)) = place else {
      return Err("Discord gave no place to upload the quote to".to_owned());
   };
   let response = fetch(Request {
      method: Method::Put,
      url,
      headers: vec![("Content-Type".to_owned(), "application/octet-stream".to_owned())],
      body: Some(bytes),
   })
   .await
   .map_err(|err| format!("The upload failed ({err:?})"))?;
   if !(200..300).contains(&response.status) {
      return Err(format!("The upload failed (HTTP {})", response.status));
   }
   post(
      format!("/channels/{channel}/messages"),
      format!(
         r#"{{"content":"","attachments":[{{"id":"0","filename":{name},"uploaded_filename":{}}}]}}"#,
         self::quoted(&uploaded)
      ),
   )
   .await
   .map(drop)
}

/// False when the person closed the Save As window.
async fn export(name: &str, bytes: Vec<u8>) -> Result<bool, String> {
   let failed = |err| {
      match err {
         FileError::AlreadyExists => "There is a file with that name already, pick another",
         FileError::NotOnThisPlatform => "Saving files works on desktop only",
         FileError::InvalidName => "That name doesn't work for a file",
         FileError::Dialog => "The Save As window didn't open",
         FileError::Disk => "The file couldn't be written",
      }
      .to_owned()
   };
   let Some(file) = save_as(name.to_owned()).await.map_err(failed)? else {
      return Ok(false);
   };
   for chunk in bytes.chunks(64 * 1024) {
      file.write(chunk.to_vec()).await.map_err(failed)?;
   }
   Ok(true)
}

fn set_busy(busy: bool) {
   OPEN.with_borrow_mut(|open| {
      if let Some(open) = open {
         open.busy = busy;
         for (tag, node) in &open.buttons {
            let _ = node.update(&button(*tag, busy));
         }
      }
   });
}

async fn finish(tag: Hook) {
   let Some((quoted, options)) = OPEN.with_borrow(|open| {
      let open = open.as_ref().filter(|open| !open.busy)?;
      Some((open.quoted.clone(), open.options.clone()))
   }) else {
      return;
   };
   set_busy(true);
   let name = file_name(&quoted, &options);
   let done = match picture(&quoted, &options).await {
      Ok(bytes) if tag == Hook::Send => send_quote(&quoted, &name, bytes).await.map(|()| true),
      Ok(bytes) => export(&name, bytes).await,
      Err(err) => Err(err),
   };
   set_busy(false);
   match done {
      Ok(true) if tag == Hook::Send => OPEN.set(None),
      Ok(true) => toast("Quote saved"),
      Ok(false) => {},
      Err(err) => {
         write(Level::Warn, &format!("quote: {err}"));
         toast(&err);
      },
   }
}

struct Quoter;

#[sunbird_sdk::plugin(
   grants: [discord_write, http, files],
   description: "Quote in a message's menu makes a picture of it with its author's avatar, to send or save. In color or grayscale, as PNG or GIF (port of Equicord's Quoter)",
   version: "1.0.0",
   author: "sunbird-equicord-ports",
   tags: Hook,
   platform: "desktop",
)]
impl Plugin for Quoter {
   async fn init() -> Result<(), String> {
      let action = add_message_action(Hook::Menu.into(), &MessageAction {
         row:         Choice {
            label:  "Quote".to_owned(),
            icon:   Some(Icon::Svg(
               r#"<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21 3C21.55 3 22 3.45 22 4V18C22 18.55 21.55 19 21 19H6.46L2 22.5V4C2 3.45 2.45 3 3 3H21ZM10.96 7.41C9.05 8.24 7.8 9.6 7.8 11.6C7.8 13.1 8.7 14 9.9 14C11 14 11.8 13.2 11.8 12.1C11.8 11 11 10.3 10 10.3C9.9 10.3 9.7 10.3 9.6 10.4C9.8 9.6 10.6 8.8 11.5 8.4L10.96 7.41ZM15.86 7.41C13.95 8.24 12.7 9.6 12.7 11.6C12.7 13.1 13.6 14 14.8 14C15.9 14 16.7 13.2 16.7 12.1C16.7 11 15.9 10.3 14.9 10.3C14.8 10.3 14.6 10.3 14.5 10.4C14.7 9.6 15.5 8.8 16.4 8.4L15.86 7.41Z"/></svg>"#
                  .to_owned(),
            )),
            danger: false,
         },
         priority:    0,
         conditional: true,
         children:    vec![],
      })
      .map_err(|err| err.name())?;
      ACTION.set(Some(action));
      Ok(())
   }

   fn action_visible(_tag: Hook, message: &Message) -> bool {
      message.content().is_some_and(|content| !content.trim().is_empty())
   }

   async fn message_action(_tag: Hook, _child: Option<u32>, message: &Message) {
      let Some(quoted) = read(message) else {
         toast("Discord doesn't have this message loaded");
         return;
      };
      // Closes the one before first.
      OPEN.set(None);
      match open(quoted) {
         Ok(opened) => OPEN.set(Some(opened)),
         Err(err) => {
            write(Level::Warn, &format!("the quote dialog did not open: {}", err.name()));
            toast("The quote window didn't open");
         },
      }
   }

   async fn ui_event(tag: Hook, event: Event, _place: Place) {
      match (tag, event) {
         (Hook::Dialog, Event::Dismissed) => OPEN.set(None),
         (Hook::Export | Hook::Send, Event::Press) => finish(tag).await,
         (Hook::Watermark, Event::Input(text)) => {
            OPEN.with_borrow_mut(|open| {
               if let Some(open) = open {
                  open.options.watermark = text.chars().take(32).collect();
                  open.options.save();
               }
            });
         },
         (_, Event::Toggled(on)) => {
            OPEN.with_borrow_mut(|open| {
               let Some(open) = open else { return };
               match tag {
                  Hook::Grayscale => open.options.grayscale = on,
                  Hook::Gif => open.options.gif = on,
                  Hook::ShowWatermark => open.options.show_watermark = on,
                  _ => return,
               }
               open.options.save();
               for (which, node) in &open.toggles {
                  if *which == tag {
                     let _ = node.update(&toggle(tag, &open.options));
                  }
               }
            });
         },
         _ => {},
      }
   }
}
