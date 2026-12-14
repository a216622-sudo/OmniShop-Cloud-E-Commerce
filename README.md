# OmniShop E-Portfolio

A standalone, responsive static website for the TTTN3133 Secure Programming group project.

## Files

- `index.html` — page content and sections
- `style.css` — responsive dark cybersecurity theme
- `script.js` — YouTube URL embedding, mobile navigation, and repository link

## Preview locally

You can simply double-click `index.html` to open it in a browser. An internet connection is required for Google Fonts and embedded YouTube videos.

## Add your YouTube videos

Open `index.html` and find the two `data-video` attributes in the **Project demonstrations** section.

Replace the sample values:

```html
data-video="https://www.youtube.com/watch?v=VIDEO_ID_1"
data-video="https://www.youtube.com/watch?v=VIDEO_ID_2"
```

with your actual YouTube URLs. Both regular YouTube watch links and `https://youtu.be/...` links are supported. The script converts valid links into privacy-enhanced YouTube embeds.

## Add your GitHub repository

Open `script.js` and replace the value of `PROJECT_REPOSITORY_URL` with your group's repository URL.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `OmniShop-EPortfolio`.
2. Upload `index.html`, `style.css`, `script.js`, and this README to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The published URL will appear in the Pages settings.

No Node.js, PHP, database, build step, or server-side code is required.

## Before submission

- Replace the sample YouTube URLs.
- Replace the GitHub repository URL.
- Confirm lecturer, semester, member names, and matric numbers.
- Add screenshots or extra video entries if required by your lecturer.
- Check the published GitHub Pages URL on desktop and mobile.

## Important

This is an academic project portfolio page. The architecture diagram is a high-level conceptual illustration; use the group's report for the complete technical design. The website does not host or execute the OmniShop demo application.
