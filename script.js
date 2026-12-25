
const startButton = document.getElementById("startButton");
const intro = document.getElementById("intro");
const message = document.getElementById("message");

// NAME REVEAL
const groupName = intro.querySelector("h2");
const originalName = "MUNYATUL MUSOLLI";

groupName.innerHTML = "";

[...originalName].forEach((letter, index) => {
    const span = document.createElement("span");
    span.textContent = letter === " " ? "\u00A0" : letter;
    span.style.display = "inline-block";
    span.style.opacity = "0";
    span.style.animation =
        `nameReveal 0.6s ease forwards ${index * 0.09}s`;
    groupName.appendChild(span);
});

const animationStyle = document.createElement("style");

animationStyle.textContent = `
@keyframes nameReveal {
    0% {
        opacity: 0;
        transform: translateY(25px);
        filter: blur(8px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
        filter: blur(0);
        text-shadow: 0 0 10px #d4af37, 0 0 25px #d4af37;
    }
}

@keyframes floatUp {
    from {
        transform: translateY(0);
        opacity: 0;
    }
    20% { opacity: 1; }
    to {
        transform: translateY(-110vh);
        opacity: 0;
    }
}
`;

document.head.appendChild(animationStyle);


// DIGITAL RAIN
function createDigitalRain() {
    const rainArea = document.querySelector(".digital-rain");

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";

    rainArea.appendChild(canvas);

    let drops = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        drops = [];

        const amount = Math.floor(canvas.width / 7);

        for (let i = 0; i < amount; i++) {
            drops.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                speed: Math.random() * 2.5 + 1,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.6 + 0.2,
                trail: Math.random() * 3 + 2
            });
        }
    }

    resize();
    window.addEventListener("resize", resize);

    function animateRain() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        drops.forEach(drop => {
            ctx.beginPath();
            ctx.arc(drop.x, drop.y, drop.size, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(16, 220, 145, ${drop.opacity})`;
            ctx.shadowBlur = 12;
            ctx.shadowColor = "#10b981";
            ctx.fill();

            for (let i = 1; i <= drop.trail; i++) {
                ctx.beginPath();
                ctx.arc(
                    drop.x,
                    drop.y - i * 7,
                    Math.max(0.5, drop.size - i * 0.25),
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(16, 185, 129, ${drop.opacity / (i * 2)})`;

                ctx.fill();
            }

            drop.y += drop.speed;

            if (drop.y > canvas.height + 30) {
                drop.y = -20;
                drop.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animateRain);
    }

    animateRain();
}


