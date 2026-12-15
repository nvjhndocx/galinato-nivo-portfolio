# JSON-Driven Personal Portfolio Website

**Author:** Nivo Jhone Galinato
**Course:** IT 110 – Final Project

## Description
A personal portfolio website whose content comes entirely from `data/portfolio.json`. JavaScript fetches the file, checks the response, parses it with `response.json()`, and builds every section in the DOM. Adding a project, skill, education record or social link only requires editing the JSON.

## Technologies
HTML5, CSS3 (Flexbox, Grid, media queries), vanilla JavaScript, static JSON, GitHub Pages. No frameworks or libraries.

## Features
- Loading indicator and a readable error message with a "Try again" button
- Dynamic rendering of navigation, skills, experience, projects, education and social links
- Dark / light mode (remembered between visits)
- Responsive mobile menu
- Project filter (categories are generated from the JSON)
- Active navigation highlight while scrolling
- Back-to-top button
- Keyboard-friendly: skip link, visible focus styles, semantic HTML

## Folder structure
```
index.html
README.md
data/portfolio.json
css/style.css
js/script.js
images/
```

## How to add a project
Open `data/portfolio.json`, add a new object to the `projects` array with `title`, `description`, `image`, `technologies` (array), `link` and `category`, save, and refresh the page.

"Floor plan images created with AI assistance (Claude)"

Tools engineers and contractors use for floor plans

Professional: AutoCAD (2D drafting), Revit (full building models), ArchiCAD, SketchUp, Chief Architect. Autodesk offers student licenses, so check if you qualify.

Beginner-friendly: Sweet Home 3D (free, runs on Windows), Floorplanner and SketchUp Free (in the browser), RoomSketcher, Planner 5D.

## Run locally
Browsers block `fetch()` on `file://`, so use a local server (for example VS Code Live Server).

## Links
- Repository: https://github.com/YOUR-GITHUB-USERNAME/YOUR-REPO-NAME
- Live site: https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPO-NAME/

## Screenshots
Desktop and mobile screenshots of the deployed site are included in the submission.
