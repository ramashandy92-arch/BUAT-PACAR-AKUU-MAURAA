
const startButton = document.getElementById("startButton");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

const flowerContainer = document.getElementById("flowers");
const starsContainer = document.getElementById("stars");
const heartsContainer = document.getElementById("hearts");

// TOMBOL PEMBUKA
startButton.addEventListener("click", () => {
    intro.classList.add("hide");

    mainContent.classList.add("show");

    createFlowers();
    createStars();
    createHearts();
});

// MEMBUAT BUNGA
function createFlowers() {
    flowerContainer.innerHTML = "";

    const colors = [
        "#ff75a9",
        "#ffb3d1",
        "#c99bff",
        "#fff0a6",
        "#ff8c8c",
        "#f5a4ff"
    ];

    for (let i = 0; i < 13; i++) {
        const flower = document.createElement("div");
        flower.className = "flower";

        const color = colors[i % colors.length];

        flower.innerHTML = `
            <div class="stem"></div>

            <div class="leaf left"></div>
            <div class="leaf right"></div>

            <div class="bloom"
                 style="--flower-color:${color};
                 animation-delay:${i * 0.15}s">

                ${Array.from({length: 6}, (_, n) =>
                    `<div class="petal"
                     style="transform:rotate(${n * 60}deg)">
                    </div>`
                ).join("")}

                <div class="center"></div>
            </div>
        `;

        flowerContainer.appendChild(flower);
    }
}

// MEMBUAT BINTANG
function createStars() {
    starsContainer.innerHTML = "";

    for (let i = 0; i < 65; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 65 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";

        starsContainer.appendChild(star);
    }
}

// MEMBUAT HATI MELAYANG
function createHearts() {
    setInterval(() => {
        const heart = document.createElement("span");

        heart.className = "heart";
        heart.textContent = Math.random() > 0.5 ? "❤️" : "💕";

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);

    }, 700);
}
