const screens = document.querySelectorAll(".screen");
let current = 0;

function nextScreen() {
  screens[current].classList.remove("active");
  current++;
  screens[current].classList.add("active");
}

const yesSound = document.getElementById("yesSound");

function heartSpray() {
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";

    // Start from center
    heart.style.left = "50%";
    heart.style.top = "50%";

    // Random direction
    const x = (Math.random() - 0.5) * 600 + "px";
    const y = (Math.random() - 0.5) * 600 + "px";

    heart.style.setProperty("--x", x);
    heart.style.setProperty("--y", y);

    document.body.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
      heart.remove();
    }, 1500);
  }
}


function yes() {
  yesSound.currentTime = 0;
  yesSound.play();

  heartSpray();   // 💖 spray hearts

  setTimeout(() => {
    nextScreen();
  }, 800); // small delay so hearts appear before screen changes
}






const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");

function moveNo() {
  const x = Math.random() * 250 - 125;
  const y = Math.random() * 150 - 75;

  noBtn.style.position = "relative";
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  question.style.transform = "translateX(-20px)";
  question.innerText = "are you sure? :(((";
}

// Move on hover
noBtn.addEventListener("mouseover", moveNo);

// Move on click (but prevent actual click)
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNo();
});
