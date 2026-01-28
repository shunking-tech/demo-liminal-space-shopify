document.addEventListener('DOMContentLoaded', () => {
    // Reveal text animation for Hero
    const reveals = document.querySelectorAll('.reveal-text');
    setTimeout(() => {
        reveals.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }, 300);

    // Scroll Fade In Effect
    const fadeEls = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    fadeEls.forEach(el => {
        observer.observe(el);
    });

    // Smooth scroll for nav links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                window.scrollTo({
                    top: targetEl.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Subtle parallax for Hero img
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroImg = document.querySelector('.hero-img');
        if (heroImg) {
            heroImg.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
        
        // Header shrink effect
        const header = document.querySelector('header');
        if (scrolled > 100) {
            header.style.padding = '15px 60px';
        } else {
            header.style.padding = '30px 60px';
        }
    });
});
