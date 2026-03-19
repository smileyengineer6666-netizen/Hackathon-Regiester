// CODESTROM Script

const DEADLINE = new Date('2026-04-02T12:00:00').getTime();

// Countdown Timer
function updateCountdown() {
    const now = new Date().getTime();
    const distance = DEADLINE - now;

    if (distance < 0) {
        // Timer finished
        document.getElementById('countdown-wrapper')?.remove(); // Or hide
        // Update any specific UI for closed state
        disableRegistrationLinks();
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update elements if they exist (safe check)
    if (document.getElementById('days')) document.getElementById('days').innerText = String(days).padStart(2, '0');
    if (document.getElementById('hours')) document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    if (document.getElementById('minutes')) document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    if (document.getElementById('seconds')) document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
}

// Disable Registration Links
function disableRegistrationLinks() {
    const regButtons = document.querySelectorAll('a[href="register.html"]');
    regButtons.forEach(btn => {
        btn.href = "#";
        btn.classList.add('disabled');
        btn.innerHTML = 'Registration Closed';
        btn.style.opacity = '0.7';
        btn.style.cursor = 'not-allowed';

        // Remove glow if present
        btn.style.boxShadow = 'none';

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Registration for CODESTROM has closed.');
        });
    });
}

// FAQ Accordion
document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const answer = item.querySelector('.faq-answer');
        const isOpen = item.classList.contains('active');

        // Close all others
        document.querySelectorAll('.faq-item').forEach(other => {
            other.classList.remove('active');
            other.querySelector('.faq-answer').style.maxHeight = null;
        });

        // Toggle current
        if (!isOpen) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// Mobile Menu
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        // Add mobile styles if needed dynamically or rely on CSS media query toggles
        if (navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(2, 6, 23, 0.95)';
            navLinks.style.padding = '20px';
        }
    });
}

// Initial Call
setInterval(updateCountdown, 1000);
updateCountdown();
