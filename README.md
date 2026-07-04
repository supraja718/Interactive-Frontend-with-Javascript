# TaskFlow Lite

TaskFlow Lite is a client-side task management app built with vanilla JavaScript. It uses localStorage for persistent data, modular JavaScript files for structure, responsive styling, and accessibility-friendly interactions.

## Features
- Add, complete, and delete tasks
- Filter by all, active, or completed tasks
- Persist tasks between browser refreshes
- Responsive UI with a dark/light theme toggle

## Project structure
- index.html: app shell
- styles/main.css: core app styling
- styles/utilities.css: helper classes
- app.js: app entry point and event wiring
- modules/storage.js: storage helpers
- modules/render.js: DOM rendering helpers
- modules/validation.js: form validation logic

## Run locally
Open index.html in a browser, or serve the folder with a simple static server such as `python -m http.server`.
