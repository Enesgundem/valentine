const btnOui = document.getElementById('btn-oui');
const btnNon = document.getElementById('btn-non');
const container = document.querySelector('.container');

// Logic for the "Non" button moving away
btnNon.addEventListener('mouseover', () => {
    // We use the container dimensions directly because we are now
    // positioning absolutely relative to the .container
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;

    // Get button dimensions
    const btnRect = btnNon.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;

    // Calculate max allowable positions
    const maxLeft = containerWidth - btnWidth;
    const maxTop = containerHeight - btnHeight;

    // Buffer to keep it inside the rounded corners
    const buffer = 20;

    const randomX = Math.max(buffer, Math.random() * (maxLeft - buffer));
    const randomY = Math.max(buffer, Math.random() * (maxTop - buffer));

    // Apply new position
    // CRITICAL: Use 'absolute' so it is relative to .container
    btnNon.style.position = 'absolute';
    btnNon.style.left = randomX + 'px';
    btnNon.style.top = randomY + 'px';

    // Ensure high z-index and no transform
    btnNon.style.zIndex = '1000';
    btnNon.style.transform = 'none';
});

// Logic for the "Oui" button
btnOui.addEventListener('click', () => {
    // Change the UI to the requested message
    container.innerHTML = `
        <div class="heart-container">
            <div class="heart" style="animation: beat 0.5s infinite;"></div>
        </div>
        <h1 class="title">Toi et moi on va pas dormir 😉</h1>
        <p class="date">Prépare-toi !</p>
    `;

    // Confetti / Hearts effect
    createFloatingHearts();
});

function createFloatingHearts() {
    // Generate hearts more frequently for a celebration effect
    const interval = setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.animation = 'floatUp 4s linear backwards';
        heart.style.opacity = '0.8';
        heart.style.zIndex = '1001'; // Above everything
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 200);

    // Stop generating after 10 seconds to save performance
    setTimeout(() => {
        clearInterval(interval);
    }, 10000);
}

// Add styles for the floating hearts dynamically if not already present
if (!document.getElementById('keyframes-floatUp')) {
    const styleDate = document.createElement('style');
    styleDate.id = 'keyframes-floatUp';
    styleDate.innerHTML = `
        @keyframes floatUp {
            to {
                transform: translateY(-120vh) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(styleDate);
}
