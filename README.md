# Playlist Manager

A small music playlist manager built with React, Tailwind CSS, Axios and localStorage.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Deploy: import the repo in Vercel or Netlify. Build command `npm run build`, output directory `dist`.

## Features

- Song library loaded with Axios from `public/songs.json` (15 songs) with search (title/artist) and genre filter
- Create, rename and delete playlists (delete asks for confirmation). Names are required and unique
- Add songs from the library to the selected playlist. A song can't be added twice
- Reorder by drag and drop or the up/down buttons
- Playlist details such as "8 songs · 32 min"
- Now Playing bar with Play/Pause, Next, Previous and a simulated progress timer (no audio)
- Light and dark themes with a persistent green accent palette
- Loading, error, empty playlist and "no results" states
- Responsive: tabs for Library/Playlists on mobile and tablet, two columns from 1024px

## Structure

```
src/
  components/  Button, Input, Modal, SongRow, PlaylistCard, PlayerBar, EmptyState, PlaylistFormModal, Icon
  hooks/       useLocalStorage, usePlayer
  utils/       format helpers
  App.jsx      state and page layout
```

## Assumptions

- Playlist names are unique case-insensitively, and trimmed
- Songs are added to the currently selected playlist ("Adding to ..." is shown in the library)
- Clicking play on a song queues the list it was played from (filtered library or playlist), and Next/Previous wrap around
- Previous restarts the song if more than 3 seconds have played
- Playlists store song ids only. Song data always comes from `songs.json`
- Playback state is not persisted across refresh, playlists and the selected playlist are

## What I would improve

- Touch-friendly drag and drop (e.g. dnd-kit). Up/down buttons cover touch today
- Add a song to any playlist from a menu, not only the selected one
- Shuffle/repeat, volume and a seekable progress bar
- Unit tests for the playlist logic and component tests with Testing Library
- Toasts for add/remove feedback, and focus trapping in the modal
