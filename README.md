# meyeringn.github.io

The home page for Nico Meyering's civic tech portfolio: free, open-source tools for Disabled people, transit riders, renters, and voters in Philadelphia.

🌐 **Live site:** https://meyeringn.github.io/

[![Accessibility check](https://github.com/meyeringn/meyeringn.github.io/actions/workflows/accessibility-check.yml/badge.svg)](https://github.com/meyeringn/meyeringn.github.io/actions/workflows/accessibility-check.yml) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/meyeringn/meyeringn.github.io/badge)](https://scorecard.dev/viewer/?uri=github.com/meyeringn/meyeringn.github.io)

## What's here

One page (`index.html`) that links to every live tool, grouped by track:

- **Machine Learning for Equity:** SustAInable (heat illness risk) and UpLift (transit elevator failures)
- **Vibe Coding for Climate Justice:** Transit Carbon Calculator, CanopyWatch, FloodRisk Philly, ClimateRefuge Philly, Philly Climate Story, Climate Civic Advisor, VitalGrid
- **Democracy & Access:** BallotGap PHL, Open Door Index, Gateway Atlas, PlainSpeak, SimPhilly 2000, Chapter Compass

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
