# OmniShop E-Portfolio

A static GitHub Pages-compatible e-portfolio for the TTTN3133 Secure Programming group project.

## Files
- `index.html` — page content, including six separate flaw demonstration sections
- `style.css` — responsive styling
- `script.js` — YouTube embedding, mobile navigation, and GitHub repository link

## Add the six YouTube videos
In `index.html`, find the six `data-video` attributes in the **Security flaw demonstrations** section. Replace `VIDEO_ID_1` through `VIDEO_ID_6` with the corresponding YouTube URLs.

Supported formats include:
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/shorts/VIDEO_ID`

The page converts valid links to privacy-enhanced YouTube embed URLs.

## Add your GitHub repository
In `script.js`, replace `PROJECT_REPOSITORY_URL` with your group's actual GitHub repository URL.

## Preview
Open `index.html` in a modern browser. An internet connection is needed for Google Fonts and YouTube embeds.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Go to **Settings → Pages**.
4. Choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

No Node.js, PHP, database, build process, or backend is required.
