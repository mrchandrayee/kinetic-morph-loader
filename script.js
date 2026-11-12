// Duration: 4.5s
const DURATION = 4500;
let currentProgress = 0;
let targetProgress = 0;
let startTime = performance.now();
let lastFrameTime = performance.now();
let animationId = null;
let isRunning = false;

const number = document.querySelector("#number");
const line = document.querySelector("#line");
const statusText = document.querySelector("#status");
const stage = document.querySelector("#stage");
const replayButton = document.querySelector("#replay");

function animate(now) {
  if (!isRunning) return;
  targetProgress = Math.min(((now - startTime) / DURATION) * 100, 100);
  const delta = now - lastFrameTime;
  const easing = 1 - Math.exp(-delta / 90);
  currentProgress += (targetProgress - currentProgress) * easing;
  lastFrameTime = now;

  if (targetProgress === 100 && 100 - currentProgress < 0.15) currentProgress = 100;
  number.textContent = String(Math.floor(currentProgress));
  line.style.width = `${currentProgress}%`;

  if (currentProgress >= 100) {
    number.textContent = "100";
    statusText.textContent = "COMPLETE";
    isRunning = false;
    animationId = null;
    stage.classList.add("done");
    return;
  }
  animationId = requestAnimationFrame(animate);
}

function start() {
  if (animationId !== null) cancelAnimationFrame(animationId);
  currentProgress = 0;
  targetProgress = 0;
  startTime = performance.now();
  lastFrameTime = startTime;
  isRunning = true;
  number.textContent = "0";
  line.style.width = "0%";
  statusText.textContent = "INITIALIZING";
  stage.classList.remove("done");
  animationId = requestAnimationFrame(animate);
}

const snippets = {
html: `<div class="loader">
  <div class="tiles">
    <i></i><i></i><i></i><i></i>
  </div>
  <div class="number"><strong>0</strong><small>%</small></div>
  <div class="line"><span></span></div>
</div>
<div class="end-screen">Hey</div>`,
css: `.tiles {
  position: relative;
  width: 40px;
  height: 40px;
  animation: spin 3s linear infinite;
}
.tiles i {
  position: absolute;
  width: 13px;
  height: 13px;
  background: #fff;
  animation: morph 1.2s ease-in-out infinite alternate;
}
@keyframes morph {
  50% { border-radius: 50%; transform: scale(1.12) rotate(45deg); }
}`,
js: `// Duration: 4.5s
const DURATION = 4500;
let currentProgress = 0;
let targetProgress = 0;
let startTime = performance.now();
let lastFrameTime = performance.now();
let animationId = null;
let isRunning = false;`
};
const code = document.querySelector("#code");
const tabs = [...document.querySelectorAll("[data-file]")];
function selectFile(file) {
  code.textContent = snippets[file];
  tabs.forEach(tab => {
    tab.classList.toggle("selected", tab.dataset.file === file);
    tab.setAttribute("aria-selected", String(tab.dataset.file === file));
  });
}
tabs.forEach(tab => tab.addEventListener("click", () => selectFile(tab.dataset.file)));
selectFile("js");
replayButton.addEventListener("click", start);
start();
