# wishwork

A vision board you earn. Paste a link to anything you want, decide what it takes to deserve it, and unlock it by putting in the work.

**Live app:** https://devnmoor.github.io/wishwork/

![wishwork](og.png)

## How it works

Every wish unlocks in one of three ways:

- **Earn it.** Set a price and the tasks that earn toward it, such as an extra shift hour or a no-spend weekend. Each time you log a task, its amount goes toward the wish.
- **Achieve it.** Tie the wish to a goal. Use milestones for goals with steps (for example, all A's next semester), or a count for habits you build up (for example, 24 workouts, one check-in a day).
- **Both.** For the biggest pieces: earn the full price and hit the goal before it unlocks.

When a wish reaches 100%, it unlocks.

## Add a wish from a link

Copy a product link from any store and paste it into wishwork: into the "Paste a product link" bar, into the link field of a new wish, or anywhere on the page. wishwork reads the page and fills in the name, brand, price and photo, and you can edit any of it before saving. On Android, you can also share a link straight to the installed app.

Some stores (such as Amazon) block automated readers. For those, wishwork fills in a name and brand from the link itself, and you add the price and photo.

All wish text is saved in lowercase.

## Features

- Paste a product link to fill in the name, brand, price and photo automatically
- Vision board of photo cards, filtered by collection (bags, jewelry, travel and your own)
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

Everything is saved privately in your browser on each device, using IndexedDB. Your board is never sent to a server. When you paste a product link, the link is sent to [Jina Reader](https://jina.ai/reader/) to read the page, and the product photo is fetched through [wsrv.nl](https://wsrv.nl/) so it can be saved on your device. To move your board to another device, or to keep a copy, open Settings and use Download a backup, then Restore from a backup on the other device. Backups include your photos.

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
