const startScreen = document.getElementById("startScreen");
const giftBtn = document.getElementById("giftBtn");

const valentineCard = document.getElementById("valentineCard");
const valMainText = document.getElementById("valMainText");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

let noHoverCount = 0;
let chaseMode = false;
let yesScale = 1;

// Typing effect
function typeText(element, text, speed = 50, callback) {
    element.innerText = "";
    let index = 0;
    const interval = setInterval(() => {
        element.innerText += text[index];
        index++;
        if (index >= text.length) {
            clearInterval(interval);
            if (callback) callback();
        }
    }, speed);
}

// OPEN THE GIFT
giftBtn.addEventListener("click", function() {
    startScreen.classList.add("hidden");
    valentineCard.classList.remove("hidden");
});

// MOVE the NO button
function moveNoButton() {
    if (chaseMode) return;

    const containerRect = valentineCard.querySelector(".buttons").getBoundingClientRect();
    const maxX = containerRect.width - noBtn.offsetWidth;
    const maxY = containerRect.height - noBtn.offsetHeight;

    noBtn.style.left = Math.random()*maxX + "px";
    noBtn.style.top = Math.random()*maxY + "px";

    noHoverCount++;
    if (noHoverCount >= 5) {
        chaseMode = true;
        document.body.addEventListener("mousemove", chaseCursor);
    }
}

function chaseCursor(e) {
    noBtn.style.left = e.clientX - noBtn.offsetWidth/2 + "px";
    noBtn.style.top = e.clientY - noBtn.offsetHeight/2 + "px";
}

// YES CLICK with countdown animation
yesBtn.addEventListener("click", function () {
    let countdown = 5;
    function doCountdown() {
        if (countdown >= 0) {
            message.innerText = countdown;
            countdown--;
            setTimeout(doCountdown, 800);
        } else {
            celebrate();
        }
    }
    doCountdown();
});

// Celebration sequence
function celebrate() {
    typeText(valMainText, "Yesss! LOVE! LOVE! LOVE!", 60);

    message.innerText = "You just made something magical! 💖";

    document.body.style.background = "url('https://i.ibb.co/6Rh32hjh/your-image.jpg') no-repeat center center fixed";
    document.body.style.backgroundSize = "cover";

    createConfetti(120);
    startHearts();
}

// NO button reactions
noBtn.addEventListener("mouseover", () => {
    typeText(message, "Try again! 🥺", 40);
    moveNoButton();
});
noBtn.addEventListener("touchstart", function (e) {
    e.preventDefault();
    typeText(message, "Try again! 🥺", 40);
    moveNoButton();
});

// CONFETTI creator
function createConfetti(amount) {
    for (let i=0; i<amount; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        document.body.appendChild(confetti);

        confetti.style.left = Math.random()*window.innerWidth + "px";
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.animationDuration = (Math.random()*2+2) + "s";

        setTimeout(() => confetti.remove(), 3000);
    }
}

function getRandomColor() {
    const colors = ["#ff4b7d","#ff1e63","#ffd700","#ff69b4","#ff9a9e"];
    return colors[Math.floor(Math.random()*colors.length)];
}

// FLOATING HEARTS
function startHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";
        heart.style.left = Math.random()*100 + "vw";
        heart.style.fontSize = Math.random()*20+15 + "px";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }, 300);
}
