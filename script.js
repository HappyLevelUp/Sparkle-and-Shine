let score = 0;
const total = 15;
const audio = document.getElementById("bday-audio");

const msg = `ciee ulangg tahunn nii
barakallah tinaaa🥳
This appreciation is for my bestie who turns 21 today!

Happiest birthday to my 911 call whenever I don’t know what to do, my partner in almost everything, and the person who always knows how to make things feel okay again. (anjaii inggris hehe)

semogaa panjang umur, sehat selalu, dilancarkan rezeki dan segala urusannya, semoga hari hari tina dipenuhi hal hal baik, penuh keberkahan, keselamatan, dan kebahagiaan✨

semoga apapun yang tina doakan segera dikabulkan, semoga kalau suatu hari tina bersedih, tinaa inget bahwa ada bahagia yg menunggu setelahnya, pokonya semoga semua wishlist tina bisa terwujud🤲🏻

Terima kasih sudah jadi telinga, walaupun kadang abi suka ngomong kasar😅
terima kasih jugaa sudah lahir dibumi, kalau di mars tina pasti jadi alien😂

sekali lagi, selamat ulang tahun tinn🫂
always proud of you
be happy always✨`;

function toggleMusic() {
  if (audio.paused) {
    audio.play();
    document.getElementById("music-btn").innerText = "🔊";
  } else {
    audio.pause();
    document.getElementById("music-btn").innerText = "🔇";
  }
}

function startApp() {
  audio.play().catch(() => {});
  document.getElementById("music-btn").innerText = "🔊";
  document.getElementById("stage-welcome").classList.remove("active");
  document.getElementById("stage-game").classList.add("active");
  spawnBalloons();
}

function spawnBalloons() {
  const area = document.getElementById("game-area");
  const colors = ["#ff8fa3", "#a2d2ff", "#d4a373", "#fdf6f0"];
  for (let i = 0; i < total; i++) {
    setTimeout(() => {
      const b = document.createElement("div");
      b.className = "balloon";
      b.style.left = Math.random() * 80 + 10 + "%";
      b.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      b.innerHTML = "🐱";
      b.onclick = function () {
        score++;
        document.getElementById("score").innerText = score;
        this.remove();
        if (score === total) {
          setTimeout(() => {
            document.getElementById("stage-game").classList.remove("active");
            document.getElementById("stage-cake").classList.add("active");
          }, 500);
        }
      };
      area.appendChild(b);
    }, i * 800);
  }
}

function blowCandle() {
  document.getElementById("flame").classList.add("off");
  document.getElementById("cake-status").innerText =
    "🫶🏻 yey 21 ! happy level up! 🫶🏻";
  confetti({
    particleCount: 100,
    spread: 70,
    colors: ["#ff8fa3", "#a2d2ff", "#d4a373"],
  });

  setTimeout(() => {
    document.getElementById("stage-cake").classList.remove("active");
    document.getElementById("stage-final").classList.add("active");
    startTypewriter();
  }, 1000);
}

function startTypewriter() {
  document.getElementById("message-box").style.display = "block";
  let i = 0;
  const box = document.getElementById("message-box");
  function type() {
    if (i < msg.length) {
      box.innerHTML += msg.charAt(i);
      i++;
      setTimeout(type, 35);
      box.scrollTop = box.scrollHeight;
    } else {
      setTimeout(() => {
        document.getElementById("gallery-container").style.display = "block";
      }, 500);
    }
  }
  type();
}