// PARTICLE AB24
function createParticles() {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.id = "particleCanvas";
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "0";

    document.body.appendChild(canvas);

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const particles = [];
    const textCanvas = document.createElement("canvas");
    const textCtx = textCanvas.getContext("2d");

    textCanvas.width = 1000;
    textCanvas.height = 350;

    textCtx.fillStyle = "white";
    textCtx.font = "bold 220px Arial";
    textCtx.textAlign = "center";
    textCtx.textBaseline = "middle";
    textCtx.fillText("AB24", 500, 175);

    const imageData = textCtx.getImageData(0, 0, 1000, 350);

    for (let y = 0; y < 350; y += 5) {
        for (let x = 0; x < 1000; x += 5) {
            const index = (y * 1000 + x) * 4;

            if (imageData.data[index + 3] > 100) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    targetX: x,
                    targetY: y,
                    size: Math.random() * 2 + 1,
                    speed: window.innerWidth <= 600
    ? Math.random() * 0.04 + 0.04
    : Math.random() * 0.04 + 0.02
                });
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const isMobile = window.innerWidth <= 600;

const scale = isMobile
    ? Math.min(
        canvas.width / 1100,
        canvas.height / 450
      )
    : Math.min(
        canvas.width / 1600,
        canvas.height / 700
      );

const offsetX = (canvas.width - 1000 * scale) / 2;

const offsetY = (canvas.height - 350 * scale) / 2
    + (isMobile ? -70 : -90);

        particles.forEach(p => {
            const tx = offsetX + p.targetX * scale;
            const ty = offsetY + p.targetY * scale;

            p.x += (tx - p.x) * p.speed;
            p.y += (ty - p.y) * p.speed;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            ctx.fillStyle = Math.random() > 0.2
                ? "#10b981"
                : "#d4af37";

            ctx.shadowBlur = 12;
            ctx.shadowColor = ctx.fillStyle;
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}


// FLOATING BUBBLES
function createBubbles() {
    const bubbleArea = document.querySelector(".bubbles");

    if (!bubbleArea || bubbleArea.children.length > 0) return;

    for (let i = 0; i < 35; i++) {
        const bubble = document.createElement("span");
        const size = Math.random() * 18 + 8;

        bubble.style.position = "absolute";
        bubble.style.width = size + "px";
        bubble.style.height = size + "px";
        bubble.style.left = Math.random() * 100 + "%";
        bubble.style.bottom = "-30px";
        bubble.style.border = "1px solid #10b981";
        bubble.style.borderRadius = "50%";
        bubble.style.boxShadow = "0 0 12px #10b981";
        bubble.style.animation =
            `floatUp ${Math.random() * 6 + 5}s linear infinite`;

        bubbleArea.appendChild(bubble);
    }
}


// PHOTO SLIDESHOW
// GAMBAR BERADA TERUS DALAM REPOSITORY
const photos = Array.from(
    { length: 24 },
    (_, index) =>
        `photo${String(index + 1).padStart(2, "0")}.jpeg`
);

const slideshowImage = document.getElementById("slideshowImage");
const photoCounter = document.getElementById("photoCounter");
const previousPhoto = document.getElementById("previousPhoto");
const nextPhoto = document.getElementById("nextPhoto");

let currentPhoto = 0;
let slideTimer = null;

function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;

    slideshowImage.classList.add("changing");

    setTimeout(() => {
        slideshowImage.src = photos[currentPhoto];

        photoCounter.textContent =
            `${currentPhoto + 1} / ${photos.length}`;

        slideshowImage.classList.remove("changing");
    }, 300);
}


// SLIDESHOW - 3 SECONDS + FINAL ENDING
function startSlideshow() {
    if (slideTimer) clearInterval(slideTimer);

    slideTimer = setInterval(() => {

        if (currentPhoto === photos.length - 1) {
            clearInterval(slideTimer);
            slideTimer = null;

            const finalEnding =
                document.getElementById("finalEnding");

            if (finalEnding) {
                finalEnding.classList.remove("hidden");

                finalEnding.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        } else {
            showPhoto(currentPhoto + 1);
        }

    }, 3000);
}


// PREVIOUS PHOTO
previousPhoto.addEventListener("click", () => {
    showPhoto(currentPhoto - 1);
    startSlideshow();
});


// NEXT PHOTO
nextPhoto.addEventListener("click", () => {
    showPhoto(currentPhoto + 1);
    startSlideshow();
});


// FADE TRANSITION
startButton.addEventListener("click", function () {
    startButton.disabled = true;

    intro.style.transition = "opacity 1s ease";
    intro.style.opacity = "0";

    setTimeout(() => {
        intro.classList.add("hidden");

        const particleCanvas =
            document.getElementById("particleCanvas");

        if (particleCanvas) particleCanvas.remove();

        message.style.opacity = "0";
        message.style.transition = "opacity 1.5s ease";

        message.classList.remove("hidden");

        createBubbles();
        showPhoto(0);
        startSlideshow();

        requestAnimationFrame(() => {
            message.style.opacity = "1";
        });

    }, 1000);
});


// START ANIMATIONS
createDigitalRain();
createParticles();


// BACKGROUND MUSIC
const backgroundMusic =
    document.getElementById("backgroundMusic");

const musicPrompt =
    document.getElementById("musicPrompt");

backgroundMusic.volume = 0.5;

intro.addEventListener("pointerdown", function(event) {

    if (event.target.closest("#startButton")) {
        return;
    }

    if (!backgroundMusic.paused) {
        return;
    }

    backgroundMusic.play().then(() => {
        musicPrompt.textContent = "♪ MUSIC IS PLAYING ♪";
    }).catch((error) => {
        console.log("Music could not start:", error);
    });

});
