/**
 * =====================================================
 *  SCROLL-TRIGGERED ANIMATION ENGINE
 *  Shared across all pages for consistent UX.
 * =====================================================
 */
(function () {
    'use strict';

    // ──────────────────────────────────────────────────
    //  INJECT CSS (so pages don't need a separate block)
    // ──────────────────────────────────────────────────
    const css = `
        /* ---- Scroll-Triggered Reveal ---- */
        .scroll-hidden {
            opacity: 0 !important;
            transform: translateY(40px) !important;
            transition: opacity 0.7s cubic-bezier(0.22,1,0.36,1),
                        transform 0.7s cubic-bezier(0.22,1,0.36,1);
            animation: none !important;
        }
        .scroll-hidden.from-left  { transform: translateX(-60px) !important; }
        .scroll-hidden.from-right { transform: translateX(60px)  !important; }
        .scroll-hidden.from-bottom{ transform: translateY(60px)  !important; }
        .scroll-hidden.scale-in   { transform: scale(0.85)       !important; }

        .scroll-visible {
            opacity: 1 !important;
            transform: translateY(0) translateX(0) scale(1) !important;
        }

        /* Staggered children delays */
        .stagger-children .scroll-visible:nth-child(1) { transition-delay: 0s; }
        .stagger-children .scroll-visible:nth-child(2) { transition-delay: 0.1s; }
        .stagger-children .scroll-visible:nth-child(3) { transition-delay: 0.15s; }
        .stagger-children .scroll-visible:nth-child(4) { transition-delay: 0.2s; }
        .stagger-children .scroll-visible:nth-child(5) { transition-delay: 0.25s; }
        .stagger-children .scroll-visible:nth-child(6) { transition-delay: 0.3s; }

        /* Roadmap card slide-in */
        .roadmap-grid .roadmap-card.scroll-hidden {
            transform: translateX(-50px) !important;
        }
        .roadmap-grid .roadmap-card.scroll-visible {
            transform: translateX(0) !important;
        }
        .roadmap-grid .roadmap-card:nth-child(1) { transition-delay: 0s; }
        .roadmap-grid .roadmap-card:nth-child(2) { transition-delay: 0.15s; }
        .roadmap-grid .roadmap-card:nth-child(3) { transition-delay: 0.3s; }
        .roadmap-grid .roadmap-card:nth-child(4) { transition-delay: 0.45s; }

        /* Tech pills pop */
        .tech-grid .tech-pill.scroll-hidden  { transform: scale(0.7) !important; }
        .tech-grid .tech-pill.scroll-visible { transform: scale(1)   !important; }

        /* Pricing card entrance */
        .pricing-card.scroll-hidden  { transform: scale(0.9) translateY(30px) !important; }
        .pricing-card.scroll-visible { transform: scale(1) translateY(0)      !important; }

        /* Stat card bounce */
        .stat-card.scroll-visible {
            animation: _statBounce 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
        }
        @keyframes _statBounce {
            0%   { transform: translateY(20px); opacity: 0; }
            60%  { transform: translateY(-8px); opacity: 1; }
            100% { transform: translateY(0);    opacity: 1; }
        }

        /* Hero parallax helper */
        .hero-background { transition: transform 0.1s linear; }

        /* Reading progress bar */
        #sa-progress-bar {
            position: fixed; top: 0; left: 0; height: 3px; z-index: 9999;
            background: linear-gradient(90deg, #FFC107, #ff6f00);
            width: 0%; transition: width 0.05s linear; pointer-events: none;
        }

        /* Index page specific visual-grid */
        .visual-grid .dashboard-mockup.scroll-hidden {
            transform: perspective(1000px) rotateY(-15deg) translateY(30px) !important;
        }
        .visual-grid .dashboard-mockup.scroll-visible {
            transform: perspective(1000px) rotateY(-5deg) translateY(0) !important;
        }
    `;

    const styleEl = document.createElement('style');
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    // ──────────────────────────────────────────────────
    //  1. SCROLL REVEAL — IntersectionObserver based
    // ──────────────────────────────────────────────────
    const revealSelectors = [
        '.badge',
        '.hero h1',
        '.hero .description',
        '.hero .cta-group',
        '.info-card',
        '.stats-bar',
        '.section-header',
        '.feature-card',
        '.da-left-panel',
        '.da-right-panel',
        '.da-service-card',
        '.roadmap-card',
        '.roadmap-cta',
        '.tech-stack-container',
        '.tech-pill',
        '.choose-card',
        '.hiring-companies-section',
        '.pricing-card',
        '.stat-card',
        '.final-cta .container',
        '.compliances-wrapper',
        '.cert-item',
        // Index page specific
        '.visual-grid',
        '.dashboard-mockup',
        '.mockup-overlay',
        '.about-highlight',
        '.testimonial-card',
        '.faq-item',
        // Course detail pages
        '.course-card',
        '.pricing-table',
        '.benefit-card'
    ];

    // Mark below-fold elements as hidden
    revealSelectors.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
            var rect = el.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.85) {
                el.classList.add('scroll-hidden');
            }
        });
    });

    // Apply directional classes
    document.querySelectorAll('.da-left-panel').forEach(function (el) { el.classList.add('from-left'); });
    document.querySelectorAll('.da-right-panel').forEach(function (el) { el.classList.add('from-right'); });
    document.querySelectorAll('.pricing-card').forEach(function (el) { el.classList.add('scale-in'); });
    document.querySelectorAll('.tech-pill').forEach(function (el) { el.classList.add('scale-in'); });

    // Mark stagger parents
    var staggerParents = '.features-grid, .choose-grid, .da-cards-stack, .cert-grid, .tech-grid, .course-grid';
    document.querySelectorAll(staggerParents).forEach(function (el) {
        el.classList.add('stagger-children');
    });

    // Create observer
    var scrollObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.remove('scroll-hidden');
                entry.target.classList.add('scroll-visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.scroll-hidden').forEach(function (el) {
        scrollObserver.observe(el);
    });

    // ──────────────────────────────────────────────────
    //  2. COUNTER-UP — animated stat numbers
    // ──────────────────────────────────────────────────
    function animateCounter(el, target, suffix, duration) {
        var isDecimal = target % 1 !== 0;
        var startTime = performance.now();
        function tick(now) {
            var progress = Math.min((now - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 4);
            var current = eased * target;
            if (isDecimal) {
                el.textContent = current.toFixed(1) + suffix;
            } else {
                el.textContent = Math.floor(current).toLocaleString() + suffix;
            }
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                var text = el.textContent.trim();
                var num = parseFloat(text.replace(/[^0-9.]/g, ''));
                var suffix = text.replace(/[0-9.,]/g, '');
                if (!isNaN(num)) {
                    animateCounter(el, num, suffix, 1800);
                }
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-card h2').forEach(function (c) {
        counterObserver.observe(c);
    });

    // ──────────────────────────────────────────────────
    //  3. HERO PARALLAX — subtle depth on scroll
    // ──────────────────────────────────────────────────
    var heroBg = document.querySelector('.hero-background');
    var ticking = false;

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(function () {
                var scrollY = window.pageYOffset;
                if (heroBg && scrollY < window.innerHeight) {
                    heroBg.style.transform = 'translateY(' + (scrollY * 0.25) + 'px)';
                }
                ticking = false;
            });
            ticking = true;
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    // ──────────────────────────────────────────────────
    //  4. READING PROGRESS BAR
    // ──────────────────────────────────────────────────
    var pBar = document.createElement('div');
    pBar.id = 'sa-progress-bar';
    document.body.appendChild(pBar);

    window.addEventListener('scroll', function () {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        if (docH > 0) {
            pBar.style.width = ((window.pageYOffset / docH) * 100) + '%';
        }
    }, { passive: true });

})();
