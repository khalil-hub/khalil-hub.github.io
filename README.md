# Khalil Abroad

The personal website of Khalil, a Tunisian engineer and MEXT scholar based in Nagoya, Japan. It shares guidance on studying and living in Japan, Japanese learning, doing business in Japan, and data consulting.

**Live site:** [khalil-hub.github.io](https://khalil-hub.github.io/)

## What's on the site

- **Home page:** An introduction to Khalil, his background, and the services he offers.
- **Service pages:**
  - [Study in Japan & MEXT](services/study-in-japan-mext/)
  - [Japanese Learning](services/japanese-learning/)
  - [Business in Japan](services/business-in-japan/)
  - [Data Consulting](services/data-consulting/)
- **MEXT session planner:** An interactive tool to build and copy preparation notes.
- **Community and social links:** Nagoya events, YouTube, and Instagram.

## Technology

The site is built with static HTML and CSS, plus vanilla JavaScript for the MEXT session planner. It has no build step or package dependencies.

## Preview locally

From the repository root, start a static HTTP server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. The service pages and assets are served from the same repository root.

## Deployment

GitHub Pages publishes the repository root from the `main` branch. Changes to the published branch are served at the live site linked above.
