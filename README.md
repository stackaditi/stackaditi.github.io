# Aditi Desk

An interactive, desktop-inspired personal portfolio for Aditi Sahay, a final-year Computer Science and Engineering (Data Science) student. It is an original static HTML, CSS and JavaScript implementation built using my existing portfolio content. It takes conceptual inspiration from Siddharth Rai's [SidOS](https://github.com/HiSiddharth/HiSiddharth.github.io) and desktop computing metaphors, without copying its code, personal data, or assets.

## Features

- Responsive desktop with launch shortcuts and a floating application dock
- Movable, minimizable, maximizable and closable windows
- About, projects, skills, education, and contact apps
- Project case studies and repository/documentation links
- Local-only terminal commands and application search
- No resume upload, no backend, no AI service, and no external tracking

## Run locally

Open `index.html` in your browser. For a local server, run `python -m http.server 8000` from this folder and visit http://localhost:8000.

## Deploy with GitHub Pages

1. Create a **public** repository named `stackaditi.github.io` on the `stackaditi` GitHub account.
2. Upload all extracted files and the `assets` folder to the root of its `main` branch. If GitHub already added a README, replace it with this one.
3. Go to **Settings → Pages** and under Build and deployment choose **Deploy from a branch**. Set branch to `main` and folder to `/ (root)`; save.
4. Wait for GitHub Pages to finish publishing. Open https://stackaditi.github.io/ after GitHub displays the published site.

All paths are relative. No npm, environment variables, or build command is required. The `.nojekyll` file is optional for this simple site.

The existing portfolio hosted on Vercel is independent of this project. The old Missing Child Tracking System deployment URL is intentionally not included because its availability was not confirmed; the project documentation link is supplied instead.
