(function() {
    'use strict';
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const sectionIds = Array.from(sidebarLinks).map(l => l.getAttribute('href').substring(1));
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

    function getCurrentSectionId() {
        let currentId = sectionIds[0] || 'home';
        const vpTop = window.innerHeight / 3;
        for (let i = sections.length - 1; i >= 0; i--) {
            if (!sections[i]) continue;
            if (sections[i].getBoundingClientRect().top <= vpTop) { currentId = sectionIds[i]; break; }
        }
        return currentId;
    }

    function updateActiveLink() {
        const currentId = getCurrentSectionId();
        sidebarLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href').substring(1) === currentId);
        });
    }

    function scrollToSection(targetId) {
        const el = document.getElementById(targetId);
        if (el) {
            const offset = (document.getElementById('sidebarNav')?.offsetHeight || 60) + 20;
            window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
        }
    }

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            scrollToSection(this.getAttribute('href').substring(1));
        });
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        window.addEventListener('scroll', () => {
            const show = window.pageYOffset > 500;
            scrollTopBtn.style.opacity = show ? '1' : '0';
            scrollTopBtn.style.pointerEvents = show ? 'auto' : 'none';
        });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(() => { updateActiveLink(); ticking = false; }); ticking = true; }
    });

    function init() {
        updateActiveLink();
        if (scrollTopBtn && window.pageYOffset <= 500) {
            scrollTopBtn.style.opacity = '0'; scrollTopBtn.style.pointerEvents = 'none';
        }
        if (window.location.hash) {
            const hashId = window.location.hash.substring(1);
            if (sectionIds.includes(hashId)) setTimeout(() => scrollToSection(hashId), 150);
        }
    }
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();