/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Loading Screen
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 600);
    });

    // Fallback in case load fires early
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);

    // 2. Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 850,
            easing: 'ease-out-cubic',
            once: true,
            offset: 60
        });
    }

    // 3. Dark / Light Mode with localStorage Memory
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    const savedTheme = localStorage.getItem('mahadi-portfolio-theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', nextTheme);
        localStorage.setItem('mahadi-portfolio-theme', nextTheme);
        updateThemeIcon(nextTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }

    // 4. Particles.js Background
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 55, density: { enable: true, value_area: 900 } },
                color: { value: ['#7C3AED', '#06B6D4', '#F472B6'] },
                shape: { type: 'circle' },
                opacity: { value: 0.45, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 145,
                    color: '#7C3AED',
                    opacity: 0.22,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1.4,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'grab' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                },
                modes: {
                    grab: { distance: 150, line_linked: { opacity: 0.55 } },
                    push: { particles_nb: 3 }
                }
            },
            retina_detect: true
        });
    }

    // 5. Typing Text Effect
    const typedElement = document.getElementById('typed-text');
    const roles = [
        'Science Student',
        'Future Doctor',
        'Badminton Enthusiast',
        'Problem Solver'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        if (isDeleting) {
            typedElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 45 : 90;

        if (!isDeleting && charIndex === currentRole.length) {
            speed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }
    typeEffect();

    // 6. Generate 3D Animated DNA Helix in Future Doctor Section
    const dnaContainer = document.getElementById('dna-helix');
    if (dnaContainer) {
        const rows = 9;
        for (let i = 0; i < rows; i++) {
            const row = document.createElement('div');
            row.className = 'dna-row';
            const delay = (i * 0.22).toFixed(2);

            row.innerHTML = `
                <span class="dna-dot left" style="animation-delay: -${delay}s;"></span>
                <span class="dna-bar" style="animation-delay: -${delay}s;"></span>
                <span class="dna-dot right" style="animation-delay: -${delay}s;"></span>
            `;
            dnaContainer.appendChild(row);
        }
    }

    // 7. Mouse-Following Glow Effect
    const cursorGlow = document.getElementById('cursor-glow');
    window.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    // 8. 3D Card Tilt Effect
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // 9. Animated Achievement Counters on Scroll
    const counters = document.querySelectorAll('.stat-number[data-target]');
    let countersStarted = false;

    const startCounters = () => {
        counters.forEach((counter) => {
            const target = +counter.getAttribute('data-target');
            const suffix = counter.getAttribute('data-suffix') || '';
            const duration = 1600;
            const stepTime = Math.max(Math.floor(duration / (target * 20)), 30);
            let current = 0;

            const timer = setInterval(() => {
                current += 1;
                if (current >= target) {
                    counter.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    counter.textContent = current + suffix;
                }
            }, stepTime);
        });
    };

    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersStarted) {
                countersStarted = true;
                startCounters();
            }
        }, { threshold: 0.35 });

        observer.observe(statsSection);
    }

    // 10. Navbar Scroll, Mobile Menu & Back-to-Top Button
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 450) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navItems.forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });
});
