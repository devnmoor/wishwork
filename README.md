# wishwork

A vision board you earn. Pin the things you want most, decide what it takes to deserve each one, and watch every photo fill with color as you put in the work.

**Live app:** https://devnmoor.github.io/wishwork/

![wishwork](og.png)

## How it works

Every wish unlocks in one of three ways:

- **Earn it.** Set a price and the tasks that earn toward it, such as an extra shift hour or a no-spend weekend. Each time you log a task, its amount goes toward the wish.
- **Achieve it.** Tie the wish to a goal. Use milestones for goals with steps (for example, all A's next semester), or a count for habits you build up (for example, 24 workouts, one check-in a day).
- **Both.** For the biggest pieces: earn the full price and hit the goal before it unlocks.

Each wish's photo starts in black and white and gains color as you make progress. At 100% it unlocks.

## Features

- Vision board of photo cards, grouped into collections (Bags, Jewelry, Travel and your own)
- Your focus wish shown large, with hours of work left, pace toward a target date and one-tap logging
- Price shown as hours of work at your hourly rate
- Cooling-off period before you can treat yourself to a newly added wish
- Let a wish go, and move what you earned to another one
- Daily streak, weekly momentum chart and recent activity
- Undo for logged work, check-ins and deletions
- Light and dark mode, works on phones and computers

## Install it as an app

wishwork is a progressive web app, so it installs from the browser and works offline.

- **iPhone or iPad (Safari):** open the live app, tap Share, then Add to Home Screen.
- **Android (Chrome):** open the live app, open the menu, then tap Install app.
- **Computer (Chrome or Edge):** open the live app and click the install icon in the address bar.

## Your data

Everything is saved privately in your browser on each device, using IndexedDB. Nothing is sent to a server. To move your board to another device, or to keep a copy, open Settings and use Download a backup, then Restore from a backup on the other device. Backups include your photos.

## Run it locally

There is no build step. Serve the folder with any static server:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: markup, styles and script |
| `sw.js` | Service worker that caches the app for offline use |
| `manifest.webmanifest` | App name, colors and icons for installing |
| `icons/` | App icons and favicon |
| `og.png` | Preview image for shared links |
