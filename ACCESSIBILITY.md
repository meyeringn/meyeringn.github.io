# Accessibility Statement: Nico Meyering's portfolio

I'm a Disabled civic technologist, and I build Nico Meyering's portfolio with Disabled people as the primary user, not an afterthought. This page says what has been tested, what I know still needs work, and how to tell me about a barrier.

**Live site:** https://meyeringn.github.io/

## Target

Nico Meyering's portfolio aims to meet the **Web Content Accessibility Guidelines (WCAG) 2.1, Level AA**.

## How it's tested

- **Automated, on every change:** before a change goes live, axe-core checks each page against WCAG 2.2 A and AA rules at phone (375px) and desktop (1280px) widths. Any failure is flagged on the pull request. [See the latest results](https://github.com/meyeringn/meyeringn.github.io/actions/workflows/accessibility.yml).
- **Automated, every week:** this page and each live tool are scanned with axe-core against WCAG 2.1 A and AA rules. [See the latest results](https://github.com/meyeringn/meyeringn.github.io/actions/workflows/accessibility-check.yml).
- **Manual review:** not yet completed. Planned: keyboard-only use, NVDA and VoiceOver screen readers, and 200% zoom on a phone-width screen.

Automated tools catch only some barriers. Until the manual review is done, please treat this tool as tested by machine, not yet by people.

## Fixed in December 2026

- **Text contrast (WCAG 1.4.3):** the small grey tags on each card ("Live Tool", "XGBoost · Classification") were 4.4:1 on phone-width screens, just under the 4.5:1 minimum. They now measure 5.1:1.

## Known issues

| Issue | Who it affects | Workaround | Status |
| --- | --- | --- | --- |
| The page has no main landmark or "skip to content" link. | Screen reader and keyboard users | Headings mark each section; use your screen reader's heading list. | Planned |

## Report a barrier

If something doesn't work for you, I want to know.

- [Open an issue](https://github.com/meyeringn/meyeringn.github.io/issues/new?title=Accessibility%20barrier) (requires a free GitHub account), or
- Email meyeringn@gmail.com with "Accessibility" in the subject line.

Please describe what you were trying to do, what happened, and what device, browser, or assistive technology you use. I aim to reply within 5 business days.

**Last updated:** December 2026
