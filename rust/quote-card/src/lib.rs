//! Draws a quote the way Equicord's Quoter does: the author's avatar on the
//! left fading into black, and the quote, their name and their username on the
//! right. No Discord in here, so `cargo test` can look at the result.

use ab_glyph::{Font, FontRef, GlyphId, PxScale, ScaleFont, point};

pub const WIDTH: usize = 1200;
pub const HEIGHT: usize = 600;
// Quoter's own numbers (types.ts).
const FADE: usize = 400;
const TEXT_X: f32 = 640.0;
const TEXT_WIDTH: f32 = 520.0;
const TEXT_HEIGHT: f32 = 480.0;
const LARGEST: f32 = 42.0;
const SMALLEST: f32 = 18.0;
const LINE: f32 = 1.25;
const NAME_GAP: f32 = 60.0;
const USERNAME_GAP: f32 = 10.0;
const EMOJI: f32 = 1.15;

const WHITE: [u8; 3] = [255; 3];
const GREY: [u8; 3] = [0x88; 3];

/// RGBA pixels.
#[derive(Clone)]
pub struct Picture {
   pub width:  usize,
   pub height: usize,
   pub pixels: Vec<u8>,
}

/// Where the picture of an emoji comes from.
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum Emoji {
   /// A server's own, by its id.
   Custom(String),
   /// Twemoji's file name, like `1f1ef-1f1f5`.
   Unicode(String),
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Piece {
   Char(char),
   /// An index into [`Text::emojis`].
   Emoji(usize),
}

/// Text taken apart into letters and emojis.
#[derive(Clone, Default)]
pub struct Text {
   pieces:     Vec<Piece>,
   pub emojis: Vec<Emoji>,
   /// One per emoji, once loaded.
   pub drawn:  Vec<Option<Picture>>,
}

pub struct Quote<'a> {
   pub avatar:    &'a Picture,
   pub text:      &'a Text,
   pub name:      &'a Text,
   pub username:  &'a Text,
   pub watermark: &'a str,
   pub grayscale: bool,
}

fn is_emoji(c: char) -> bool {
   matches!(u32::from(c),
      0x231A..=0x231B | 0x23E9..=0x23F3 | 0x25FD..=0x25FE | 0x2614..=0x2615 | 0x2648..=0x2653 | 0x267F | 0x2693
      | 0x26A1 | 0x26AA..=0x26AB | 0x26BD..=0x26BE | 0x26C4..=0x26C5 | 0x26CE | 0x26D4 | 0x26EA | 0x26F2..=0x26F5
      | 0x26FA | 0x26FD | 0x2705 | 0x270A..=0x270B | 0x2728 | 0x274C | 0x274E | 0x2753..=0x2755 | 0x2757
      | 0x2764 | 0x2795..=0x2797 | 0x27B0 | 0x27BF | 0x2B1B..=0x2B1C | 0x2B50 | 0x2B55
      | 0x1F004 | 0x1F0CF | 0x1F18E | 0x1F191..=0x1F19A | 0x1F1E6..=0x1F1FF | 0x1F201..=0x1F251
      | 0x1F300..=0x1F64F | 0x1F680..=0x1F6FF | 0x1F7E0..=0x1F7EB | 0x1F90C..=0x1F9FF | 0x1FA70..=0x1FAFF)
}

/// Letters people take from other alphabets for looks, as plain ones.
fn plain(c: char) -> char {
   let code = u32::from(c);
   let letter = |at: u32| {
      let at = u8::try_from(at % 52).unwrap_or(0);
      char::from(if at < 26 { b'A' + at } else { b'a' + at - 26 })
   };
   match code {
      0x1D400..=0x1D6A3 => letter(code - 0x1D400),
      0x1D7CE..=0x1D7FF => char::from(b'0' + u8::try_from((code - 0x1D7CE) % 10).unwrap_or(0)),
      0xFF01..=0xFF5E => char::from_u32(code - 0xFEE0).unwrap_or(c),
      0x24B6..=0x24CF => letter(code - 0x24B6),
      0x24D0..=0x24E9 => letter(code - 0x24D0 + 26),
      _ => c,
   }
}

