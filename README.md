# JSON-Driven Personal Portfolio Website

**Author:** Nivo Jhone Galinato

**Course:** IT 110 – Final Project

## Description
A personal portfolio website whose content comes entirely from data/portfolio.json. JavaScript fetches the file, checks the response, parses it with response.json(), and builds every section in the DOM. Adding a project, skill, education record, social link or gallery image only requires editing the JSON file.

## Live Site and Repository
- Live site: https://nvjhndocx.github.io/galinato-nivo-portfolio/
- Repository: https://github.com/nvjhndocx/galinato-nivo-portfolio

## Technologies
HTML5, CSS3 (Flexbox, Grid, media queries), vanilla JavaScript, static JSON, GitHub Pages. No frameworks or libraries.

## Features
- Loading indicator and a readable error message with a "Try again" button
- Dynamic rendering of navigation, skills, experience, projects, education, gallery images and social links from JSON
- Dark / light mode (remembered between visits)
- Responsive mobile menu
- Project filter (categories are generated from the JSON)
- Image gallery per project category, with an enlarged view
- Active navigation highlight while scrolling
- Back-to-top button
- Keyboard-friendly: skip link, visible focus styles, semantic HTML

## Folder Structure
- index.html
- README.md
- data/portfolio.json
- css/style.css
- js/script.js
- images/

## How to Add a Project
Open data/portfolio.json, add a new object to the projects array with title, description, image, technologies (an array), link and category, save, and refresh the page.

## Screenshots
Desktop view: screenshots/desktop.png

Mobile view: screenshots/mobile.jpg

## Acknowledgments
AI assistance (Claude, by Anthropic) was used while building this project, including parts of the code and the floor plan and thumbnail images.
