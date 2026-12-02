/* =========================
   STARS GENERATOR
========================= */

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 250; i++) {

    const star = document.createElement("div");

    star.className = "star";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
        (Math.random() * 4 + 2) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    starsContainer.appendChild(star);

}


/* =========================
   SHOOTING STARS
========================= */

function createShootingStar() {

    const container = document.getElementById("shooting-stars");

    const shootingStar = document.createElement("div");

    shootingStar.className = "shooting-star";

    shootingStar.style.left = Math.random() * 100 + "%";

    shootingStar.style.top = Math.random() * 60 + "%";

    container.appendChild(shootingStar);

    setTimeout(() => {
        shootingStar.remove();
    }, 2500);

}

setInterval(createShootingStar, 4500);


/* =========================
   MAGIC PARTICLES
========================= */

const particlesContainer = document.getElementById("particles");

for (let i = 0; i < 35; i++) {

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (Math.random() * 15 + 10) + "s";

    particle.style.animationDelay =
        Math.random() * 15 + "s";

    particlesContainer.appendChild(particle);

}


/* =========================
   SCREEN NAVIGATION
========================= */

function goTo(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {

        screen.classList.remove("active");

    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   ROOMS
========================= */

function openRoom(roomId) {

    goTo(roomId);

}


/* =========================
   SECRET BOXES
========================= */

const boxMessages = [

    "الأشياء الجميلة لا تحتاج دائمًا إلى مناسبة لتحدث. ✨",

    "العالم مليء بالتفاصيل الصغيرة التي تستحق الانتباه. 🌷",

    "أتمنى أن تكون أيامك القادمة مليئة بالمفاجآت الجميلة. 💜"

];

function revealBox(box, index) {

    const result = document.getElementById("box-result");

    result.textContent = boxMessages[index];

    box.innerHTML = "<span>✨</span>";

    box.disabled = true;

}


/* =========================
   LANGUAGES
========================= */

const words = [

    {
        word: "Wonder",
        translation: "الدهشة",
        language: "ENGLISH"
    },

    {
        word: "Étoile",
        translation: "نجمة",
        language: "FRENCH"
    },

    {
        word: "Esperanza",
        translation: "الأمل",
        language: "SPANISH"
    },

    {
        word: "光",
        translation: "النور",
        language: "JAPANESE"
    },

    {
        word: "Serendipity",
        translation: "اكتشاف شيء جميل دون توقع",
        language: "ENGLISH"
    },

    {
        word: "꿈",
        translation: "الحلم",
        language: "KOREAN"
    }

];

let currentWord = 0;

function nextWord() {

    currentWord++;

    if (currentWord >= words.length) {
        currentWord = 0;
    }

    const item = words[currentWord];

    const word = document.getElementById("word");
    const translation = document.getElementById("translation");
    const language = document.getElementById("language");

    word.style.opacity = 0;
    translation.style.opacity = 0;

    setTimeout(() => {

        word.textContent = item.word;

        translation.textContent = item.translation;

        language.textContent = item.language;

        word.style.opacity = 1;
        translation.style.opacity = 1;

    }, 250);

}


/* =========================
   QUIZ
========================= */

function checkAnswer(answer) {

    const result = document.getElementById("quiz-result");

    if (answer === "الحفرة") {

        result.textContent =
            "إجابة صحيحة! الباب الأخير أصبح مفتوحًا... ✨";

        setTimeout(() => {

            goTo("ending");

        }, 1800);

    } else {

        result.textContent =
            "ليست الإجابة الصحيحة، حاولي مرة أخرى.";

    }

}


/* =========================
   FINAL CELEBRATION
========================= */

function createConfetti() {

    const symbols = [
        "✨",
        "⭐",
        "💜",
        "🌸",
        "✦",
        "🎉"
    ];

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.fontSize =
            (Math.random() * 20 + 12) + "px";

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

  }
