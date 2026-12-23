// @description /songlink <music link> sends a song.link page that opens the song in every streaming service (port of Equicord's SongLink)
// @version 1.1.0
// @author sunbird-equicord-ports

phoenix.commands.register({
  name: "songlink",
  description: "Send a song.link page for a Spotify, Apple Music, YouTube Music, Tidal… link",
  options: [{ name: "url", description: "Link to the song, album or playlist", type: "text", required: true }],
  execute(args, ctx) {
    const url = String(ctx.options?.url ?? args).trim();
    if (!/^https?:\/\/\S+$/i.test(url)) return void ctx.reply("Give me the https link of a song.");
    return `https://song.link/${url}`;
  },
});