/// `<:name:id>` or `<a:name:id>` at the start of `text`: its id and length.
fn custom_emoji(text: &str) -> Option<(&str, usize)> {
   let rest = text.strip_prefix("<a:").or_else(|| text.strip_prefix("<:"))?;
   let (name, rest) = rest.split_once(':')?;
   let (id, _) = rest.split_once('>')?;
   let word = |s: &str| !s.is_empty() && s.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'_');
   (word(name) && !id.is_empty() && id.bytes().all(|b| b.is_ascii_digit()))
      .then(|| (id, text.len() - rest.len() + id.len() + 1))
}

/// The emoji at the start of `chars` as Twemoji names it, with how many
/// characters it takes.
fn unicode_emoji(chars: &[char]) -> Option<(String, usize)> {
   let first = *chars.first()?;
   let at = |i: usize| chars.get(i).copied();
   let flag = |c: char| ('\u{1F1E6}'..='\u{1F1FF}').contains(&c);
   let mut len = 1;
   if flag(first) {
      if !at(1).is_some_and(flag) {
         return None;
      }
      len = 2;
   } else if at(1) == Some('\u{FE0F}') || is_emoji(first) || at(1) == Some('\u{20E3}') {
      loop {
         match at(len) {
            Some('\u{FE0F}' | '\u{20E3}' | '\u{1F3FB}'..='\u{1F3FF}' | '\u{E0020}'..='\u{E007F}') => len += 1,
            Some('\u{200D}') if at(len + 1).is_some() => len += 2,
            _ => break,
         }
      }
   } else {
      return None;
   }
   let whole = &chars[..len];
   let joined = whole.contains(&'\u{200D}');
   let name = whole
      .iter()
      .filter(|&&c| joined || c != '\u{FE0F}')
      .map(|&c| format!("{:x}", u32::from(c)))
      .collect::<Vec<_>>()
      .join("-");
   Some((name, len))
}

impl Text {
   #[must_use]
   pub fn new(text: &str) -> Self {
      let mut out = Self::default();
      let mut rest = text;
      while let Some(c) = rest.chars().next() {
         if let Some((id, len)) = custom_emoji(rest) {
            out.emoji(Emoji::Custom(id.to_owned()));
            rest = &rest[len..];
            continue;
         }
         // An emoji is at most a family of four with skin colors.
         let ahead = rest.chars().take(16).collect::<Vec<_>>();
         if let Some((name, len)) = unicode_emoji(&ahead) {
            out.emoji(Emoji::Unicode(name));
            rest = &rest[ahead[..len].iter().map(|c| c.len_utf8()).sum()..];
            continue;
         }
         rest = &rest[c.len_utf8()..];
         let c = plain(c);
         // Marks and joiners that draw nothing of their own.
         if c == '\n' || !(c.is_control() || matches!(c, '\u{200B}'..='\u{200F}' | '\u{202A}'..='\u{202E}' | '\u{2060}'..='\u{2064}' | '\u{FE00}'..='\u{FE0F}' | '\u{FEFF}')) {
            out.pieces.push(Piece::Char(c));
         }
      }
      out
   }

   fn emoji(&mut self, emoji: Emoji) {
      let index = self.emojis.iter().position(|known| *known == emoji).unwrap_or_else(|| {
         self.emojis.push(emoji);
         self.drawn.push(None);
         self.emojis.len() - 1
      });
      self.pieces.push(Piece::Emoji(index));
   }
}

struct Fonts {
   regular: FontRef<'static>,
   italic:  FontRef<'static>,
}

impl Fonts {
   fn load() -> Self {
      let font = |bytes| FontRef::try_from_slice(bytes).expect("the bundled fonts parse");
      Self {
         regular: font(include_bytes!("../fonts/QuoteCardSans-Regular.ttf")),
         italic:  font(include_bytes!("../fonts/QuoteCardSans-Italic.ttf")),
      }
   }
}

/// A font at a CSS `font-size`.
struct Face<'a> {
   font: &'a FontRef<'static>,
   size: f32,
}

