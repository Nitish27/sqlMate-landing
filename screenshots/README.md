# Screenshots

Captures of sqlMate for the site. The PNGs in this folder are not committed. `npm run screenshots` turns the ones the site shows into the files in `public/screenshots/`, and cuts the sharing image `public/og.png` from shot 01.

## Taking them

1. Start the Larkspur Cycles demo databases in the sqlMate repo (`marketing-demo/larkspur/`), and follow its `SHOTS.md`, which says what each shot shows and how to set it up.
2. Size the app window to 1440 × 900 points, and keep that size for every shot.
3. Capture the window without its shadow: press ⇧⌘4, then Space, then hold Option and click the window. On a Retina display the PNG is about 2880 × 1800.
4. Take each shot twice, with the app's **Appearance** set to Light and then to Dark.
5. Name the files `NN-name-light.png` and `NN-name-dark.png`, with the number and name from `SHOTS.md`, such as `04-quick-open-light.png`.

Capture only the Larkspur data: no real connections, hostnames, or file paths.

## Converting them

Run `npm run screenshots`. Nothing is written if a file name starts with a digit but breaks the pattern, if a shot the site shows (`SITE_SHOTS` in `src/app/screenshots.ts`) has no capture, or if a shot's light and dark captures differ in size. Other files, such as this one, are skipped.

Then commit `public/screenshots/`, `public/og.png` and `src/app/screenshotManifest.ts`.

To show another shot, add it to `SITE_SHOTS` and to the page, then run the script again. The sharing image is a fixed rectangle of `01-main-window-light.png` (`SHARE` in `scripts/convert-screenshots.ts`), so look at `public/og.png` after retaking shot 01.
