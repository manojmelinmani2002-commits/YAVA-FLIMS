# YAVA — Video Editing Studio

This is the editable website from version 2, including the revised YAVA wordmark. The HTML, CSS, JavaScript, fonts, images and videos are the files used on the site. They are placed at the ZIP root for easy use.

## Open the site

1. Extract the entire ZIP into a folder.
2. Open index.html in a browser. All assets are local and no installation or build is required.
3. To edit, open that folder in VS Code or another code editor. Save your changes and refresh the page.

For a local server, run `python -m http.server 8000 --bind 127.0.0.1` from the extracted folder if Python is installed. Open http://127.0.0.1:8000 in your browser. Press Ctrl+C to stop the server.

## Make changes

- **index.html** contains the page copy, trial offer, portfolio labels, FAQ, contact address and inline vector logo. Look for `id="mark"` to edit the logo in both the header and footer.
- **style.css** controls colours, type, spacing and mobile layouts.
- **studio.js** controls video playback, the portfolio filters, the mobile menu and the enquiry form. The form opens a draft in the visitor's email app or lets them copy a brief. It has no server or database. When changing the trial price, update all matching text and option values in both index.html and studio.js.
- **assets/** contains the hero image, site icon, video covers and four MP4 files. Replace the media using the same filenames to preserve the links. The three samples are pace.mp4, north.mp4 and amber.mp4. Update sample titles, times and alt text in index.html and the info entries in studio.js when the content changes.
- **showreel.mp4** is a 16-second, 24 fps video in assets/. Its end logo is part of the video. If you change the runtime or frame rate, update the ruler in index.html and the playback calculations in studio.js.
- **fonts/** contains the local typefaces and their licence files. Keep the licences with the fonts.

## Publish a copy

Use the extracted folder as the root of a static website. Keep index.html, style.css, studio.js, assets/ and fonts/ together. README.md is optional on the server. Check the contact address, trial scope and sample work before publishing. Changes to this copy are independent of the hosted YAVA site.
