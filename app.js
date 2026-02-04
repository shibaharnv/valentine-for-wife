/**
 * Valentine page interactions:
 * - No button escapes (moves away) when hovered/clicked
 * - After a few escapes show "You can't escape destiny!"
 * - Yes button triggers success screen + confetti
 */

const yesBtn = document.getElementById("yesBtn");
const noBtn  = document.getElementById("noBtn");
const title  = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const tiny   = document.getElementById("tiny");
const card   = document.getElementById("card");

let escapes = 0;

function rand(min, max){
  return Math.random() * (max - min) + min;
}

function moveNoButton(){
  const buttons = document.getElementById("buttons");
  const rect = buttons.getBoundingClientRect();

  // Keep it within buttons container area (with padding)
  const pad = 8;
  const maxX = rect.width - noBtn.offsetWidth - pad;
  const maxY = rect.height - noBtn.offsetHeight - pad;

  const x = rand(pad, Math.max(pad, maxX));
  const y = rand(pad, Math.max(pad, maxY));

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top  = `${y}px`;

  escapes += 1;

  if(escapes >= 3){
    title.textContent = "You can't escape destiny!";
    subtitle.textContent = `Nice try 😄 The No button escaped ${escapes} times!`;
    tiny.textContent = "Go on… you know what to click 💖";
  } else {
    tiny.textContent = `Oops! The No button escaped ${escapes} time${escapes===1?"":"s"}…`;
  }
}

function spawnHearts(){
  const container = document.querySelector(".hearts");
  const colors = [
    "rgba(255,77,141,.95)",
    "rgba(184,77,255,.9)",
    "rgba(255,214,231,.85)",
    "rgba(255,120,170,.9)"
  ];

  setInterval(() => {
    const h = document.createElement("span");
    h.className = "heart";
    const size = rand(10, 18);
    h.style.width = `${size}px`;
    h.style.height = `${size}px`;
    const left = rand(0, 100);
    h.style.left = `${left}vw`;
    h.style.background = colors[Math.floor(Math.random()*colors.length)];

    const duration = rand(6, 12);
    h.style.animationDuration = `${duration}s`;

    container.appendChild(h);

    setTimeout(() => h.remove(), (duration + 0.5) * 1000);
  }, 220);
}

function confettiBurst(){
  const wrap = document.createElement("div");
  wrap.className = "confetti";
  document.body.appendChild(wrap);

  const pieces = 120;
  for(let i=0;i<pieces;i++){
    const p = document.createElement("i");
    p.style.left = `${rand(0, 100)}vw`;
    p.style.animationDuration = `${rand(3.5, 6.5)}s`;
    p.style.animationDelay = `${rand(0, 0.6)}s`;
    p.style.borderRadius = `${rand(2, 8)}px`;
    // random bright color
    p.style.background = `hsl(${Math.floor(rand(0,360))} 90% 65%)`;
    wrap.appendChild(p);
  }

  setTimeout(() => wrap.remove(), 8000);
}

function onYes(){
  card.classList.add("success");
  title.textContent = "Yay!!!";
  subtitle.textContent = "I knew you'd say yes! 💕";
  tiny.textContent = "You just made me the happiest person! 💖💖💖";

  // Hide buttons, show a little extra hearts row
  document.getElementById("buttons").style.display = "none";

  const extra = document.createElement("div");
  extra.style.marginTop = "14px";
  extra.style.fontSize = "18px";
  extra.textContent = "💜 💖 💞 💓 💗 💘";
  card.appendChild(extra);

  confettiBurst();
}

// Escape on hover + click (mobile)
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});

yesBtn.addEventListener("click", onYes);

spawnHearts();
