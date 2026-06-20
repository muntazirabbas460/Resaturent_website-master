// Tasty Bites Café - Main JavaScript File

// Global variables
let currentPage = window.location.pathname.split('/').pop() || 'index.html';
let isLoading = false;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollAnimations();
    initializePageSpecificFeatures();
    initializeCommonFeatures();
});

// Navigation functionality
function initializeNavigation() {
    // Set active navigation item
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
        
        // Add hover animations
        link.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        link.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });

    // Mobile menu toggle
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
    }
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                if (element.classList.contains('fade-in')) {
                    anime({
                        targets: element,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 800,
                        easing: 'easeOutQuad',
                        delay: element.dataset.delay || 0
                    });
                }
                
                if (element.classList.contains('slide-in-left')) {
                    anime({
                        targets: element,
                        opacity: [0, 1],
                        translateX: [-50, 0],
                        duration: 800,
                        easing: 'easeOutQuad'
                    });
                }
                
                if (element.classList.contains('slide-in-right')) {
                    anime({
                        targets: element,
                        opacity: [0, 1],
                        translateX: [50, 0],
                        duration: 800,
                        easing: 'easeOutQuad'
                    });
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe all animation elements
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });
}

// Page-specific feature initialization
function initializePageSpecificFeatures() {
    const page = getCurrentPage();
    
    switch(page) {
        case 'index':
            initializeHomePage();
            break;
        case 'menu':
            initializeMenuPage();
            break;
        case 'about':
            initializeAboutPage();
            break;
        case 'gallery':
            initializeGalleryPage();
            break;
        case 'contact':
            initializeContactPage();
            break;
    }
}

// Common features across all pages
function initializeCommonFeatures() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Home page specific features
function initializeHomePage() {
    // Typewriter effect for hero text
    const heroText = document.querySelector('#hero-typewriter');
    if (heroText && typeof Typed !== 'undefined') {
        new Typed('#hero-typewriter', {
            strings: [
                'Where Every Bite Tells a Story',
                'Fresh. Local. Delicious.',
                'Your Neighborhood Café'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    // Initialize featured dishes carousel
    if (typeof Splide !== 'undefined') {
        const splide = new Splide('#featured-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 3000,
            pauseOnHover: true,
            breakpoints: {
                768: {
                    perPage: 1
                },
                992: {
                    perPage: 2
                }
            }
        });
        splide.mount();
    }

    // Animate statistics counters
    animateCounters();
}

// Menu page specific features
function initializeMenuPage() {
    // Menu category filtering
    const categoryTabs = document.querySelectorAll('.menu-category-tab');
    const menuItems = document.querySelectorAll('.menu-item');

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            
            // Filter menu items
            menuItems.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    anime({
                        targets: item,
                        opacity: [0, 1],
                        scale: [0.8, 1],
                        duration: 400,
                        easing: 'easeOutQuad',
                        begin: function() {
                            item.style.display = 'block';
                        }
                    });
                } else {
                    anime({
                        targets: item,
                        opacity: [1, 0],
                        scale: [1, 0.8],
                        duration: 400,
                        easing: 'easeOutQuad',
                        complete: function() {
                            item.style.display = 'none';
                        }
                    });
                }
            });
        });
    });

    // Menu search functionality
    const searchInput = document.querySelector('#menu-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            menuItems.forEach(item => {
                const title = item.querySelector('.menu-item-title').textContent.toLowerCase();
                const description = item.querySelector('.menu-item-description').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    item.style.display = 'block';
                    anime({
                        targets: item,
                        opacity: [0, 1],
                        duration: 300
                    });
                } else {
                    anime({
                        targets: item,
                        opacity: [1, 0],
                        duration: 300,
                        complete: function() {
                            item.style.display = 'none';
                        }
                    });
                }
            });
        });
    }

    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemName = this.dataset.item;
            showNotification(`${itemName} added to cart!`, 'success');
            
            // Button animation
            anime({
                targets: this,
                scale: [1, 1.1, 1],
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

// About page specific features
function initializeAboutPage() {
    // Team member card animations
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this.querySelector('.team-card-inner'),
                rotateY: 180,
                duration: 600,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this.querySelector('.team-card-inner'),
                rotateY: 0,
                duration: 600,
                easing: 'easeOutQuad'
            });
        });
    });

    // Timeline animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.dataset.delay = index * 200;
        item.classList.add('fade-in');
    });
}

// Gallery page specific features
function initializeGalleryPage() {
    // Category filtering
    const filterButtons = document.querySelectorAll('.gallery-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            galleryItems.forEach(item => {
                const itemCategory = item.dataset.category;
                
                if (filter === 'all' || itemCategory === filter) {
                    anime({
                        targets: item,
                        opacity: [0, 1],
                        scale: [0.8, 1],
                        duration: 400,
                        easing: 'easeOutQuad',
                        begin: function() {
                            item.style.display = 'block';
                        }
                    });
                } else {
                    anime({
                        targets: item,
                        opacity: [1, 0],
                        scale: [1, 0.8],
                        duration: 400,
                        easing: 'easeOutQuad',
                        complete: function() {
                            item.style.display = 'none';
                        }
                    });
                }
            });
        });
    });

    // Lightbox functionality
    const lightbox = document.querySelector('#lightbox');
    const lightboxImg = document.querySelector('#lightbox-img');
    const lightboxClose = document.querySelector('#lightbox-close');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            lightboxImg.src = imgSrc;
            lightbox.style.display = 'flex';
            
            anime({
                targets: lightbox,
                opacity: [0, 1],
                duration: 300
            });
        });
    });
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        anime({
            targets: lightbox,
            opacity: [1, 0],
            duration: 300,
            complete: function() {
                lightbox.style.display = 'none';
            }
        });
    }
}

// Contact page specific features
function initializeContactPage() {
    // Contact form validation and submission
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            if (!name || !email || !message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            this.reset();
        });
    }

    // Opening hours animation
    updateOpeningHours();
    setInterval(updateOpeningHours, 60000); // Update every minute
}

// Utility functions
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '');
    return page === 'index' || page === '' ? 'index' : page;
}

function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
    notification.style.zIndex = '9999';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuad',
            complete: () => {
                document.body.removeChild(notification);
            }
        });
    }, 3000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function updateOpeningHours() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const hour = now.getHours();
    const minutes = now.getMinutes();
    
    const statusElement = document.querySelector('#opening-status');
    if (!statusElement) return;
    
    // Simple opening hours: Mon-Sat 8AM-8PM, Sun 9AM-6PM
    const isWeekday = day >= 1 && day <= 6;
    const isOpen = isWeekday ? (hour >= 8 && hour < 20) : (hour >= 9 && hour < 18);
    
    statusElement.textContent = isOpen ? 'Open Now' : 'Closed';
    statusElement.className = isOpen ? 'text-success' : 'text-danger';
}

// Loading state management
function showLoading() {
    isLoading = true;
    const loader = document.querySelector('#page-loader');
    if (loader) {
        loader.style.display = 'flex';
    }
}

function hideLoading() {
    isLoading = false;
    const loader = document.querySelector('#page-loader');
    if (loader) {
        loader.style.display = 'none';
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    showNotification('Something went wrong. Please try again.', 'error');
});

// Page visibility change handling
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause animations when page is not visible
        anime.running.forEach(animation => animation.pause());
    } else {
        // Resume animations when page becomes visible
        anime.running.forEach(animation => animation.play());
    }
});