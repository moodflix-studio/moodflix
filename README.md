# MoodFlix

Files:
- `index.html`  the page
- `style.css`   the purple theme
- `app.js`      all the app code. Your Firebase config and YouTube key are at the very top.

## Run it in VS Code
1. VS Code: File > Open Folder > choose this `MoodFlix` folder.
2. Install the extension "Live Server" (Ritwick Dey). VS Code will suggest it automatically.
3. Right-click `index.html` > "Open with Live Server".
4. The browser opens at http://127.0.0.1:5500/index.html

Do not double-click index.html. Firebase login and the YouTube player do not work from a file path.

## Put it online (GitHub Pages)
Upload all three files (index.html, style.css, app.js) to a public GitHub repository,
then Settings > Pages > Deploy from a branch > main / (root).
Add `YOUR-USERNAME.github.io` to Firebase > Authentication > Settings > Authorized domains,
and to the website restriction of your YouTube API key.
