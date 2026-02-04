const yesBtn = document.getElementById("yesBtn");
const noBtn  = document.getElementById("noBtn");

const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const tiny = document.getElementById("tiny");

const afterYes = document.getElementById("afterYes");
const loveNoteText = document.getElementById("loveNoteText");

const bgMusic = document.getElementById("bgMusic");

const rightSlideshow = document.getElementById("rightSlideshow");
const slideImage = document.getElementById("slideImage");

// ✅ Personal note
const PERSONAL_MESSAGE = `
You are my favorite person in this whole world. 💜
Thank you for being with me, supporting me, and making life beautiful.
I love you today, tomorrow, and always. ❤️

Now… can I take you for a special date? 😄
`;

// ✅ Photo list (must exist in /assets)
const PHOTOS = [
  "assets/photo1.jpg",
  "assets/photo2.jpg",
  "assets/photo3.jpg",
  "assets/photo4.jpg",
];

const INTERVAL_MS = 3500;
let slideIndex = 0;
let timerId = null;

// No button escape (within button area)
let escapes = 0;
function moveNoButton(){
  const buttons = document.getElementById("buttons");
  const rect = buttons.getBoundingClientRect();

  const pad = 8;
  const maxX = rect.width - noBtn.offsetWidth - pad;
  const maxY = rect.height - noBtn.offsetHeight - pad;

  const x = Math.random() * Math.max(pad, maxX);
  const y = Math.random() * Math.max(pad, maxY);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  escapes++;
  tiny.textContent = `Nope 😄 (${escapes})`;
}

// Start slideshow on right side
function startSlideshow(){
  if (!PHOTOS.length) return;

  // show first immediately
  slideImage.src = PHOTOS[slideIndex];

  // reset timer
  if (timerId) clearInterval(timerId);

  timerId = setInterval(() => {
    slideIndex = (slideIndex + 1) % PHOTOS.length;
    slideImage.src = PHOTOS[slideIndex];
  }, INTERVAL_MS);
}

// YES click
async function onYes(){
  // play music (works because user gesture)
  try { await bgMusic.play(); } catch(e) {}

  // hide buttons
  const buttons = document.getElementById("buttons");
  buttons.style.display = "none";

  // show after section
  afterYes.hidden = false;
  loveNoteText.textContent = PERSONAL_MESSAGE.trim();

  // show right slideshow now
  rightSlideshow.classList.add("show");
  rightSlideshow.setAttribute("aria-hidden", "false");

  // update header
  title.textContent = "Yay!!! 💕";
  subtitle.textContent = "I knew you'd say yes!";

  startSlideshow();
}

// Events
yesBtn.addEventListener("click", onYes);
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", (e) => { e.preventDefault(); moveNoButton(); });
