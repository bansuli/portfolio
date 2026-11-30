# Ban Suleiman — Portfolio (static site)

Plain HTML/CSS/JS. No build step, no dependencies, no framework.
Open `index.html` in a browser and it works.

## Files

    index.html       Home page — shelves with clickable project objects
    aza.html         aza (botanical body oil)
    field-notes.html Field Notes
    yom.html         yom (the browser doll; the app itself lives in /doll)
    button.html      Button Shoot
    music.html       Music
    thought-tiles.html  Thought Tiles
    maktub.html      Maktub (woven / stitched label studies)
    furniture.html   Furniture & object studies
    styles.css       All styling for every page
    main.js          Home-page behavior only (typewriter, bio panel, dialog)
    assets/          Every image the site loads

## Running it locally

Double-clicking `index.html` works. If you'd rather serve it:

    cd website
    python3 -m http.server 8000
    # then open http://localhost:8000

## Working on it with Claude Code

    cd path/to/website
    claude

Useful things to know before you edit:

- **The shelves are load-bearing.** Each shelf is a 22px "receding plank"
  (`.shelf__top`, rotated with `perspective(800px) rotateX(52deg)`) stacked on a
  30px "front face" (`.shelf__face`). Those two heights, the rotation, and the
  `.shelf--1` / `.shelf--2` `margin-top` values are what make the wood read as a
  real shelf. Don't change them when you resize or swap an object — adjust the
  object instead.
- **Objects sit on the shelf** by being bottom-aligned in `.shelf__cell` and
  nudged down a few px (`.obj-lift`, `.obj-4`). If a new object floats or sinks,
  that translateY is the dial.
- **Two shelf objects are CSS-only:** the spinning vinyl record and the browser
  window around the Field Notes screenshot. No images involved.
- **Colors** live as custom properties at the top of `styles.css`
  (olive `#414a16`, pink panel `#F48FD1`, ink `#111`).
- **Project pages are deliberately bare:** full-bleed images, a back arrow, and
  numbered captions. Add a project by copying `maktub.html`, and name the new file after the
  project rather than numbering it.

## Deploying

Any static host. Drag the `website` folder onto Netlify Drop or Vercel, or push
it to a GitHub repo and turn on GitHub Pages. No configuration needed.

## Known gaps / good next tasks

- Mobile: the shelf layout holds together down to ~700px but the three objects
  get small. A stacked or 2-up layout under 600px would be better.
- Two shelf objects (Project 04, Project 01) have no destination page yet.
- Images are full-resolution PNG/WebP straight from the design; compressing them
  and adding `width`/`height` attributes would speed up first load noticeably.
- No favicon, no meta/OG tags, no analytics.
