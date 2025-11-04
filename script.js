document.addEventListener('DOMContentLoaded', () => {

    // --- Custom Cursor Logic ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });
    });

    const interactiveElements = document.querySelectorAll('a, button, .theme-switcher, .skill-card, .hamburger, input, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseover', () => {
            cursorOutline.classList.add('cursor-hover');
        });
        el.addEventListener('mouseout', () => {
            cursorOutline.classList.remove('cursor-hover');
        });
    });

    // --- UPDATED: Theme Toggler Logic for both buttons ---
    const themeTogglers = document.querySelectorAll('.theme-switcher');
    const body = document.body;

    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-theme');
    }

    themeTogglers.forEach(toggler => {
        toggler.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            if (body.classList.contains('light-theme')) {
                localStorage.setItem('theme', 'light');
            } else {
                localStorage.removeItem('theme');
            }
        });
    });
    
    // --- Text Animation Logic ---
    const textElements = document.querySelectorAll('.name-text, .role-text');
    textElements.forEach(el => {
        const text = el.textContent;
        el.innerHTML = '';
        for (let char of text) {
            const charSpan = document.createElement('span');
            charSpan.textContent = char === ' ' ? '\u00A0' : char;
            el.appendChild(charSpan);
        }
    });

    // --- Scroll Animation Logic for sections ---
    const sections = document.querySelectorAll('section');
    const options = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    sections.forEach(section => {
        observer.observe(section);
    });
    
    // --- Smooth Scrolling for Nav Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // --- Back to Top Button Visibility ---
    const backToTopButton = document.querySelector('.back-to-top');
    const homeSection = document.getElementById('home');

    window.addEventListener('scroll', () => {
        if (window.scrollY > homeSection.offsetHeight) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });

    // --- Hamburger Menu Logic ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        links.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                // The mobile theme switcher will now animate in as the last item
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        hamburger.classList.toggle('toggle');
    });

    // --- NEW: Close Nav on Link Click ---
    links.forEach(link => {
        link.addEventListener('click', () => {
            // Check if the mobile nav is active
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('toggle');
                
                // Reset link animations
                links.forEach(link => {
                    link.style.animation = '';
                });
            }
        });
    });

});