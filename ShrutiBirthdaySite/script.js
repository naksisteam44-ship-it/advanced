// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const welcome = document.getElementById('welcomeScreen');
    const startBtn = document.getElementById('startButton');
    const openBtn = document.getElementById('openBook');
    const letterBtn = document.getElementById('letterButton');
    const letterContent = document.getElementById('letterContent');
    const secretBtn = document.getElementById('secretButton');
    const secretContent = document.getElementById('secretContent');
    const cakeBtn = document.getElementById('cakeButton');
    const celebrateBtn = document.getElementById('celebrateButton');
    const confettiLayer = document.getElementById('confettiLayer');
    const wishMsg = document.getElementById('wishMessage');
    const musicBtn = document.getElementById('musicButton');
    const musicLabel = document.getElementById('musicLabel');
    const music = document.getElementById('birthdayMusic');

    // Show next section (simple flow control)
    function goToIntro() {
        welcome.classList.add('hidden');
        document.getElementById('intro').scrollIntoView({ behavior: 'smooth' });
    }
    startBtn.addEventListener('click', goToIntro);
    openBtn.addEventListener('click', () => document.getElementById('art').scrollIntoView({ behavior: 'smooth' }));

    // Toggle letter
    letterBtn.addEventListener('click', () => {
        letterContent.classList.toggle('hidden');
        letterBtn.textContent = letterContent.classList.contains('hidden') ? "Open your letter ♡" : "Close ♡";
    });

    // Toggle secret note
    secretBtn.addEventListener('click', () => {
        secretContent.classList.toggle('hidden');
    });

    // Cake click toggles flame and message
    let candleLit = false;
    cakeBtn.addEventListener('click', () => {
        if (!candleLit) {
            document.querySelector('.flame').style.animationPlayState = 'running';
            wishMsg.textContent = "Make a wish... 🎂";
            candleLit = true;
        }
    });

    // Confetti celebration
    celebrateBtn.addEventListener('click', () => {
        createConfetti();
    });

    // Confetti function
    function createConfetti() {
        const symbols = ['♡', '✿', '✦', '✧', '✨'];
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.fontSize = Math.random() * 1.5 + 1 + 'em';
            confettiLayer.appendChild(confetti);
            // Remove after animation
            confetti.addEventListener('animationend', () => confetti.remove());
        }
    }

    // Music control
    let musicOn = false;
    musicBtn.addEventListener('click', () => {
        if (!musicOn) {
            music.play();
            musicLabel.textContent = "Pause music";
            musicBtn.querySelector('.music-icon').textContent = '♫';
            musicOn = true;
        } else {
            music.pause();
            musicLabel.textContent = "Play soundtrack";
            musicBtn.querySelector('.music-icon').textContent = '♫';
            musicOn = false;
        }
    });

    // Network background (optional canvas animation)
    const canvas = document.getElementById('network-canvas');
    if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        const nodes = [];
        // Create random nodes
        for (let i = 0; i < 60; i++) {
            nodes.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height });
        }

        function drawNetwork() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#0ff';
            nodes.forEach(n => {
                // move nodes slowly
                n.x += (Math.random() - 0.5) * 0.5;
                n.y += (Math.random() - 0.5) * 0.5;
                // wrap around edges
                if (n.x < 0) n.x = canvas.width;
                if (n.x > canvas.width) n.x = 0;
                if (n.y < 0) n.y = canvas.height;
                if (n.y > canvas.height) n.y = 0;
                ctx.beginPath();
                ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
                ctx.fill();
            });
            // connect lines
            ctx.strokeStyle = 'rgba(0,255,255,0.1)';
            nodes.forEach((a, i) => {
                nodes.forEach((b, j) => {
                    if (i < j) {
                        const dx = a.x - b.x,
                            dy = a.y - b.y;
                        const dist = Math.hypot(dx, dy);
                        if (dist < 150) {
                            ctx.lineWidth = 1 - dist / 150;
                            ctx.beginPath();
                            ctx.moveTo(a.x, a.y);
                            ctx.lineTo(b.x, b.y);
                            ctx.stroke();
                        }
                    }
                });
            });
            requestAnimationFrame(drawNetwork);
        }
        drawNetwork();
        // Handle resize
        window.addEventListener('resize', () => {
            canvas.width = innerWidth;
            canvas.height = innerHeight;
        });
    }

    // Accessibility: stop animations if reduced-motion
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) {
        // If user prefers reduced motion, clear any existing confetti and stop animations
        document.querySelectorAll('.confetti-piece').forEach(e => e.remove());
    }
});