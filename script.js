// LOCAL GIF FILES
const openGifs = [
    "love-letter1.gif",
    "love-letter2.gif",
    "love-letter3.gif",
    "love-letter4.gif"
];

const yesGifs = [
    "Accepted.gif",
    "Accepted 1.gif"
];

const noGifs = [
    "when she says no.gif"
];

const popperGif = "popper on the page.gif";

// DOM Elements
const result = document.getElementById("result");
const gif = document.getElementById("gif");
const text = document.getElementById("text");
const noButton = document.getElementById("no");
const yesButton = document.getElementById("yes");
const container = document.querySelector('.container');
const mainContent = document.querySelector('.main-content');

// Variables
let letterOpened = false;
let noClicks = 0;
let heartInterval;

/* ENSURE NO BUTTON IS ALWAYS CLICKABLE */
function ensureNoButtonClickable() {
    // Force highest z-index
    noButton.style.zIndex = '9999';
    noButton.classList.add('no-button-safe');
    
    // Ensure it's fixed position
    noButton.style.position = 'fixed';
    
    // Make sure nothing is above it
    const allElements = document.querySelectorAll('*');
    allElements.forEach(el => {
        if (el !== noButton && el !== container) {
            const computedStyle = window.getComputedStyle(el);
            const zIndex = parseInt(computedStyle.zIndex);
            if (zIndex >= 9999) {
                el.style.zIndex = '9998';
            }
        }
    });
}

/* LETTER OPEN */
function openLetter() {
    if (letterOpened) return;
    
    result.style.display = "block";
    text.innerHTML = "Opening your love letter... 💌";
    
    // Randomly select between the open GIFs
    const randomOpenGif = openGifs[Math.floor(Math.random() * openGifs.length)];
    gif.src = randomOpenGif;
    
    // Ensure GIF stays behind buttons
    gif.style.zIndex = '1';
    result.style.zIndex = '5';
    
    letterOpened = true;
    createHearts(8, false, 8); // Slow hearts
}

/* YES CLICK */
yesButton.onclick = () => {
    result.style.display = "block";
    text.innerHTML = "Yayyyy! 💖 You said YES!";
    
    // Randomly select between yes GIFs
    const randomYesGif = yesGifs[Math.floor(Math.random() * yesGifs.length)];
    gif.src = randomYesGif;
    
    // Hide buttons after yes
    yesButton.style.display = "none";
    noButton.style.display = "none";
    
    // Add celebration message
    setTimeout(() => {
        text.innerHTML = "Yayyyy! 💖 You said YES!<br><br>You made me the happiest person! 💕";
    }, 2000);
    
    // Create lots of slow hearts
    clearInterval(heartInterval);
    createHearts(15, false, 10);
    heartInterval = setInterval(() => createHearts(3, false, 10), 2500);
    
    // Show popper
    setTimeout(() => {
        if (popperGif) {
            const popper = document.createElement('img');
            popper.src = popperGif;
            popper.className = 'popper';
            popper.style.bottom = '20px';
            popper.style.right = '20px';
            document.body.appendChild(popper);
            
            setTimeout(() => popper.remove(), 3000);
        }
    }, 1000);
};

/* NO CLICK - FIXED VERSION */
noButton.onclick = function() {
    // Ensure button stays on top
    ensureNoButtonClickable();
    
    result.style.display = "block";
    noClicks++;
    
    // Change message
    const messages = [
        "Aww, please don't say no 😭",
        "Are you sure? Please reconsider! 💔",
        "I'll keep asking until you say yes! ❤️",
        "Please... be my Valentine? 🥺",
        "My heart is breaking... 💔",
        "Just one chance? 🥺",
        "You mean everything to me 💕",
        "Please say yes... I'll make you happy! 🌟"
    ];
    
    const messageIndex = Math.min(noClicks - 1, messages.length - 1);
    text.innerHTML = messages[messageIndex];
    
    // Use sad GIF
    gif.src = noGifs[0];
    
    // Move button to safe position (NOT behind GIF)
    moveButtonToSafePosition();
    
    // Make button gradually smaller
    const currentSize = parseFloat(window.getComputedStyle(this).fontSize);
    this.style.fontSize = Math.max(currentSize * 0.9, 16) + "px";
    
    // Make "Yes" button bigger and glow
    const yesSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = (yesSize * 1.1) + "px";
    yesButton.classList.add('yes-glow');
    
    // Create sad hearts
    createHearts(5, true, 8);
    
    // Add shake animation
    this.style.animation = 'shake 0.8s ease-in-out';
    setTimeout(() => {
        this.style.animation = '';
    }, 800);
};

