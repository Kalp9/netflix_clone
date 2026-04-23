document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const heroBg = document.getElementById('hero-bg');

    // 1. Set Hero Background
    // Path to the generated image (using relative path logic or hardcoded from previous step)
    const bgImageUrl = 'netflix_hero_bg_1776927368378.png'; // This matches the ID generated
    if (heroBg) {
        heroBg.style.backgroundImage = `url('${bgImageUrl}')`;
    }

    // 2. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            nav.style.padding = '1rem var(--container-padding)';
        } else {
            nav.style.backgroundColor = 'transparent';
            nav.style.padding = '1.5rem var(--container-padding)';
            nav.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.7) 10%, transparent)';
        }
    });

    // 3. Simple Button Click Feedback
    const ctaBtn = document.querySelector('.btn-primary');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            ctaBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                ctaBtn.style.transform = 'scale(1)';
            }, 100);
            console.log('Redirecting to sign up...');
        });
    }
});
