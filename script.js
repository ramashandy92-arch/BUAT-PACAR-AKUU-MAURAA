
const openBtn = document.getElementById("openBtn");
const welcome = document.getElementById("welcome");
const message = document.getElementById("message");

const hearts = document.getElementById("hearts");

const yesBtn = document.getElementById("yesBtn");
const thinkBtn = document.getElementById("thinkBtn");
const answer = document.getElementById("answer");


// =================================
// OPEN LETTER
// =================================

openBtn.addEventListener("click", () => {

    welcome.style.display = "none";
    message.style.display = "block";

    // Aktifkan animasi love
    createHearts();

    // Kembang api tambahan
    for (let i = 0; i < 5; i++) {
        setTimeout(createFirework, i * 400);
    }

    // Kembali ke atas halaman
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =================================
// FLOATING HEARTS
// =================================

let heartInterval = null;

function createHearts() {

    if (heartInterval) return;

    heartInterval = setInterval(() => {

        const heart = document.createElement("div");

        heart.className = "heart";

        // Bentuk love secara acak
        heart.textContent =
            Math.random() > 0.5 ? "♥" : "♡";

        // Posisi love
        heart.style.left =
            Math.random() * 95 + "vw";

        // Ukuran love
        heart.style.fontSize =
            (18 + Math.random() * 22) + "px";

        // Kecepatan love
        heart.style.animationDuration =
            (4 + Math.random() * 5) + "s";

        hearts.appendChild(heart);

        // Hapus love setelah selesai
        setTimeout(() => {
            heart.remove();
        }, 10000);

    }, 350);

}


// =================================
// FIREWORKS CANVAS
// =================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];


// =================================
// RESPONSIVE CANVAS
// =================================

function resizeCanvas() {

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width =
        window.innerWidth + "px";

    canvas.style.height =
        window.innerHeight + "px";

    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// =================================
// CREATE FIREWORKS
// =================================

function createFirework() {

    const x =
        Math.random() * window.innerWidth;

    const y =
        Math.random() * window.innerHeight * 0.6;

    const colors = [
        "#ff8fc7",
        "#e8a7ff",
        "#ffd6a5",
        "#ffffff",
        "#a8d8ff"
    ];

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 45; i++) {

        const angle =
            Math.random() * Math.PI * 2;

        const speed =
            Math.random() * 4 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 80,
            maxLife: 80,

            color: color

        });

    }

}


// =================================
// ANIMATE FIREWORKS
// =================================

function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.025;

        p.life--;

        ctx.globalAlpha =
            Math.max(0, p.life / p.maxLife);

        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            2,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (p.life <= 0) {
            particles.splice(i, 1);
        }

    }

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}


// =================================
// START FIREWORKS
// =================================

animateFireworks();

// Kembang api otomatis setiap 1,5 detik
setInterval(() => {

    createFirework();

}, 1500);


// =================================
// YES ANSWER
// =================================

yesBtn.addEventListener("click", () => {

    answer.innerHTML =
        "AAAAA, terima kasih sudah memilih aku. ❤️🥹 Semoga ini menjadi awal cerita indah kita. Aku ingin menjalani semuanya bersama kamu.";

    answer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Kembang api perayaan
    for (let i = 0; i < 8; i++) {

        setTimeout(createFirework, i * 250);

    }

    // Love tambahan
    for (let i = 0; i < 20; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.className = "heart";
            heart.textContent = "♥";

            heart.style.left =
                Math.random() * 95 + "vw";

            heart.style.fontSize =
                (25 + Math.random() * 15) + "px";

            heart.style.animationDuration = "5s";

            hearts.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 5500);

        }, i * 100);

    }

    // Pastikan animasi love berjalan
    createHearts();

});


// =================================
// THINK ANSWER
// =================================

thinkBtn.addEventListener("click", () => {

    answer.innerHTML =
        "Nggak apa-apa, sayang. Ambil waktu yang kamu butuhkan yaa. Aku ingin kamu menjawab dengan hati yang benar-benar yakin. ❤️";

});
