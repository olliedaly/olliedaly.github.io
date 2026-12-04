# Ollie's Homepage

My early-2000s style homepage, live at **https://olliedaly.github.io**.

## How it works

- `index.html`, `style.css` and `images/` are the page itself. No frameworks, no build step.
- `script.js` builds the projects table from `repos.json`.
- `.github/workflows/deploy.yml` runs on every push and every night. It asks GitHub for my pinned repos,
  rewrites `repos.json`, and publishes the site to GitHub Pages.

So to change which projects appear, just change my pins on my GitHub profile. The site catches up overnight,
or straight away if I run the workflow from the Actions tab.

## Adding a picture to a project

Put a GIF in the `gifs/` folder named exactly after the repo, for example `gifs/dino_trm.gif`.
Projects without one show a "picture coming soon" sign. 128 × 96 pixels fits the frame exactly.

## Guestbook

"Sign my guestbook" opens a new issue on this repo, and "View my guestbook" lists them.

## Images

All the tiles, clip-art, WordArt and 88×31 buttons in `images/` were drawn for this site.

## Music

`music/castle_130.mp3` ("castle [130]") is an original track made for this site, so it's free to host.
It plays through the Web Audio API, which loops it sample-exactly so there's no gap. It starts on the first
click, tap or key press (browsers block sound before that), and the button in the bottom-right corner turns it
on and off. A different song needs its exact loop length set in `music.js`.
