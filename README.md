# Music Player

A simple music player that runs in the browser, written in plain HTML, CSS and JavaScript with no frameworks.

## Features
- Play, pause, previous and next
- Progress bar you can drag, with the current time and the duration
- Volume slider with mute
- Playlist you can click to jump to a song
- **Shuffle:** every song is played once per round before any song is repeated, and a song never plays twice in a row. It works with any number of songs.
- **Repeat** with three modes, cycling on each click:
  - off: stop after the last song
  - all: start the list again after the last song
  - one: repeat the current song

## Run it
Open `index.html` in a browser. No build step or server is needed.

## Add your own songs
The songs and cover images are not in this repository. Put your own files in these folders:
- `mp3/` for the audio files, for example `1.mp3`
- `img/` for the cover images, for example `1.jpg`

Then list them in `music.js`:

```js
new Music("Song title", "Artist", "1.jpg", "1.mp3")
```

## Files
- `music.js`: the `Music` class and the song list
- `musicplayer.js`: the `MusicPlayer` class (current song, next, previous, shuffle)
- `app.js`: the controls and the page updates
