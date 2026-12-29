# meyeringn.github.io

Nico Meyering's portfolio home page: one `index.html` that links to each live civic tool. GitHub Pages serves it from `main` at https://meyeringn.github.io/.

## Adding or removing a tool
1. Add or remove its card in `index.html`.
2. Add or remove its URL in `.github/a11y-urls.json`, so the weekly accessibility check covers it.
3. Update the matching table in the profile README repo (`meyeringn/MEYERINGN`).
4. Add or remove its demo clip in the "See Them in Action" section: the MP4 and a 540x960 poster go in `media/demos/`, with a written description of what the clip shows (the clips have no sound). Videos never autoplay.
5. Update the list in `README.md`. The test below fails until it matches.

## Check your work
- `node --test tests/*.test.mjs`: the README's list matches the tool cards, track by track.
- `node .github/a11y-check.mjs` runs axe-core (WCAG 2.0, 2.1, 2.2 A and AA) at 375px and 1280px against every URL in `a11y-urls.json` (needs network and `npm install --no-save playwright@1 @axe-core/playwright@4`). It applies each tool repo's reviewed exceptions from its `.github/a11y/pages.json`. The `accessibility-check` workflow runs it on each push to `main`, and every Monday with `--report`, which rewrites the public report card (`accessibility/index.html` between the `report:` markers, and `accessibility/results.json`) and commits it. Don't hand-edit inside the markers.
- Preview: `python3 -m http.server 8000`, then open http://localhost:8000 at 375px and 1280px.

## Rules
- Only list tools that are live. Each card says the one question the tool answers.
- Use identity-first language: "Disabled people", "Disabled voters". Never "people with disabilities", except in official names such as the Mayor's Commission on People with Disabilities.
- WCAG 2.1 AA: body text contrast of at least 4.5:1, visible focus, no color-only meaning.
- The Content-Security-Policy meta tag allows only Google Fonts and GoatCounter. Adding an outside host means updating it.
- Keep the current look; small, targeted edits.
