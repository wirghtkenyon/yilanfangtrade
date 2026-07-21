/* ===============================================
   yilanfangtrade.com - Animations JavaScript
   Custom Animation Effects & Particle Systems
   =============================================== */

(function () {
    'use strict';

    /* ============================================
       1. Custom Cursor
       ============================================ */
    function initCustomCursor() {
        if (window.matchMedia('(hover: none)').matches) return;

        const cursorDot = document.createElement('div');
        const cursorRing = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        cursorRing.className = 'cursor-ring';
        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorRing);

        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        function animateRing() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
            requestAnimationFrame(animateRing);
        }
        animateRing();

        // Hover states
        const interactiveElements = document.querySelectorAll('a, button, .feature-card, .app-card, .news-card, .value-card, .advantage-card');
        interactiveElements.forEach(function (el) {
            el.addEventListener('mouseenter', function () {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(2)';
                cursorRing.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorRing.style.borderColor = 'var(--color-accent-primary)';
                cursorRing.style.opacity = '1';
            });
            el.addEventListener('mouseleave', function () {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorRing.style.opacity = '0.6';
            });
        });
    }

    /* ============================================
       2. Particle Background
       ============================================ */
    function initParticles(containerId, options) {
        options = options || {};
        const container = document.getElementById(containerId);
        if (!container) return;

        const particleCount = options.count || 30;
        const colors = options.colors || ['#00d4ff', '#7c3aed', '#ec4899'];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = [
                'position: absolute',
                'width: ' + (Math.random() * 4 + 1) + 'px',
                'height: ' + (Math.random() * 4 + 1) + 'px',
                'background: ' + colors[Math.floor(Math.random() * colors.length)],
                'border-radius: 50%',
                'left: ' + Math.random() * 100 + '%',
                'top: ' + Math.random() * 100 + '%',
                'opacity: ' + (Math.random() * 0.5 + 0.2),
                'pointer-events: none',
                'box-shadow: 0 0 ' + (Math.random() * 20 + 10) + 'px currentColor',
                'animation: particle-float ' + (Math.random() * 20 + 10) + 's linear infinite',
                'animation-delay: -' + Math.random() * 20 + 's'
            ].join(';');
            container.appendChild(particle);
        }

        // Add CSS animation if not present
        if (!document.getElementById('particle-animations')) {
            const style = document.createElement('style');
            style.id = 'particle-animations';
            style.textContent = `
                @keyframes particle-float {
                    0% { transform: translate(0, 0) scale(1); opacity: 0.2; }
                    25% { transform: translate(100px, -100px) scale(1.2); opacity: 0.8; }
                    50% { transform: translate(-50px, -200px) scale(0.8); opacity: 0.4; }
                    75% { transform: translate(-150px, -100px) scale(1.1); opacity: 0.6; }
                    100% { transform: translate(0, 0) scale(1); opacity: 0.2; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /* ============================================
       3. Tilt Effect on Cards
       ============================================ */
    function initTiltEffect() {
        if (window.matchMedia('(hover: none)').matches) return;

        const tiltElements = document.querySelectorAll('[data-tilt]');
        tiltElements.forEach(function (el) {
            el.addEventListener('mousemove', function (e) {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                el.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateZ(10px)';
            });

            el.addEventListener('mouseleave', function () {
                el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
                el.style.transition = 'transform 0.5s ease';
            });

            el.addEventListener('mouseenter', function () {
                el.style.transition = 'transform 0.1s ease';
            });
        });
    }

    /* ============================================
       4. Magnetic Effect on Buttons
       ============================================ */
    function initMagneticEffect() {
        if (window.matchMedia('(hover: none)').matches) return;

        const magneticElements = document.querySelectorAll('[data-magnetic]');
        magneticElements.forEach(function (el) {
            el.addEventListener('mousemove', function (e) {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                const strength = parseFloat(el.getAttribute('data-magnetic')) || 0.3;

                el.style.transform = 'translate(' + (x * strength) + 'px, ' + (y * strength) + 'px)';
            });

            el.addEventListener('mouseleave', function () {
                el.style.transform = 'translate(0, 0)';
                el.style.transition = 'transform 0.5s ease';
            });

            el.addEventListener('mouseenter', function () {
                el.style.transition = 'transform 0.1s ease';
            });
        });
    }

    /* ============================================
       5. Text Scramble Effect
       ============================================ */
    function initTextScramble() {
        const scrambleElements = document.querySelectorAll('[data-scramble]');
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

        scrambleElements.forEach(function (el) {
            const originalText = el.textContent;
            let frame = 0;
            const queue = [];
            let frameRequest;

            for (let i = 0; i < originalText.length; i++) {
                queue.push({
                    from: '',
                    to: originalText[i],
                    start: Math.floor(Math.random() * 40),
                    end: Math.floor(Math.random() * 40) + 40
                });
            }

            function update() {
                let output = '';
                let complete = 0;

                for (let i = 0; i < queue.length; i++) {
                    const { from, to, start, end } = queue[i];
                    if (frame >= end) {
                        complete++;
                        output += to;
                    } else if (frame >= start) {
                        output += chars[Math.floor(Math.random() * chars.length)];
                    } else {
                        output += from;
                    }
                }

                el.textContent = output;

                if (complete < queue.length) {
                    frame++;
                    frameRequest = requestAnimationFrame(update);
                }
            }

            el.addEventListener('mouseenter', function () {
                frame = 0;
                cancelAnimationFrame(frameRequest);
                update();
            });
        });
    }

    /* ============================================
       6. Scroll Progress Indicator
       ============================================ */
    function initScrollProgress() {
        const progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) {
            const bar = document.createElement('div');
            bar.className = 'scroll-progress';
            bar.style.cssText = [
                'position: fixed',
                'top: 0',
                'left: 0',
                'height: 3px',
                'background: linear-gradient(90deg, #00d4ff, #7c3aed)',
                'z-index: 9999',
                'width: 0%',
                'transition: width 0.1s ease',
                'pointer-events: none'
            ].join(';');
            document.body.appendChild(bar);

            window.addEventListener('scroll', function () {
                const scrollTop = window.pageYOffset;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = (scrollTop / docHeight) * 100;
                bar.style.width = progress + '%';
            }, { passive: true });
        }
    }

    /* ============================================
       7. Marquee Duplicate for Seamless Loop
       ============================================ */
    function initMarquee() {
        const marquees = document.querySelectorAll('.marquee-track');
        marquees.forEach(function (track) {
            const items = track.innerHTML;
            track.innerHTML = items + items;
        });
    }

    /* ============================================
       8. Glitch Text Effect
       ============================================ */
    function initGlitchEffect() {
        const glitchElements = document.querySelectorAll('[data-glitch]');
        glitchElements.forEach(function (el) {
            const text = el.getAttribute('data-text') || el.textContent;
            el.setAttribute('data-text', text);
            el.classList.add('glitch');
        });

        // Inject glitch CSS if not present
        if (!document.getElementById('glitch-css')) {
            const style = document.createElement('style');
            style.id = 'glitch-css';
            style.textContent = `
                .glitch {
                    position: relative;
                    display: inline-block;
                }
                .glitch::before,
                .glitch::after {
                    content: attr(data-text);
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                }
                .glitch::before {
                    color: #00d4ff;
                    animation: glitch-anim-1 3s infinite linear alternate-reverse;
                    clip-path: polygon(0 0, 100% 0, 100% 35%, 0 35%);
                }
                .glitch::after {
                    color: #ec4899;
                    animation: glitch-anim-2 3s infinite linear alternate-reverse;
                    clip-path: polygon(0 65%, 100% 65%, 100% 100%, 0 100%);
                }
                @keyframes glitch-anim-1 {
                    0%, 100% { transform: translate(0); }
                    20% { transform: translate(-2px, 2px); }
                    40% { transform: translate(-2px, -2px); }
                    60% { transform: translate(2px, 2px); }
                    80% { transform: translate(2px, -2px); }
                }
                @keyframes glitch-anim-2 {
                    0%, 100% { transform: translate(0); }
                    20% { transform: translate(2px, -2px); }
                    40% { transform: translate(2px, 2px); }
                    60% { transform: translate(-2px, -2px); }
                    80% { transform: translate(-2px, 2px); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /* ============================================
       9. Stagger Animation on Hover
       ============================================ */
    function initStaggerHover() {
        const staggerContainers = document.querySelectorAll('[data-stagger-hover]');
        staggerContainers.forEach(function (container) {
            const items = container.children;
            Array.from(items).forEach(function (item, index) {
                item.style.transitionDelay = (index * 0.05) + 's';
            });
        });
    }

    /* ============================================
       10. Typewriter Effect
       ============================================ */
    function initTypewriter() {
        const elements = document.querySelectorAll('[data-typewriter]');
        elements.forEach(function (el) {
            const text = el.textContent;
            el.textContent = '';
            el.style.borderRight = '2px solid var(--color-accent-primary)';

            let i = 0;
            function type() {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, 50);
                } else {
                    setTimeout(function () {
                        el.style.borderRight = 'none';
                    }, 1000);
                }
            }
            type();
        });
    }

    /* ============================================
       11. Lazy Loading Enhancement
       ============================================ */
    function initLazyLoad() {
        if ('IntersectionObserver' in window) {
            const lazyElements = document.querySelectorAll('[data-lazy]');
            const lazyObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const src = el.getAttribute('data-lazy');
                        if (src) {
                            if (el.tagName === 'IMG') {
                                el.src = src;
                            } else {
                                el.style.backgroundImage = 'url(' + src + ')';
                            }
                            el.removeAttribute('data-lazy');
                        }
                        lazyObserver.unobserve(el);
                    }
                });
            }, { rootMargin: '100px' });

            lazyElements.forEach(function (el) {
                lazyObserver.observe(el);
            });
        }
    }

    /* ============================================
       12. Animated SVG Paths (Drawing)
       ============================================ */
    function initSvgPathAnimation() {
        if ('IntersectionObserver' in window) {
            const paths = document.querySelectorAll('.svg-animate path');
            const pathObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const path = entry.target;
                        const length = path.getTotalLength();
                        path.style.strokeDasharray = length;
                        path.style.strokeDashoffset = length;
                        path.style.transition = 'stroke-dashoffset 2s ease-in-out';
                        setTimeout(function () {
                            path.style.strokeDashoffset = '0';
                        }, 100);
                        pathObserver.unobserve(path);
                    }
                });
            }, { threshold: 0.5 });

            paths.forEach(function (path) {
                pathObserver.observe(path);
            });
        }
    }

    /* ============================================
       13. Magnetic Mouse Trail
       ============================================ */
    function initMouseTrail() {
        if (window.matchMedia('(hover: none)').matches) return;

        const trail = [];
        const trailLength = 8;

        for (let i = 0; i < trailLength; i++) {
            const dot = document.createElement('div');
            dot.style.cssText = [
                'position: fixed',
                'width: 4px',
                'height: 4px',
                'background: var(--color-accent-primary)',
                'border-radius: 50%',
                'pointer-events: none',
                'z-index: 9998',
                'opacity: 0',
                'transition: opacity 0.3s ease',
                'transform: translate(-50%, -50%)'
            ].join(';');
            document.body.appendChild(dot);
            trail.push({ el: dot, x: 0, y: 0 });
        }

        let mouseX = 0, mouseY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateTrail() {
            trail[0].x += (mouseX - trail[0].x) * 0.3;
            trail[0].y += (mouseY - trail[0].y) * 0.3;

            for (let i = 1; i < trail.length; i++) {
                trail[i].x += (trail[i - 1].x - trail[i].x) * 0.3;
                trail[i].y += (trail[i - 1].y - trail[i].y) * 0.3;
            }

            trail.forEach(function (dot, i) {
                const scale = (trail.length - i) / trail.length;
                dot.el.style.left = dot.x + 'px';
                dot.el.style.top = dot.y + 'px';
                dot.el.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
                dot.el.style.opacity = scale * 0.5;
            });

            requestAnimationFrame(animateTrail);
        }
        animateTrail();
    }

    /* ============================================
       14. Hero Title Animation
       ============================================ */
    function initHeroAnimation() {
        const titleLines = document.querySelectorAll('.hero-title-line');
        titleLines.forEach(function (line, index) {
            line.style.opacity = '0';
            line.style.transform = 'translateY(100%)';
            line.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            line.style.transitionDelay = (index * 0.15) + 's';

            setTimeout(function () {
                line.style.opacity = '1';
                line.style.transform = 'translateY(0)';
            }, 100 + index * 150);
        });
    }

    /* ============================================
       15. Initialize Everything
       ============================================ */
    function init() {
        initCustomCursor();
        initTiltEffect();
        initMagneticEffect();
        initTextScramble();
        initScrollProgress();
        initMarquee();
        initGlitchEffect();
        initStaggerHover();
        initLazyLoad();
        initSvgPathAnimation();
        initHeroAnimation();

        // Optional features - check for performance
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            // initMouseTrail(); // Uncomment for trail effect (intensive)
            // initTypewriter(); // Uncomment for typewriter (needs data-typewriter attribute)
        }

        // Init particles if container exists
        if (document.getElementById('particles')) {
            initParticles('particles', { count: 25 });
        }
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();