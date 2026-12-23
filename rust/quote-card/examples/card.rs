//! `cargo run --example card -- <avatar.png> <text> <name> <username> <out.png|out.gif> [gray]`
use quote_card::{HEIGHT, Picture, Quote, Text, WIDTH, draw, to_gif, to_png};

fn main() -> Result<(), String> {
   let args = std::env::args().skip(1).collect::<Vec<_>>();
   let avatar = Picture::from_png(&std::fs::read(&args[0]).map_err(|err| err.to_string())?)?;
   let rgb = draw(&Quote {
      avatar:    &avatar,
      text:      &Text::new(&args[1]),
      name:      &Text::new(&args[2]),
      username:  &Text::new(&args[3]),
      watermark: "",
      grayscale: args.get(5).is_some(),
   });
   let bytes = if args[4].ends_with(".gif") { to_gif(&rgb, WIDTH, HEIGHT)? } else { to_png(&rgb, WIDTH, HEIGHT)? };
   std::fs::write(&args[4], bytes).map_err(|err| err.to_string())
}