impl Face<'_> {
   /// `ab_glyph` scales by the font's height, CSS by its em.
   fn scale(&self) -> PxScale {
      PxScale::from(self.size * self.font.height_unscaled() / self.font.units_per_em().unwrap_or(2048.0))
   }

   fn glyph(&self, c: char) -> GlyphId {
      let id = self.font.glyph_id(c);
      if id.0 == 0 { self.font.glyph_id('□') } else { id }
   }

   fn width(&self, pieces: &[Piece]) -> f32 {
      let scaled = self.font.as_scaled(self.scale());
      let (mut width, mut last) = (0.0, None);
      for piece in pieces {
         match *piece {
            Piece::Char(c) => {
               let id = self.glyph(c);
               width += last.map_or(0.0, |last| scaled.kern(last, id)) + scaled.h_advance(id);
               last = Some(id);
            },
            Piece::Emoji(_) => {
               width += self.size * EMOJI;
               last = None;
            },
         }
      }
      width
   }

   /// Greedy lines no wider than `max`, breaking inside a word only when it is
   /// wider than a line.
   fn wrap(&self, pieces: &[Piece], max: f32) -> Vec<Vec<Piece>> {
      let mut lines = Vec::new();
      for paragraph in pieces.split(|p| *p == Piece::Char('\n')) {
         let mut line: Vec<Piece> = Vec::new();
         for word in paragraph.split(|p| *p == Piece::Char(' ')).filter(|word| !word.is_empty()) {
            let mut longer = line.clone();
            if !longer.is_empty() {
               longer.push(Piece::Char(' '));
            }
            longer.extend_from_slice(word);
            if self.width(&longer) <= max {
               line = longer;
               continue;
            }
            if !line.is_empty() {
               lines.push(std::mem::take(&mut line));
            }
            for &piece in word {
               line.push(piece);
               if line.len() > 1 && self.width(&line) > max {
                  line.pop();
                  lines.push(std::mem::replace(&mut line, vec![piece]));
               }
            }
         }
         if !line.is_empty() {
            lines.push(line);
         }
      }
      lines
   }
}

struct Canvas(Vec<u8>);

impl Canvas {
   fn blend(&mut self, x: i32, y: i32, color: [u8; 3], alpha: f32) {
      let (Ok(x), Ok(y)) = (usize::try_from(x), usize::try_from(y)) else { return };
      if x >= WIDTH || y >= HEIGHT {
         return;
      }
      let at = (y * WIDTH + x) * 3;
      for (under, over) in self.0[at..at + 3].iter_mut().zip(color) {
         *under = mix(*under, over, alpha);
      }
   }

   /// `line` with its left end at `x` and its baseline at `y`.
   fn write(&mut self, face: &Face, text: &Text, line: &[Piece], mut x: f32, y: f32, color: [u8; 3]) {
      let scale = face.scale();
      let scaled = face.font.as_scaled(scale);
      let mut last = None;
      for piece in line {
         match *piece {
            Piece::Char(c) => {
               let id = face.glyph(c);
               x += last.map_or(0.0, |last| scaled.kern(last, id));
               if let Some(outline) = face.font.outline_glyph(id.with_scale_and_position(scale, point(x, y))) {
                  let corner = outline.px_bounds().min;
                  outline.draw(|dx, dy, cover| {
                     self.blend(corner.x as i32 + dx as i32, corner.y as i32 + dy as i32, color, cover.min(1.0));
                  });
               }
               x += scaled.h_advance(id);
               last = Some(id);
            },
            Piece::Emoji(index) => {
               let size = face.size * EMOJI;
               if let Some(Some(picture)) = text.drawn.get(index) {
                  let side = size.round() as usize;
                  let small = picture.resized(side, side);
                  let (left, top) = (x.round() as i32, (y - size * 0.85).round() as i32);
                  for (at, pixel) in small.pixels.chunks_exact(4).enumerate() {
                     self.blend(left + (at % side) as i32, top + (at / side) as i32, [pixel[0], pixel[1], pixel[2]], f32::from(pixel[3]) / 255.0);
                  }
               }
               x += size;
               last = None;
            },
         }
      }
   }

   fn centered(&mut self, face: &Face, text: &Text, line: &[Piece], y: f32, color: [u8; 3]) {
      let x = TEXT_X + (TEXT_WIDTH - face.width(line)) / 2.0;
      self.write(face, text, line, x, y, color);
   }
}

fn mix(under: u8, over: u8, alpha: f32) -> u8 {
   (f32::from(under) + (f32::from(over) - f32::from(under)) * alpha).round() as u8
}

