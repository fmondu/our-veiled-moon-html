# Our Veiled Moon

A scroll story about why the Moon changes shape, told through one real lunar month (16 December 2028 to 14 January 2029), which includes the total lunar eclipse of New Year's Eve.

Open `index.html` in a browser. Nothing needs to be installed, though the fonts load from Google Fonts.

## Change it

```
npm install
npm run build
```

| To change | Edit |
| --- | --- |
| Words and layout | `index.html` (Tailwind classes) |
| Dates, camera and what is visible in each section | `src/story.js` |
| Camera movement and its pacing | `src/rig.js` |
| Typefaces | the Google Fonts link in `index.html`, and `src/input.css` |
| The Moon's map and its names | `src/map.js`, `src/places.js` |
| What the hover cards say | `src/names.js` |
| Wikipedia links | `src/wiki.js`, `src/articles.js` |
| Sun, Earth, Moon, stars and shadow | `src/bodies.js` |
| Astronomy | `src/sky.js` |

`css/styles.css`, and the files in `js/` are generated, so edit the sources instead.

All styling is stock Tailwind utilities. `src/input.css` only sets the two font families, the lavender palette and the sweep between dark and light mode. The hover card and its ring are placed by `src/hover.js`, and the Moon's names by `src/map.js`, which is the one use of inline styles.

## Sources

- Positions, rotation and phases: [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT)
- 3D: [three.js](https://threejs.org) (MIT)
- Stars: Yale Bright Star Catalogue, 5th edition, via [brettonw/YaleBrightStarCatalog](https://github.com/brettonw/YaleBrightStarCatalog)
- Star names, types and distances: [HYG Database](https://github.com/astronexus/HYG-Database) v4.1 (CC BY-SA 4.0)
- Names on the Moon: [IAU Gazetteer of Planetary Nomenclature](https://planetarynames.wr.usgs.gov), via [Stellarium](https://github.com/Stellarium/stellarium)
- Milky Way outline: [d3-celestial](https://github.com/ofrohn/d3-celestial) (BSD 3-Clause)
- Moon colour and relief: NASA's [CGI Moon Kit](https://svs.gsfc.nasa.gov/4720) (LRO camera mosaic and LOLA elevation), as converted by [MoonClaw](https://github.com/JackieTsiHuang/MoonClaw). Contrast is raised.
- Earth maps: the three.js examples, derived from NASA's Blue Marble
- Fonts: Onest and IM Fell Double Pica (SIL Open Font License)

Check NASA's media guidelines and the three.js texture terms before any commercial use.
