# wishwork

A vision board you earn. Paste a link to anything you want, decide what it takes to deserve it, and unlock it by putting in the work.

**Live app:** https://devnmoor.github.io/wishwork/

![wishwork](og.png)

## How it works

Every wish asks one question: how will you get it?

- **Save up for it.** You don't have the money yet. Set the price and the tasks that earn toward it, such as an extra shift or a no-spend weekend, then log work and savings until you've earned the full price.
- **Earn it with a goal.** You can already afford it, but you only buy it once you hit a goal. Use milestones for goals with steps (for example, all A's next semester), or a count for habits (for example, 24 workouts, one check-in a day).
- **Both.** For the biggest pieces: save the money and hit the goal before it unlocks.

When a wish reaches 100%, it unlocks.

## Boards

Group wishes by what they're for. Start with "my board" and add more, such as after graduation (rent, a work bag, a coat you'll wear every day), a dream trip, or a new apartment. Switch boards from the row under the top bar, or choose "all boards" to see everything. Each board has its own focus wish and stats. Rename or delete a board with "edit"; deleting a board moves its wishes to "my board".

## Bank

The bank tells wishwork about your money so it can plan with you. It doesn't connect to a real bank account; you type the numbers in, and they stay on your device.

- **Balance:** what you've set aside for wishes. Add money or take it out.
- **Monthly budget:** what you can put toward wishes each month. Save-up wishes show how many months they'll take.
- **Hourly rate:** used to show prices as hours of work.
- **Which sounds most like you:** "I save up for most things", "I can usually afford it" or "a mix of both". This sets which choice new wishes start with.

Goal wishes show whether your bank covers them, counting your most wanted first. When you add money to a save-up wish you can take it from your bank, and treating yourself to a goal wish takes its price out of your bank.

## Add a wish from a link

Copy a product link from any store and paste it into wishwork: into the "Paste a product link" bar, into the link field of a new wish, or anywhere on the page. wishwork reads the page and fills in the name, brand, price and photo, and you can edit any of it before saving. On Android, you can also share a link straight to the installed app.

Some stores (such as Amazon) block automated readers. For those, wishwork fills in a name and brand from the link itself, and you add the price and photo.

All wish text is saved in lowercase.

## Features

- Paste a product link to fill in the name, brand, price and photo automatically
- Vision board of photo cards, filtered by collection (bags, jewelry, travel and your own)
- Your focus wish shown large, with hours of work left, pace toward a target date and one-tap logging
- Separate boards for different plans, such as after graduation or a trip
- A bank for your balance, monthly budget and hourly rate, so wishwork can plan with you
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
