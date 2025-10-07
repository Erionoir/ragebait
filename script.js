// Button click handler
const letterButton = document.getElementById('letterButton');
const initialView = document.getElementById('initialView');
const revealView = document.getElementById('revealView');
const floatingContainer = document.getElementById('floatingElements');

letterButton.addEventListener('click', () => {
    initialView.classList.remove('active');
    revealView.classList.add('active');
    
    // Add more floating elements on reveal
    createFloatingElements(10);
});

// Create floating hearts and unicorns
function createFloatingElements(count) {
    const emojis = ['❤️', '💕', '💖', '💗', '💝', '🦄', '🦄', '✨'];
    
    for (let i = 0; i < count; i++) {
        const element = document.createElement('div');
        element.className = 'floating-element';
        element.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Random position
        element.style.left = Math.random() * 100 + '%';
        element.style.top = Math.random() * 100 + '%';
        
        // Random animation delay and duration
        element.style.animationDelay = Math.random() * 2 + 's';
        element.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        floatingContainer.appendChild(element);
        
        // Remove element after animation completes to prevent too many elements
        setTimeout(() => {
            element.remove();
        }, 10000);
    }
}

// Create initial floating elements
createFloatingElements(15);

// Continuously add new floating elements
setInterval(() => {
    createFloatingElements(2);
}, 3000);

// Touch event optimization for mobile
letterButton.addEventListener('touchstart', (e) => {
    e.preventDefault();
    letterButton.click();
}, { passive: false });
