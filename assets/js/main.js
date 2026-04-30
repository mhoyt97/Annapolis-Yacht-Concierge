/**
 * Annapolis Yacht Concierge - Main JavaScript
 * Handles navigation, animations, and interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
    
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // Smooth Scrolling for Anchor Links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Floating Consultation Button
    const floatingBtn = document.querySelector('.floating-consultation');
    if (floatingBtn) {
        floatingBtn.addEventListener('click', function() {
            const isInPagesDir = window.location.pathname.includes('/pages/');
            window.location.href = isInPagesDir ? 'contact.html' : 'pages/contact.html';
        });
        
        // Show/hide based on scroll
        let lastScrollTop = 0;
        window.addEventListener('scroll', function() {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 300) {
                if (scrollTop > lastScrollTop) {
                    // Scrolling down
                    floatingBtn.style.transform = 'translateX(200px)';
                } else {
                    // Scrolling up
                    floatingBtn.style.transform = 'translateX(0)';
                }
            }
            lastScrollTop = scrollTop;
        });
    }
    
    // Fade In Animation on Scroll
    const fadeElements = document.querySelectorAll('.fade-in-scroll');
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(element => {
        fadeInObserver.observe(element);
    });
    
    // Portfolio Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            const filter = this.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    const serviceSelect = document.getElementById('service');
    const messageField = document.getElementById('message');
    
    // Make message required when "other" service is selected
    if (serviceSelect && messageField) {
        serviceSelect.addEventListener('change', function() {
            if (this.value === 'other') {
                messageField.setAttribute('required', 'required');
                messageField.parentElement.querySelector('label').innerHTML = 'Messages / Pictures *';
            } else {
                messageField.removeAttribute('required');
                messageField.parentElement.querySelector('label').innerHTML = 'Messages / Pictures';
            }
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Here you would typically send the data to a server
            // For now, we'll just show a success message
            alert('Thank you for your inquiry! We will contact you within 24 hours to schedule your consultation.');
            
            // Reset form
            this.reset();
            
            // Reset message field requirement after form reset
            if (messageField) {
                messageField.removeAttribute('required');
                messageField.parentElement.querySelector('label').innerHTML = 'Messages / Pictures';
            }
        });
    }
    
    // Parallax Effect for Hero Sections
    const heroSections = document.querySelectorAll('.hero, .page-hero');
    
    if (heroSections.length > 0) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            
            heroSections.forEach(section => {
                const background = section.querySelector('.hero-background, .page-hero-background');
                if (background) {
                    const rate = scrolled * -0.5;
                    background.style.transform = `translateY(${rate}px)`;
                }
            });
        });
    }
    
    // Counter Animation for Trust Numbers
    const counterElements = document.querySelectorAll('.trust-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNumber = target.innerText;
                let currentNumber = 0;
                
                // Extract number from string (e.g., "30+" becomes 30)
                const match = finalNumber.match(/\d+/);
                if (match) {
                    const targetNumber = parseInt(match[0]);
                    const increment = targetNumber / 50;
                    const hasPlus = finalNumber.includes('+');
                    const hasPercent = finalNumber.includes('%');
                    const hasSlash = finalNumber.includes('/');
                    
                    const timer = setInterval(() => {
                        currentNumber += increment;
                        if (currentNumber >= targetNumber) {
                            currentNumber = targetNumber;
                            clearInterval(timer);
                            
                            // Add back any suffix
                            let suffix = '';
                            if (hasPlus) suffix = '+';
                            if (hasPercent) suffix = '%';
                            if (hasSlash) suffix = '/7';
                            
                            target.innerText = currentNumber + suffix;
                        } else {
                            target.innerText = Math.floor(currentNumber);
                        }
                    }, 30);
                }
                
                counterObserver.unobserve(target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counterElements.forEach(element => {
        counterObserver.observe(element);
    });
    
    // Image Lazy Loading
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px'
    });
    
    images.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        }
    });
    
    // Service Section Hover Effects
    const serviceCards = document.querySelectorAll('.offering-card, .tier-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Before/After Slider (if implemented)
    const sliderHandle = document.querySelector('.slider-handle');
    const afterImage = document.querySelector('.after-image');
    
    if (sliderHandle && afterImage) {
        let isDragging = false;
        
        const startDrag = (e) => {
            isDragging = true;
            e.preventDefault();
        };
        
        const endDrag = () => {
            isDragging = false;
        };
        
        const drag = (e) => {
            if (!isDragging) return;
            
            const slider = sliderHandle.parentElement;
            const rect = slider.getBoundingClientRect();
            const x = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
            const position = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
            
            afterImage.style.width = position * 100 + '%';
            sliderHandle.style.left = position * 100 + '%';
        };
        
        sliderHandle.addEventListener('mousedown', startDrag);
        sliderHandle.addEventListener('touchstart', startDrag);
        
        document.addEventListener('mousemove', drag);
        document.addEventListener('touchmove', drag);
        
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchend', endDrag);
    }
    
    // Add smooth page transitions
    document.querySelectorAll('a').forEach(link => {
        if (link.hostname === window.location.hostname && !link.hash) {
            link.addEventListener('click', function(e) {
                if (this.target !== '_blank') {
                    e.preventDefault();
                    const href = this.href;
                    document.body.style.opacity = '0';
                    setTimeout(() => {
                        window.location.href = href;
                    }, 300);
                }
            });
        }
    });
    
    // Set body opacity to 1 on load
    document.body.style.transition = 'opacity 0.3s';
    document.body.style.opacity = '1';
});

// Preloader (optional)
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});