impl Picture {
   /// Any PNG, as RGBA.
   ///
   /// # Errors
   /// When `bytes` is not a PNG that decodes.
   pub fn from_png(bytes: &[u8]) -> Result<Self, String> {
      let mut decoder = png::Decoder::new(bytes);
      decoder.set_transformations(png::Transformations::normalize_to_color8() | png::Transformations::ALPHA);
      let mut reader = decoder.read_info().map_err(|err| err.to_string())?;
      let mut raw = vec![0; reader.output_buffer_size()];
      let info = reader.next_frame(&mut raw).map_err(|err| err.to_string())?;
      raw.truncate(info.buffer_size());
      let pixels = match info.color_type {
         png::ColorType::Rgba => raw,
         png::ColorType::GrayscaleAlpha => raw.chunks_exact(2).flat_map(|p| [p[0], p[0], p[0], p[1]]).collect(),
         png::ColorType::Rgb => raw.chunks_exact(3).flat_map(|p| [p[0], p[1], p[2], 255]).collect(),
         png::ColorType::Grayscale => raw.iter().flat_map(|&v| [v, v, v, 255]).collect(),
         png::ColorType::Indexed => return Err("a palette was left in".to_owned()),
      };
      Ok(Self { width: info.width as usize, height: info.height as usize, pixels })
   }

   /// Averages the pixels each new one covers, or blends neighbors to enlarge.
   #[must_use]
   pub fn resized(&self, width: usize, height: usize) -> Self {
      let across = weights(self.width, width);
      let down = weights(self.height, height);
      // Colors count by their alpha, so clear pixels leave no dark edge.
      let mut half = vec![0.0f32; width * self.height * 4];
      for y in 0..self.height {
         for (x, parts) in across.iter().enumerate() {
            let sum = &mut half[(y * width + x) * 4..][..4];
            for &(from, weight) in parts {
               let p = &self.pixels[(y * self.width + from) * 4..][..4];
               let alpha = f32::from(p[3]) * weight;
               for i in 0..3 {
                  sum[i] += f32::from(p[i]) * alpha;
               }
               sum[3] += alpha;
            }
         }
      }
      let mut pixels = Vec::with_capacity(width * height * 4);
      for parts in &down {
         for x in 0..width {
            let mut sum = [0.0f32; 4];
            for &(from, weight) in parts {
               for (total, part) in sum.iter_mut().zip(&half[(from * width + x) * 4..][..4]) {
                  *total += part * weight;
               }
            }
            let color = |v: f32| if sum[3] > 0.0 { (v / sum[3]).round().clamp(0.0, 255.0) as u8 } else { 0 };
            pixels.extend([color(sum[0]), color(sum[1]), color(sum[2]), sum[3].round().clamp(0.0, 255.0) as u8]);
         }
      }
      Self { width, height, pixels }
   }
}

/// For each of `to` pixels, which of `from` pixels make it up and how much.
fn weights(from: usize, to: usize) -> Vec<Vec<(usize, f32)>> {
   let step = from as f32 / to as f32;
   let reach = step.max(1.0);
   (0..to)
      .map(|at| {
         let middle = (at as f32 + 0.5) * step - 0.5;
         let first = (middle - reach).ceil().max(0.0) as usize;
         let last = ((middle + reach).floor() as usize).min(from - 1);
         let mut parts = (first..=last)
            .map(|i| (i, 1.0 - (i as f32 - middle).abs() / reach))
            .filter(|part| part.1 > 0.0)
            .collect::<Vec<_>>();
         if parts.is_empty() {
            parts.push(((middle.max(0.0) as usize).min(from - 1), 1.0));
         }
         let sum = parts.iter().map(|part| part.1).sum::<f32>();
         parts.iter_mut().for_each(|part| part.1 /= sum);
         parts
      })
      .collect()
}

