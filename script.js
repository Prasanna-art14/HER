// First surprise button
function showMessage() {
    document.getElementById("message")
        .scrollIntoView({
            behavior: "smooth"
        });
}

// Final surprise
function finalSurprise() {

    const message =
        document.getElementById("finalMessage");

    message.innerText =
        "Maniii, You make my world beautiful 🌷❤️";

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Background music
const music =
    document.getElementById("bgMusic");

const musicBtn =
    document.getElementById("musicBtn");

musicBtn.addEventListener("click", function() {

    if (music.paused) {

        music.play()
            .then(function() {
                musicBtn.innerText = "♫ Pause Music";
            })
            .catch(function() {
                alert("Please check your music file!");
            });

    } else {

        music.pause();
        musicBtn.innerText = "♫ Play Music";

    }
});

// Floating hearts
const hearts =
    document.getElementById("hearts");

setInterval(function() {

    const heart =
        document.createElement("span");

    heart.className = "heart";
    heart.innerText = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    hearts.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 6000);

}, 700);