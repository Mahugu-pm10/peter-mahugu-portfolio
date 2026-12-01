# Peter Mahugu — Personal Portfolio

A responsive, accessible, single-page portfolio built with HTML, CSS, JavaScript and Vite. Designed for static hosting on GitHub Pages.

## Requirements

- Node.js 20 or newer
- npm
- Git

## Run locally

```bash
git clone https://github.com/Mahugu-pm10/peter-mahugu-portfolio.git
cd peter-mahugu-portfolio
npm install
npm run dev
```

Vite prints a local development URL (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The optimized static website is written to `dist/`.

## Publish under your GitHub account

1. Create a **public** repository named `peter-mahugu-portfolio` under `Mahugu-pm10`.
2. Upload/push the contents of this project to the repository's `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and confirm that `Deploy portfolio to GitHub Pages` completes successfully.
6. The expected project URL is `https://mahugu-pm10.github.io/peter-mahugu-portfolio/`.

The workflow in `.github/workflows/deploy.yml` builds the site and deploys it on each push to `main`. The repository owner remains the GitHub account that creates the repository. Do not share your GitHub password or personal access token.

## Contact form

The contact form uses the visitor's default email application. When a visitor submits it, the site validates the required fields and opens a new email addressed to `pyttahmahugu@gmail.com`, with the subject and message filled in. The visitor reviews the draft and sends it from their own email account. This works on static hosting and does not require a server, API key or third-party form account.

If a visitor does not have an email application configured, the direct email link in the Contact section remains available.

## Add projects

Project placeholders are in the `#projects` section of `index.html`. To add a project, duplicate the `.project-placeholder` markup or create a project card using the same classes. Include a short description, technology list, and a link to the repository or live demo. Keep project claims factual.

## Update personal details and skills

- Main content and section copy: `index.html`
- Visual design, colors, breakpoints and themes: `src/style.css`
- Interactions, menu, theme and form behavior: `src/main.js`
- Site title and SEO metadata: `<head>` in `index.html`

The dark/light theme preference is stored in the visitor's browser. No user data is sent to this site.

## Security and privacy

- Never commit passwords, API keys, personal access tokens or private credentials.
- `.gitignore` excludes `.env` files and build output.
- The contact form opens a pre-filled email draft in the visitor’s own email application. The visitor chooses whether to send it.

## Accessibility and performance

- Semantic landmarks, labelled form fields, keyboard-operable controls and a skip link.
- Responsive layouts for mobile, tablet and desktop.
- Reduced-motion preference support.
- System theme toggle with saved preference.
- Optimized Vite production build and metadata for search/social previews.

## Ownership

This project is intended for Peter Mahugu's GitHub account `Mahugu-pm10`. Create the repository while signed into that account. Repository ownership, access control and administration are determined by GitHub, not by this source bundle.
