/* -------------------------------------------------------------
   JAVASCRIPT LOGIC FOR DARSHAN GOWDA'S PORTFOLIO
   Theme: AI & Data Science
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. MOBILE NAVBAR & SCROLL ACTIVE LINKS
    // ==========================================
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Toggle menu dropdown
    menuIcon.addEventListener('click', () => {
        menuIcon.querySelector('i').classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuIcon.querySelector('i').classList.remove('bx-x');
            navbar.classList.remove('active');
        });
    });

    // Sticky header and scroll tracking
    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Active link tracking
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });


    // ==========================================
    // 2. LIGHT/DARK THEME TOGGLE
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    // Load saved theme
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark-theme';
    body.className = savedTheme;
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('portfolio-theme', 'light-theme');
            updateThemeIcon('light-theme');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('portfolio-theme', 'dark-theme');
            updateThemeIcon('dark-theme');
        }
    });

    function updateThemeIcon(theme) {
        if (theme === 'light-theme') {
            themeIcon.className = 'bx bx-moon';
        } else {
            themeIcon.className = 'bx bx-sun';
        }
    }


    // ==========================================
    // 3. TYPEWRITER EFFECT
    // ==========================================
    const typewriter = document.getElementById('typewriter');
    const words = [
        'Artificial Intelligence.',
        'Data Science.',
        'Predictive Modeling.',
        'Python Programming.',
        'Algorithmic Analysis.',
        'Data Analytics.'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 150;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriter.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 60; // Faster deleting
        } else {
            typewriter.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 120; // Normal typing speed
        }

        // Handle transitions
        if (!isDeleting && charIndex === currentWord.length) {
            typeDelay = 2000; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeDelay = 500; // Pause before next word
        }

        setTimeout(typeEffect, typeDelay);
    }

    if (typewriter) {
        setTimeout(typeEffect, 1000);
    }


    // ==========================================
    // 4. INTERACTIVE NEURAL NET PARTICLES
    // ==========================================
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    
    // Mouse interaction coordinates
    let mouse = {
        x: null,
        y: null,
        radius: 100
    };

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.x;
        mouse.y = event.y;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Blueprints
    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        // Draw particle
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        // Update particle physics
        update() {
            // Check boundaries
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Move particle
            this.x += this.directionX;
            this.y += this.directionY;

            // Mouse interact attraction/repulsion
            if (mouse.x !== null && mouse.y !== null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius + this.size) {
                    // Pull particles gently towards mouse
                    this.x += dx * 0.02;
                    this.y += dy * 0.02;
                }
            }
            
            this.draw();
        }
    }

    // Initialize Particle Pool
    function initParticles() {
        particlesArray = [];
        const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 13000), 100);
        
        for (let i = 0; i < numberOfParticles; i++) {
            let size = Math.random() * 2 + 1;
            let x = Math.random() * (canvas.width - size * 2) + size;
            let y = Math.random() * (canvas.height - size * 2) + size;
            let directionX = (Math.random() * 0.8) - 0.4;
            let directionY = (Math.random() * 0.8) - 0.4;
            
            // Neon cyan or purple particle
            const colors = [
                'rgba(0, 242, 254, 0.45)', // Cyan
                'rgba(168, 85, 247, 0.45)'  // Purple
            ];
            let color = colors[Math.floor(Math.random() * colors.length)];

            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    // Draw lines connecting particles
    function connectParticles() {
        let opacityValue = 1;
        const maxDistance = 140;
        
        // Determine line colors based on theme
        const isDarkTheme = body.classList.contains('dark-theme');
        const lineColor = isDarkTheme ? 'rgba(0, 242, 254, ' : 'rgba(2, 132, 199, ';

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    opacityValue = 1 - (distance / maxDistance);
                    ctx.strokeStyle = lineColor + (opacityValue * 0.15) + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
    }

    // Run particles
    initParticles();
    animateParticles();

    // Re-initialize particles on screen resize
    window.addEventListener('resize', () => {
        initParticles();
    });


    // ==========================================
    // 5. SCROLL REVEAL & SKILLS ANIMATION
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillBars = document.querySelectorAll('.skills-card .progress');

    // Set skill bar widths to 0 initially to trigger animation on reveal
    skillBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.setAttribute('data-target-width', targetWidth);
        bar.style.width = '0%';
    });

    const observerOptions = {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's a skills card, animate the progress bars inside
                if (entry.target.classList.contains('skills-card')) {
                    const bars = entry.target.querySelectorAll('.progress');
                    bars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-target-width');
                        bar.style.width = targetWidth;
                    });
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        scrollObserver.observe(el);
    });


    // ==========================================
    // 6. CONTACT FORM VALIDATION & HANDLING
    // ==========================================
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('form-status');

    // Helper: Show error state
    function showError(input, messageId) {
        const group = input.parentElement;
        group.classList.remove('success');
        group.classList.add('error');
    }

    // Helper: Show success state
    function showSuccess(input) {
        const group = input.parentElement;
        group.classList.remove('error');
        group.classList.add('success');
    }

    // Email regex validation
    function isValidEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // Validate inputs
    function validateForm() {
        let isFormValid = true;

        // Name validate
        if (nameInput.value.trim() === '') {
            showError(nameInput);
            isFormValid = false;
        } else {
            showSuccess(nameInput);
        }

        // Email validate
        if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value.trim())) {
            showError(emailInput);
            isFormValid = false;
        } else {
            showSuccess(emailInput);
        }

        // Subject validate
        if (subjectInput.value.trim() === '') {
            showError(subjectInput);
            isFormValid = false;
        } else {
            showSuccess(subjectInput);
        }

        // Message validate
        if (messageInput.value.trim() === '') {
            showError(messageInput);
            isFormValid = false;
        } else {
            showSuccess(messageInput);
        }

        return isFormValid;
    }

    // Listen to real-time inputs
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                if (input.type === 'email') {
                    if (isValidEmail(input.value.trim())) {
                        showSuccess(input);
                    } else {
                        showError(input);
                    }
                } else {
                    showSuccess(input);
                }
            } else {
                input.parentElement.classList.remove('success', 'error');
            }
        });
    });

    // Form submit listener
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Perform validation check
        if (validateForm()) {
            // Disable submit button and show loading state
            const submitBtn = form.querySelector('.submit-btn');
            const btnText = submitBtn.querySelector('span');
            const btnIcon = submitBtn.querySelector('i');
            
            submitBtn.disabled = true;
            btnText.textContent = 'Sending Message...';
            btnIcon.className = 'bx bx-loader-alt bx-spin';

            // Simulate form submission (AJAX simulation)
            setTimeout(() => {
                // Restore button state
                submitBtn.disabled = false;
                btnText.textContent = 'Send Message';
                btnIcon.className = 'bx bx-send';

                // Display success prompt
                formStatus.className = 'form-status success';
                formStatus.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been sent successfully. I will get back to you shortly.`;
                
                // Reset form fields and styling classes
                form.reset();
                document.querySelectorAll('.form-group').forEach(group => {
                    group.classList.remove('success', 'error');
                });

                // Clear success prompt after 6 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 6000);

            }, 1800);
        } else {
            formStatus.className = 'form-status error';
            formStatus.textContent = 'Please fix the errors in the highlighted fields and try again.';
            formStatus.style.display = 'block';
        }
    });

    // Dynamic current year set in footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