/// The finished card, as RGB pixels of [`WIDTH`] by [`HEIGHT`].
#[must_use]
pub fn draw(quote: &Quote) -> Vec<u8> {
   let fonts = Fonts::load();
   let mut canvas = Canvas(vec![0; WIDTH * HEIGHT * 3]);

   let avatar = quote.avatar.resized(HEIGHT, HEIGHT);
   for (at, pixel) in avatar.pixels.chunks_exact(4).enumerate() {
      let (x, y) = (at % HEIGHT, at / HEIGHT);
      let mut color = [pixel[0], pixel[1], pixel[2]];
      if quote.grayscale {
         let [r, g, b] = color.map(f32::from);
         color = [(r * 0.3 + g * 0.59 + b * 0.11).round() as u8; 3];
      }
      let fade = (HEIGHT - x) as f32 / FADE as f32;
      canvas.blend(x as i32, y as i32, color, f32::from(pixel[3]) / 255.0 * fade.min(1.0));
   }

   let regular = |size| Face { font: &fonts.regular, size };
   // The largest size the whole text fits at.
   let mut size = LARGEST;
   let (mut lines, name_size, username_size, total) = loop {
      let lines = regular(size).wrap(&quote.text.pieces, TEXT_WIDTH);
      let (name, username) = ((size * 0.6).max(22.0), (size * 0.45).max(18.0));
      let total = lines.len() as f32 * size * LINE + NAME_GAP + name + USERNAME_GAP + username;
      if total <= TEXT_HEIGHT || size <= SMALLEST {
         break (lines, name, username, total);
      }
      size -= 2.0;
   };
   // What still doesn't fit at the smallest size is cut, or it would run off the card.
   let most = ((HEIGHT as f32 - 40.0 - (total - lines.len() as f32 * size * LINE)) / (size * LINE)) as usize;
   let cut = lines.len() > most;
   if cut {
      lines.truncate(most);
      if let Some(line) = lines.last_mut() {
         line.push(Piece::Char('…'));
         while line.len() > 1 && regular(size).width(line) > TEXT_WIDTH {
            line.remove(line.len() - 2);
         }
      }
   }
   let total = total.min(lines.len() as f32 * size * LINE + NAME_GAP + name_size + USERNAME_GAP + username_size);

   let mut y = (HEIGHT as f32 - total) / 2.0;
   for line in &lines {
      y += size * LINE;
      canvas.centered(&regular(size), quote.text, line, y, WHITE);
   }

   y += NAME_GAP;
   let mut name = vec![Piece::Char('-'), Piece::Char(' ')];
   name.extend(quote.name.pieces.iter().filter(|p| **p != Piece::Char('\n')));
   canvas.fitted(&fonts.italic, name_size, quote.name, name, y, WHITE);
   y += USERNAME_GAP + username_size;
   let mut username = vec![Piece::Char('@')];
   username.extend(&quote.username.pieces);
   canvas.fitted(&fonts.regular, username_size, quote.username, username, y, GREY);

   if !quote.watermark.is_empty() {
      let mark = Text::new(&quote.watermark.chars().take(32).collect::<String>());
      let face = regular(18.0);
      let x = WIDTH as f32 - face.width(&mark.pieces) - 20.0;
      canvas.write(&face, &mark, &mark.pieces, x, HEIGHT as f32 - 20.0, GREY);
   }
   canvas.0
}

impl Canvas {
   /// One centered line, made smaller when it is wider than the text area.
   fn fitted(&mut self, font: &FontRef<'static>, size: f32, text: &Text, line: Vec<Piece>, y: f32, color: [u8; 3]) {
      let width = Face { font, size }.width(&line);
      let size = if width > TEXT_WIDTH { size * TEXT_WIDTH / width } else { size };
      self.centered(&Face { font, size }, text, &line, y, color);
   }
}

/// # Errors
/// When encoding fails.
pub fn to_png(rgb: &[u8], width: usize, height: usize) -> Result<Vec<u8>, String> {
   let mut out = Vec::new();
   let mut encoder = png::Encoder::new(&mut out, width as u32, height as u32);
   encoder.set_color(png::ColorType::Rgb);
   encoder.set_depth(png::BitDepth::Eight);
   encoder.set_adaptive_filter(png::AdaptiveFilterType::Adaptive);
   let mut writer = encoder.write_header().map_err(|err| err.to_string())?;
   writer.write_image_data(rgb).map_err(|err| err.to_string())?;
   writer.finish().map_err(|err| err.to_string())?;
   Ok(out)
}