/* MOVE BUTTON TO SAFE POSITION (AWAY FROM CENTER/GIF) */
function moveButtonToSafePosition() {
    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get center container position
    const containerRect = container.getBoundingClientRect();
    
    // Define safe corner positions (away from center)
    const safePositions = [
        // Top-left corner
        { x: 20, y: 20 },
        // Top-right corner
        { x: viewportWidth - buttonWidth - 20, y: 20 },
        // Bottom-left corner
        { x: 20, y: viewportHeight - buttonHeight - 20 },
        // Bottom-right corner
        { x: viewportWidth - buttonWidth - 20, y: viewportHeight - buttonHeight - 20 },
        // Left side middle
        { x: 20, y: viewportHeight / 2 - buttonHeight / 2 },
        // Right side middle
        { x: viewportWidth - buttonWidth - 20, y: viewportHeight / 2 - buttonHeight / 2 }
    ];
    
    // Find position farthest from container
    let bestPosition = safePositions[0];
    let maxDistance = 0;
    
    for (let position of safePositions) {
        // Calculate distance from container center
        const distance = Math.sqrt(
            Math.pow(position.x - containerRect.left, 2) + 
            Math.pow(position.y - containerRect.top, 2)
        );
        
        if (distance > maxDistance) {
            maxDistance = distance;
            bestPosition = position;
        }
    }
    
    // Apply position
    noButton.style.left = bestPosition.x + "px";
    noButton.style.top = bestPosition.y + "px";
    noButton.style.transition = "left 0.5s, top 0.5s";
    
    // Ensure it's on top
    noButton.style.zIndex = '9999';
}

/* CREATE SLOW FLOATING HEARTS */
function createHearts(count = 5, sad = false, duration = 8) {
    const hearts = ['❤️', '💖', '💕', '💗', '💓', '💞', '💝'];
    const sadHearts = ['💔', '😢', '😭', '🥺'];
    
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        
        heart.innerHTML = sad ? 
            sadHearts[Math.floor(Math.random() * sadHearts.length)] : 
            hearts[Math.floor(Math.random() * hearts.length)];
        
        // Random size and position
        const size = Math.random() * 15 + 15; // Smaller hearts
        heart.style.fontSize = size + 'px';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        
        // Color
        if (!sad) {
            const colors = ['#ff3366', '#ff6699', '#ff99cc'];
            heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        } else {
            heart.style.color = '#888888';
        }
        
        // Add to hearts container
        document.querySelector('.hearts-container').appendChild(heart);
        
        // SLOW animation (8-10 seconds)
        const animDuration = duration + Math.random() * 2;
        const endY = -150 - Math.random() * 100;
        const driftX = (Math.random() - 0.5) * 40;
        
        const anim = heart.animate([
            { 
                transform: 'translate(0, 0) rotate(0deg)', 
                opacity: 0 
            },
            { 
                transform: 'translate(0, 0) rotate(0deg)', 
                opacity: 0.7 
            },
            { 
                transform: `translate(${driftX}px, ${endY}px) rotate(${180 + Math.random() * 180}deg)`, 
                opacity: 0 
            }
        ], {
            duration: animDuration * 1000,
            easing: 'cubic-bezier(0.2, 0.8, 0.4, 1)'
        });
        
        // Remove after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, animDuration * 1000);
    }
}

/* INITIALIZE PAGE */
window.onload = function() {
    // Set initial No button properties
    ensureNoButtonClickable();
    
    // Create initial slow hearts
    createHearts(4, false, 10);
    heartInterval = setInterval(() => createHearts(2, false, 10), 3500);
    
    // Add hover effect to letter
    const letter = document.querySelector('.letter');
    
    letter.addEventListener('mouseenter', () => {
        letter.style.transform = 'scale(1.3)';
    });
    
    letter.addEventListener('mouseleave', () => {
        letter.style.transform = '';
    });
    
    // Prevent GIF from blocking clicks
    gif.style.pointerEvents = 'none';
    result.style.pointerEvents = 'none';
    
    console.log("💕 Valentine's page loaded - No button is always clickable!");
};

// Re-ensure button clickability on window resize
window.addEventListener('resize', () => {
    ensureNoButtonClickable();
    moveButtonToSafePosition();
});

// Also check periodically
setInterval(ensureNoButtonClickable, 1000);