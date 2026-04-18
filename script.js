// Select elements
const body = document.body;
const btnDark = document.querySelector(".dark-btn");
const btnLight = document.querySelector(".light-btn");
const btnRandom = document.querySelector(".random-btn");
const btnLinkedIn = document.querySelector(".linkedin-btn");
const colorInfo = document.querySelector(".color-info span");

// Platform URL (Change this to your actual hosted URL for LinkedIn to "see" your site)
const PLATFORM_URL = "https://talalkhattak.github.io/color-studio";

// Helper to generate random colors
function getRandomHex() {
    const chars = '0123456789ABCDEF';
    let hex = '#';
    for (let i = 0; i < 6; i++) {
        hex += chars[Math.floor(Math.random() * 16)];
    }
    return hex;
}

// Function to apply color
function applyColor(hex) {
    body.style.backgroundColor = hex;
    colorInfo.textContent = hex.toUpperCase();
    
    // Auto-contrast text color based on brightness
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    body.style.color = brightness > 128 ? "#0f172a" : "#f8fafc";
}

// Dark Mode Toggle
btnDark.addEventListener("click", () => {
    body.classList.add("dark-mode");
    applyColor("#0F172A");
});

// Light Mode Toggle
btnLight.addEventListener("click", () => {
    body.classList.remove("dark-mode");
    applyColor("#F8FAFC");
});

// Random BG Color
btnRandom.addEventListener("click", () => {
    const randomColor = getRandomHex();
    applyColor(randomColor);
});

// LinkedIn Direct Share with Ready-made Post
btnLinkedIn.addEventListener("click", () => {
    const currentColor = colorInfo.textContent;
    const shareUrl = `${PLATFORM_URL}?color=${encodeURIComponent(currentColor)}`;
    
    // Condensed format to avoid truncation and ensure reliability
    const postText = `🚀 Developers, check out Color Studio! A premium tool for UI colors and gradients.\n\nCreated by Talal Khattak\nProfile: https://linkedin.com/in/talal-khattak-a1a55a37a\n\nTry it: ${shareUrl}`;

    const linkedinUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(postText)}`;
    
    window.open(linkedinUrl, '_blank');
});

// Toast Notification Helper
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "custom-toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add("show"), 10);
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

// Initial Setup & Load from URL
window.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const sharedColor = params.get("color");
    if (sharedColor && /^#[0-9A-F]{6}$/i.test(sharedColor)) {
        applyColor(sharedColor);
    }
    console.log("Color Studio Initialized");
});
