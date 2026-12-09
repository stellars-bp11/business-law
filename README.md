# INSUREWISE

**Know your policy. Protect your rights.**

INSUREWISE is an interactive insurance-law learning website prepared for Group 3's Business Law legal education project. It is designed for Gen Z university students and uses Triggy as its learning mascot.

## Pages

- **Home** — introduction and learning journey
- **Learn** — visual summaries of insurance basics, policyholder rights and obligations, insurance principles, SMART, and rejected claims
- **Policy Lab** — three-color policy-reading mini game
- **Case Room** — group workspace prototype for evidence review and argument drafting
- **Booklet** — placeholder for the final digital handbook
- **About** — project purpose and group information

## Run locally

Open `index.html` in a browser, or use a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Current prototype limitations

- Policy Lab is a front-end learning game with sample statements. It does not use an actual insurance policy.
- Case Room currently stores notes in the browser's local storage only. It does not synchronize across devices or groups.
- The sample case evidence, chronology, and rejection letter still need to be prepared and reviewed by the facilitators/experts.
- Booklet is intentionally a coming-soon page until the booklet content is finalized.
- No real personal, medical, or insurance-claim information should be entered into this prototype.

## Deploy

The GitHub Actions workflow in `.github/workflows/pages.yml` deploys the static site to GitHub Pages on pushes to `main`.

Repository: https://github.com/stellars-bp11/business-law