/// # Errors
/// When encoding fails.
pub fn to_gif(rgb: &[u8], width: usize, height: usize) -> Result<Vec<u8>, String> {
   let rgba = rgb.chunks_exact(3).flat_map(|p| [p[0], p[1], p[2], 255]).collect::<Vec<_>>();
   let quant = color_quant::NeuQuant::new(10, 256, &rgba);
   let indices = rgba.chunks_exact(4).map(|pixel| quant.index_of(pixel) as u8).collect::<Vec<_>>();
   let size = |n: usize| u16::try_from(n).map_err(|err| err.to_string());
   let (w, h) = (size(width)?, size(height)?);
   let mut out = Vec::new();
   let mut encoder = gif::Encoder::new(&mut out, w, h, &quant.color_map_rgb()).map_err(|err| err.to_string())?;
   encoder.write_frame(&gif::Frame::from_indexed_pixels(w, h, indices, None)).map_err(|err| err.to_string())?;
   drop(encoder);
   Ok(out)
}

#[cfg(test)]
mod tests {
   use super::*;

   fn avatar() -> Picture {
      let pixels = (0..256 * 256).flat_map(|i| [(i % 256) as u8, (i / 256) as u8, 160, 255]).collect();
      Picture { width: 256, height: 256, pixels }
   }
   fn card(text: &str, grayscale: bool) -> Vec<u8> {
      draw(&Quote { avatar: &avatar(), text: &Text::new(text), name: &Text::new("Name"), username: &Text::new("user"), watermark: "", grayscale })
   }
   fn at(rgb: &[u8], x: usize, y: usize) -> [u8; 3] {
      rgb[(y * WIDTH + x) * 3..][..3].try_into().unwrap()
   }
   /// The box around everything brighter than `level` right of the avatar.
   fn lit(rgb: &[u8], level: u8) -> (usize, usize, usize, usize) {
      let (mut l, mut t, mut r, mut b) = (WIDTH, HEIGHT, 0, 0);
      for y in 0..HEIGHT {
         for x in 601..WIDTH {
            if at(rgb, x, y)[0] > level {
               (l, t, r, b) = (l.min(x), t.min(y), r.max(x), b.max(y));
            }
         }
      }
      (l, t, r, b)
   }

   #[test]
   fn avatar_is_in_color_and_fades_to_black() {
      let color = card("hi", false);
      let [r, g, b] = at(&color, 100, 500);
      assert!(b > r && g > r, "{r} {g} {b}");
      assert!(at(&color, 598, 300).iter().all(|&v| v < 5));
      assert_eq!(at(&color, 900, 20), [0; 3]);
      let grey = card("hi", true);
      let [r, g, b] = at(&grey, 100, 500);
      assert!(r == g && g == b && r > 20);
   }

   #[test]
   fn text_stays_in_its_area() {
      for text in ["hi", &"word ".repeat(60), &"x".repeat(400), &"many words here ".repeat(250), &"line\n".repeat(80)] {
         let (l, t, r, b) = lit(&card(text, false), 60);
         assert!(l >= 638 && r <= 1162 && t >= 10 && b <= 590, "{} chars: {l} {t} {r} {b}", text.len());
      }
   }

   #[test]
   fn reads_emojis() {
      let text = Text::new("a<:cat:123>b<a:dog:456><:cat:123> 👨‍👩‍👧 🇯🇵 ❤️ 👍🏽 1️⃣ © 5 <:broken");
      let unicode = |name: &str| Emoji::Unicode(name.to_owned());
      assert_eq!(text.emojis, [
         Emoji::Custom("123".to_owned()),
         Emoji::Custom("456".to_owned()),
         unicode("1f468-200d-1f469-200d-1f467"),
         unicode("1f1ef-1f1f5"),
         unicode("2764"),
         unicode("1f44d-1f3fd"),
         unicode("31-20e3"),
      ]);
      assert_eq!(Text::new("𝓕𝕒𝐧𝚌𝘺").pieces, Text::new("Fancy").pieces);
   }

   #[test]
   fn encodes() {
      let rgb = card("hi", false);
      let back = Picture::from_png(&to_png(&rgb, WIDTH, HEIGHT).unwrap()).unwrap();
      assert_eq!((back.width, back.height), (WIDTH, HEIGHT));
      assert!(back.pixels.chunks_exact(4).flat_map(|p| &p[..3]).eq(rgb.iter()));
      assert!(to_gif(&rgb, WIDTH, HEIGHT).unwrap().starts_with(b"GIF89a"));
      assert!(Picture::from_png(b"nope").is_err());
   }
}
