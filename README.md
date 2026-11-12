# Kinetic Morph Loader

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/kinetic-morph-loader/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Reconstruction of the uploaded 6.67-second video.

## Exact readable JavaScript declarations from the video

```js
// Duration: 4.5s
const DURATION = 4500;
let currentProgress = 0;
let targetProgress = 0;
let startTime = performance.now();
let lastFrameTime = performance.now();
let animationId = null;
let isRunning = false;
```

## Visible behavior recreated
- Four geometric tiles (three white, one orange) rotate and morph.
- Percentage counter progresses to 100%.
- Thin progress line fills from left to right.
- Completion reveals a white screen reading “Hey”.
- Replay button restarts the loader.
- HTML, CSS and JS code tabs display source snippets.

The tiny source panel does not expose the entire original code, so the declarations above are transcribed from the readable frame and the rest is reconstructed to match the visible animation and layout.

## Run
```bash
python -m http.server 8000
```
Open http://localhost:8000

No npm install required.

## Files
- index.html
- style.css
- script.js
