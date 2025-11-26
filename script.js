// ===================================
// Smooth Scroll Navigation
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking on a link
    const navLinkElements = document.querySelectorAll('.nav-link');
    navLinkElements.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function setActiveNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinkElements.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNavLink);

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ===================================
    // Scroll Animations (AOS Alternative)
    // ===================================
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('[data-aos]');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
                element.classList.add('aos-animate');
            }
        });
    };

    // Initial check
    animateOnScroll();
    
    // Check on scroll with throttle
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = window.requestAnimationFrame(() => {
            animateOnScroll();
        });
    });

    // ===================================
    // Form Handling
    // ===================================
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Show success message
            showNotification('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.', 'success');
            
            // Create mailto link with form data
            const subject = encodeURIComponent(`Contact depuis le site - ${data.name}`);
            const body = encodeURIComponent(
                `Nom: ${data.name}\n` +
                `Email: ${data.email}\n` +
                `Niveau d'études: ${data.niveau}\n\n` +
                `Message:\n${data.message}`
            );
            
            // Open default email client (optional - can be removed if you prefer server-side handling)
            // window.location.href = `mailto:a.p.nanceiens@gmail.com?subject=${subject}&body=${body}`;
            
            // Reset form
            this.reset();
            
            // Log data for debugging
            console.log('Form data:', data);
            console.log('Contact: a.p.nanceiens@gmail.com');
        });
    }

    // ===================================
    // Form Input Animations
    // ===================================
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
    
    formInputs.forEach(input => {
        // Add floating label effect
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on load
        if (input.value !== '') {
            input.parentElement.classList.add('focused');
        }
    });

    // ===================================
    // Notification System
    // ===================================
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
                <span class="notification-message">${message}</span>
            </div>
        `;
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                padding: 20px 25px;
                border-radius: 12px;
                box-shadow: 0 8px 32px rgba(29, 61, 73, 0.2);
                z-index: 10000;
                animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                max-width: 400px;
            }
            
            .notification-success {
                border-left: 4px solid #a58f6d;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 15px;
            }
            
            .notification-icon {
                width: 30px;
                height: 30px;
                background: #a58f6d;
                color: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                font-weight: bold;
            }
            
            .notification-message {
                color: #1d3d49;
                font-weight: 500;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        
        // Append to document
        document.head.appendChild(style);
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 400);
        }, 5000);
    }

    // ===================================
    // Parallax Effect on Hero
    // ===================================
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');
            
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
                heroContent.style.opacity = 1 - (scrolled / 800);
            }
        });
    }

    // ===================================
    // Stats Counter Animation
    // ===================================
    const statsNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    function animateStats() {
        if (hasAnimated) return;
        
        const statsSection = document.querySelector('.about');
        if (!statsSection) return;
        
        const rect = statsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.75;
        
        if (isVisible) {
            hasAnimated = true;
            
            statsNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/[\d\s]/g, '');
                
                if (isNaN(number)) return;
                
                let current = 0;
                const increment = number / 60; // 60 frames for smooth animation
                const duration = 2000; // 2 seconds
                const stepTime = duration / 60;
                
                const counter = setInterval(() => {
                    current += increment;
                    
                    if (current >= number) {
                        stat.textContent = number + suffix;
                        clearInterval(counter);
                    } else {
                        stat.textContent = Math.floor(current) + suffix;
                    }
                }, stepTime);
            });
        }
    }
    
    window.addEventListener('scroll', animateStats);
    animateStats(); // Check on load

    // ===================================
    // Event Cards Hover Effect
    // ===================================
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ===================================
    // Shop Section Animation
    // ===================================
    const productShowcase = document.querySelector('.product-image-placeholder');
    
    if (productShowcase) {
        // 3D tilt effect on mouse move
        productShowcase.addEventListener('mousemove', (e) => {
            const rect = productShowcase.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            productShowcase.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        productShowcase.addEventListener('mouseleave', () => {
            productShowcase.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    }

    // Shop button pulse effect
    const shopButton = document.querySelector('.btn-shop');
    
    if (shopButton) {
        // Add attention-grabbing animation when scrolled into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        shopButton.style.animation = 'buttonPulse 1.5s ease-in-out 3';
                    }, 500);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(shopButton);
        
        // Add the animation CSS
        const buttonAnimation = document.createElement('style');
        buttonAnimation.textContent = `
            @keyframes buttonPulse {
                0%, 100% {
                    transform: scale(1);
                    box-shadow: 0 10px 25px rgba(165, 143, 109, 0.3);
                }
                50% {
                    transform: scale(1.05);
                    box-shadow: 0 15px 35px rgba(165, 143, 109, 0.5);
                }
            }
        `;
        document.head.appendChild(buttonAnimation);
    }

    // Info cards stagger animation
    const infoCards = document.querySelectorAll('.info-card');
    
    if (infoCards.length > 0) {
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '0';
                        entry.target.style.transform = 'translateY(30px)';
                        entry.target.style.transition = 'all 0.6s ease';
                        
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, 50);
                    }, index * 100);
                    
                    cardObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        infoCards.forEach(card => cardObserver.observe(card));
    }

    // ===================================
    // Lazy Loading Images
    // ===================================
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));

    // ===================================
    // Smooth Page Load Animation
    // ===================================
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // ===================================
    // Dynamic Year in Footer
    // ===================================
    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.textContent = footerYear.textContent.replace('2024', currentYear);
    }

    // ===================================
    // Cursor Effect (Premium Touch)
    // ===================================
    let cursorDot, cursorOutline;
    
    function initCustomCursor() {
        // Only on desktop
        if (window.innerWidth < 768) return;
        
        cursorDot = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        
        cursorOutline = document.createElement('div');
        cursorOutline.className = 'cursor-outline';
        
        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorOutline);
        
        // Add styles
        const cursorStyles = document.createElement('style');
        cursorStyles.textContent = `
            .cursor-dot {
                width: 8px;
                height: 8px;
                background: #a58f6d;
                border-radius: 50%;
                position: fixed;
                pointer-events: none;
                z-index: 10001;
                transition: transform 0.15s ease;
                transform: translate(-50%, -50%);
            }
            
            .cursor-outline {
                width: 30px;
                height: 30px;
                border: 2px solid rgba(165, 143, 109, 0.3);
                border-radius: 50%;
                position: fixed;
                pointer-events: none;
                z-index: 10000;
                transition: all 0.15s ease;
                transform: translate(-50%, -50%);
            }
            
            .cursor-dot.active {
                transform: translate(-50%, -50%) scale(1.5);
            }
            
            .cursor-outline.active {
                transform: translate(-50%, -50%) scale(1.5);
                border-color: #a58f6d;
            }
        `;
        document.head.appendChild(cursorStyles);
        
        // Mouse move
        document.addEventListener('mousemove', (e) => {
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
            
            cursorOutline.style.left = e.clientX + 'px';
            cursorOutline.style.top = e.clientY + 'px';
        });
        
        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .btn, .event-card, .team-member');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('active');
                cursorOutline.classList.add('active');
            });
            
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('active');
                cursorOutline.classList.remove('active');
            });
        });
    }
    
    initCustomCursor();

    // ===================================
    // Keyboard Navigation Accessibility
    // ===================================
    document.addEventListener('keydown', (e) => {
        // Focus visible for keyboard navigation
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Add focus styles
    const a11yStyles = document.createElement('style');
    a11yStyles.textContent = `
        body:not(.keyboard-navigation) *:focus {
            outline: none;
        }
        
        body.keyboard-navigation *:focus {
            outline: 3px solid #a58f6d;
            outline-offset: 3px;
        }
    `;
    document.head.appendChild(a11yStyles);

    // ===================================
    // Console Message (Easter Egg)
    // ===================================
    console.log(
        '%c👨‍⚖️ Association des Pénalistes Nancéiens',
        'font-size: 20px; font-weight: bold; color: #1d3d49;'
    );
    console.log(
        '%cSite développé avec passion pour promouvoir l\'excellence en droit pénal 🎓',
        'font-size: 14px; color: #a58f6d;'
    );
    console.log(
        '%cVous êtes intéressé par notre code ? Contactez-nous ! 💼',
        'font-size: 12px; color: #666;'
    );

});

// ===================================
// Performance Optimization
// ===================================
// Debounce function for better performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

