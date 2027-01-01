# meyeringn.github.io

The home page for Nico Meyering's civic tech portfolio: free, open-source tools for Disabled people, transit riders, renters, and voters in Philadelphia.

🌐 **Live site:** https://meyeringn.github.io/

[![Accessibility check](https://github.com/meyeringn/meyeringn.github.io/actions/workflows/accessibility-check.yml/badge.svg)](https://github.com/meyeringn/meyeringn.github.io/actions/workflows/accessibility-check.yml) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/meyeringn/meyeringn.github.io/badge)](https://scorecard.dev/viewer/?uri=github.com/meyeringn/meyeringn.github.io)

## What's here

One page (`index.html`) that links to every live tool, grouped by track:

- **Machine Learning for Equity:** UpLift
- **Research for Policy:** Disability Climate Vulnerability Index, Philly Civic Data Commons
- **Vibe Coding for Climate Justice:** Transit Carbon Calculator, Elevator Watch, Step-Free PA, FloodRisk Philly, ClimateRefuge Philly, Philly Climate Story, What a General Climate Index Misses, VitalGrid, Philly 2050 Scoreboard
- **Democracy & Access:** BallotGap PHL, Ballot Route PA, Open Door Index, Who Fixes This?, Follow the Ramp Money, Still Waiting, Disability Docket, Gateway Atlas, SimPhilly 2000, Chapter Compass

`node --test tests/*.test.mjs` checks that this list matches the page.

## Accessibility

Every URL in `.github/a11y-urls.json` (this page and each live tool) is scanned with axe-core every Monday and on every push to `main`. See [ACCESSIBILITY.md](ACCESSIBILITY.md) for the standard this page aims for and what's still open.

## Privacy

No cookies and no accounts. Visits are counted anonymously with GoatCounter (page path only). Photos on the page have had their location and camera metadata removed.

## Run it locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000 at 375px and 1280px widths.

## License

Code: [MIT](LICENSE). Photos of Nico are his and aren't covered by the MIT license; please ask before reusing them.
