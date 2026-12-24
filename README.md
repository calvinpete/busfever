# Bus Rush

An ad-free bus parking and passenger-matching puzzle game for phones.

Play it at **https://calvinpete.github.io/busfever/**. On Android, open it once in Chrome and tap **Install** (or **Add to Home screen**). After that, the Bus Rush icon opens the game full screen, and it keeps working offline after the first launch.

## Files

- `index.html`: the whole game
- `vendor/`: the 3D engine (three.js r128) and the font (Lilita One), so nothing loads from other sites. To update one, give the file a new name and change it in `index.html` and `sw.js`.
- `manifest.webmanifest`, `icon-*.png`: let phones install it as an app
- `sw.js`: offline support, keeps the game, the 3D engine and the font after the first launch

## PocketTruth Games

https://play.pockettruth.me/busfever/ will serve a copy of this repo, taken by hand when a version is ready, so changes here do not reach it by themselves. The Pause menu shows an "All games" link there and nowhere else.
