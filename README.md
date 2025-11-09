# c00lkiddtech Arcade

A sleek, Vercel-ready web arcade that curates popular browser games such as Slope, Cookie Clicker,
Retro Bowl, and more. Search, filter by genre, and launch each game in a distraction-free player.

## Getting started

```bash
npm install
npm run dev
```

Visit <http://localhost:3000> to browse the arcade locally.

## Deployment

1. Push this repository to GitHub.
2. Import the repo on [Vercel](https://vercel.com/new) and select the Next.js framework preset.
3. Deploy—the default build command (`npm run build`) and output directory (`.next`) are already set up.

## Adding new games

1. Open `lib/games.ts`.
2. Add a new entry to the `games` array. Include a unique `slug`, descriptive copy, `tags`, and the
   `iframeSrc`/`externalUrl` for the game.
3. (Optional) Update `categories` if the game introduces a new genre.
4. Commit and redeploy—new titles appear automatically on the homepage.
