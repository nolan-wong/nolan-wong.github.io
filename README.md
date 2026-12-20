# Nolan Wong — Portfolio

Pages: `index.html` (home), `projects.html` (all projects), `project.html?p=<id>` (one project), `resume.html`.

## Where to edit
- **Project text and photos:** `assets/projects.js`. Each project has `gallery` (photos with captions), `design` (Design Process bullets) and `outcome` (Outcome bullets). Lines starting with "Add:" are spots for you to fill in.
- **Email, LinkedIn, GitHub, resume PDF:** the `SITE` block at the top of `assets/site.js`.
- **Resume PDF:** save it as `assets/Nolan_Wong_Resume.pdf`.
- **Colors and fonts:** `assets/style.css`.

## Adding a photo
1. Put the image in `assets/img/<project folder>/`.
2. In `assets/projects.js`, set that slot's `src` to the image path and write a caption. Add `fit: 'contain'` for drawings or plots so nothing gets cropped.

Empty slots (`src: ''`) show "Add a photo" only when you preview with Live Server. On the live site they are hidden.
