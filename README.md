# Pranav's WebStore

[Open the WebStore](https://pranavstream01.github.io/pranavs-webstore/) · [Direct site](https://pranav-drive-shelf.smootharch2048.chatgpt.site/workspace)

Search Pranav's shared Google Drive files and folders by name or tag. If the resource you need is missing, choose **Ask for something** to send a request. The bottom-right button pauses or resumes the cat animation.

## How it works

GitHub Pages serves the visitor interface and the silent 1080p background loop. Both links use the same search service and request inbox. Owner sign-in opens the secure dashboard on the main site, where permissions are checked on the server. The repository contains only public site files.

## Visit privacy

The Privacy button on the public page controls visit reporting for this site in your browser. The site honors Global Privacy Control and Do Not Track. It uses a temporary code for each tab, which resets after 30 minutes of inactivity or at midnight in India. A name is attached to a visit only if the visitor explicitly allows this when sending a request.

Only the store owner can view traffic reports. They cover up to 30 calendar days and show time, device category, browser, operating system, approximate country where available, referral category and activity counts. They exclude IP addresses, raw user agents, search terms and link targets. Requests still reach the owner when reporting is off.

## Project files

- `index.html` and `style.css` define the page and responsive layout.
- `resources.js` and `search.js` handle results, links and requests.
- `visits.js` handles privacy preferences and anonymous visit updates.
- `motion.js` switches between MP4, WebM and a still poster and respects reduced motion.
- `art/` contains the loop and its poster.

GitHub Pages publishes directly from the root of the main branch. No build step is required. Local previews can show the page and animation. The live GitHub Pages origin is authorized to submit requests and search the shared catalog.
