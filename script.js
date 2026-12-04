// Switch between website pages
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Background music
const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", function () {
    if (music.paused) {
        music.play()
            .then(() => {
                musicBtn.textContent = "⏸ Pause Music";
            })
            .catch(() => {
                alert("Please check that romantic.mp3 is inside assets/music.");
            });
    } else {
        music.pause();
        musicBtn.textContent = "🎵 Play Music";
    }
});

// Floating hearts animation
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 5) + "s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 500);

// Photo click effect
document.querySelectorAll(".gallery img").forEach(photo => {
    photo.addEventListener("click", function () {
        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.inset = "0";
        overlay.style.background = "rgba(0,0,0,0.9)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = "1000";
        overlay.style.cursor = "pointer";

        const image = document.createElement("img");
        image.src = this.src;
        image.style.maxWidth = "90%";
        image.style.maxHeight = "85%";
        image.style.objectFit = "contain";
        image.style.borderRadius = "15px";

        overlay.appendChild(image);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {
            overlay.remove();
        });
    });
});
// PASSWORD PROTECTION
const correctPassword = "mounikaisintelligent";

function unlockWebsite() {
    const enteredPassword =
        document.getElementById("secretPassword").value;

    if (enteredPassword === correctPassword) {
        document.getElementById("passwordScreen").style.display = "none";
    } else {
        document.getElementById("passwordError").textContent =
            "Incorrect password! Try again ❤️";
    }
}
