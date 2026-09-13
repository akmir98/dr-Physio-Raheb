// premium-conditions.js
// Header scroll state, the mobile menu toggle, and the Conditions
// dropdown are already handled once by script.js (loaded right
// after this file on every condition page). Duplicating that
// logic here caused double click-handlers that toggled classes
// on then immediately back off — making the mobile menu and the
// dropdown appear completely unresponsive on condition pages.
// This file now only contains what's unique to condition pages:
// the fade-in reveal animation, the treatment video modal, and
// the FAQ accordion.

document.addEventListener('DOMContentLoaded', () => {

    // ---- Fade-in reveal on scroll ----
    const revealTargets = document.querySelectorAll('.hp-fade, .hp-step');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('hp-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
        revealTargets.forEach(el => observer.observe(el));
    } else {
        // No IntersectionObserver support — show everything immediately
        revealTargets.forEach(el => el.classList.add('hp-visible'));
    }

    // Failsafe: force everything visible after 1.2s no matter what,
    // so content can never get stuck at opacity:0 if the observer
    // never fires for some reason.
    setTimeout(() => {
        revealTargets.forEach(el => el.classList.add('hp-visible'));
    }, 1200);

    // ---- Treatment video modal ----
    const YOUTUBE_ID = "HDsCri1-oHE"; // general clinic overview video — same across all condition pages
    const modal = document.getElementById('hpVideoModal');
    const iframe = document.getElementById('hpVideoIframe');
    const trigger = document.getElementById('hpVideoTrigger');
    const watchBtn = document.getElementById('hpWatchBtn');
    const closeBtn = document.getElementById('hpModalClose');

    if (modal && iframe) {
        const openVideo = () => {
            iframe.src = `https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1`;
            modal.classList.add('hp-open');
        };
        const closeVideo = () => {
            modal.classList.remove('hp-open');
            iframe.src = "";
        };
        if (trigger) trigger.addEventListener('click', openVideo);
        if (watchBtn) watchBtn.addEventListener('click', openVideo);
        if (closeBtn) closeBtn.addEventListener('click', closeVideo);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeVideo(); });
    }
});

// ---- FAQ accordion ----
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.hp-faq-item').forEach(item => {
        const q = item.querySelector('.hp-faq-q');
        const a = item.querySelector('.hp-faq-a');
        if (!q || !a) return;
        q.addEventListener('click', () => {
            const isOpen = item.classList.contains('hp-faq-open');
            document.querySelectorAll('.hp-faq-item').forEach(i => {
                i.classList.remove('hp-faq-open');
                const ia = i.querySelector('.hp-faq-a');
                if (ia) ia.style.maxHeight = null;
            });
            if (!isOpen) {
                item.classList.add('hp-faq-open');
                a.style.maxHeight = a.scrollHeight + 'px';
            }
        });
    });
});