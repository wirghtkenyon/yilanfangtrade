/* ===============================================
   yilanfangtrade.com - Main JavaScript
   Core Functionality & Interactivity
   =============================================== */

(function () {
    'use strict';

    /* ============================================
       1. Navbar Scroll Behavior
       ============================================ */
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    function handleNavScroll() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    /* ============================================
       2. Mobile Menu Toggle
       ============================================ */
    const toggle = document.querySelector('.navbar-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (toggle && mobileMenu) {
        toggle.addEventListener('click', function () {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                toggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ============================================
       3. Smooth Scroll for Anchor Links
       ============================================ */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.length <= 1) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ============================================
       4. Active Nav Link Based on Scroll Position
       ============================================ */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-menu a[href*="#"], .mobile-menu a[href*="#"]');

    function updateActiveNavLink() {
        let currentSection = '';
        const scrollY = window.pageYOffset;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSection)) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink, { passive: true });

    /* ============================================
       5. Reveal on Scroll (Intersection Observer)
       ============================================ */
    const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback: show all elements
        revealElements.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    /* ============================================
       6. Number Counter Animation
       ============================================ */
    const counters = document.querySelectorAll('.counter[data-target]');

    function animateCounter(counter) {
        const target = parseFloat(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();
        const isDecimal = counter.getAttribute('data-decimal') === 'true';
        const suffix = counter.getAttribute('data-suffix') || '';
        const prefix = counter.getAttribute('data-prefix') || '';

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = start + (target - start) * eased;

            if (isDecimal) {
                counter.textContent = prefix + current.toFixed(1) + suffix;
            } else {
                counter.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (isDecimal) {
                    counter.textContent = prefix + target.toFixed(1) + suffix;
                } else {
                    counter.textContent = prefix + target.toLocaleString() + suffix;
                }
            }
        }

        requestAnimationFrame(update);
    }

    if ('IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    }

    /* ============================================
       7. FAQ Accordion
       ============================================ */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function () {
                const isActive = item.classList.contains('active');
                // Close all
                faqItems.forEach(function (other) {
                    other.classList.remove('active');
                });
                // Open current if not active
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    /* ============================================
       8. Filter Pills
       ============================================ */
    const filterPills = document.querySelectorAll('.filter-pill');
    const filterableItems = document.querySelectorAll('[data-category]');

    filterPills.forEach(function (pill) {
        pill.addEventListener('click', function () {
            const category = this.getAttribute('data-filter');

            // Update active pill
            filterPills.forEach(function (p) {
                p.classList.remove('active');
            });
            this.classList.add('active');

            // Filter items
            filterableItems.forEach(function (item) {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = '';
                    setTimeout(function () {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(function () {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ============================================
       9. Contact Form Handler
       ============================================ */
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            // Disable button and show loading
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span>';

            // Simulate sending (replace with actual fetch)
            setTimeout(function () {
                submitBtn.innerHTML = '<span>✓ Message Sent</span>';
                showNotification('Thank you! Your message has been sent successfully. We will respond within 24 hours.', 'success');
                contactForm.reset();

                setTimeout(function () {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }, 3000);
            }, 1500);
        });
    }

    /* ============================================
       10. Newsletter Form Handler
       ============================================ */
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const input = this.querySelector('input[type="email"]');
            if (input && input.value) {
                showNotification('Successfully subscribed to our newsletter!', 'success');
                input.value = '';
            }
        });
    });

    /* ============================================
       11. Notification System
       ============================================ */
    function showNotification(message, type) {
        type = type || 'info';
        const existing = document.querySelector('.notification-bar');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'notification-bar show';
        notification.setAttribute('role', 'alert');
        notification.style.background = type === 'success'
            ? 'rgba(16, 185, 129, 0.15)'
            : 'rgba(0, 212, 255, 0.15)';
        notification.style.borderColor = type === 'success'
            ? 'rgba(16, 185, 129, 0.4)'
            : 'rgba(0, 212, 255, 0.4)';
        notification.innerHTML = '<p style="margin: 0; color: white; font-size: 0.9rem;">' + message + '</p>';

        document.body.appendChild(notification);

        setTimeout(function () {
            notification.classList.remove('show');
            setTimeout(function () {
                notification.remove();
            }, 300);
        }, 4000);
    }

    /* ============================================
       12. Parallax Effect on Mouse Move
       ============================================ */
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length > 0 && window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', function (e) {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            parallaxElements.forEach(function (el) {
                const speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
                const moveX = x * speed * 20;
                const moveY = y * speed * 20;
                el.style.transform = 'translate3d(' + moveX + 'px, ' + moveY + 'px, 0)';
            });
        });
    }

    /* ============================================
       13. Back to Top Button
       ============================================ */
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 600) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ============================================
       14. Table of Contents Auto-Update
       ============================================ */
    const tocLinks = document.querySelectorAll('.legal-toc a');
    const tocTargets = document.querySelectorAll('.legal-content [id]');

    if (tocLinks.length > 0 && tocTargets.length > 0 && 'IntersectionObserver' in window) {
        const tocObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    tocLinks.forEach(function (link) {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            rootMargin: '-20% 0px -70% 0px'
        });

        tocTargets.forEach(function (target) {
            tocObserver.observe(target);
        });
    }

    /* ============================================
       15. Page Load Performance
       ============================================ */
    window.addEventListener('load', function () {
        document.body.classList.add('loaded');
        // Trigger initial scroll for animations
        setTimeout(function () {
            window.dispatchEvent(new Event('scroll'));
        }, 100);
    });

    /* ============================================
       16. Form Validation Helpers
       ============================================ */
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Add blur validation to email inputs
    document.querySelectorAll('input[type="email"]').forEach(function (input) {
        input.addEventListener('blur', function () {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = 'var(--color-accent-danger)';
            } else {
                this.style.borderColor = '';
            }
        });
    });

    /* ============================================
       17. Console Easter Egg
       ============================================ */
    if (window.console && console.log) {
        const styles = [
            'background: linear-gradient(135deg, #00d4ff, #7c3aed)',
            'color: white',
            'padding: 12px 24px',
            'font-size: 14px',
            'font-weight: bold',
            'border-radius: 4px'
        ].join(';');

        console.log('%c yilanfangtrade.com ', styles);
        console.log('%c🚀 Tech Innovation × User Experience | Bristol & Bath Science Park', 'color: #00d4ff; font-size: 12px;');
        console.log('%cInterested in joining our team? Drop us a line at contact@yilanfangtrade.com', 'color: #808080; font-size: 11px;');
    }

})();