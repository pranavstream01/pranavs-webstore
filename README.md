# Pranav's WebStore

[Open the WebStore](https://pranavstream01.github.io/pranavs-webstore/) · [Direct site](https://pranav-drive-shelf.smootharch2048.chatgpt.site/workspace)

Search Pranav's shared Google Drive files and folders by name or tag. If the resource you need is missing, choose **Ask for something** to send a request. The bottom-right button pauses or resumes the cat animation.

## How it works

GitHub Pages serves the visitor interface and the silent 1080p background loop. Both links use the same search service and request inbox. Owner sign-in opens the secure dashboard on the main site, where permissions are checked on the server. The repository contains only public site files.

## Project files

- `index.html` and `style.css` define the page and responsive layout.
- `resources.js` and `search.js` handle results, links and requests.
- `motion.js` switches between MP4, WebM and a still poster and respects reduced motion.
- `art/` contains the loop and its poster.

GitHub Pages publishes directly from the root of the main branch. No build step is required. Local previews can show the page and animation. The live GitHub Pages origin is authorized to submit requests and search the shared catalog.
