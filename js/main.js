// Performance optimized JavaScript for Cream Center website
(function() {
    'use strict';
    
    // Cache DOM elements for better performance
    const body = document.body;
    const navbar = document.querySelector('.navbar');
    const spinner = document.getElementById('spinner');
    const backToTop = document.querySelector('.back-to-top');
    
    // Performance optimizations
    let ticking = false;
    let lastScrollY = window.scrollY;
    
    // Debounce function for performance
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
    
    // Optimized scroll handler
    function handleScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                const currentScrollY = window.scrollY;
                
                // Navbar scroll effect
                if (navbar) {
                    if (currentScrollY > 50) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                }
                
                // Back to top button
                if (backToTop) {
                    if (currentScrollY > 300) {
                        backToTop.style.display = 'block';
                    } else {
                        backToTop.style.display = 'none';
                    }
                }
                
                lastScrollY = currentScrollY;
                ticking = false;
            });
            ticking = true;
        }
    }
    
    // Initialize when DOM is ready
    function init() {
        // Hide spinner
        if (spinner) {
            setTimeout(() => {
                spinner.classList.remove('show');
            }, 100);
        }
        
        // Mobile menu optimizations
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        if (navbarToggler && navbarCollapse) {
            // Close mobile menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!navbar.contains(e.target) && navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            });
            
            // Close mobile menu when clicking on links
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (navbarCollapse.classList.contains('show')) {
                        navbarToggler.click();
                    }
                });
            });
        }
        
        // Optimized image loading
        const images = document.querySelectorAll('img');
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
        
        // Touch feedback for mobile
        if ('ontouchstart' in window) {
            const touchElements = document.querySelectorAll('.btn, .nav-link, .dropdown-item');
            touchElements.forEach(element => {
                element.addEventListener('touchstart', function() {
                    this.style.transform = 'scale(0.95)';
                });
                element.addEventListener('touchend', function() {
                    this.style.transform = 'scale(1)';
                });
            });
        }
        
        // Responsive table wrapper
        const tables = document.querySelectorAll('table:not(.table-responsive table)');
        tables.forEach(table => {
            if (!table.closest('.table-responsive')) {
                const wrapper = document.createElement('div');
                wrapper.className = 'table-responsive';
                table.parentNode.insertBefore(wrapper, table);
                wrapper.appendChild(table);
            }
        });
        
        // Form optimizations
        const formInputs = document.querySelectorAll('.form-control');
        formInputs.forEach(input => {
            // Prevent zoom on iOS
            if (input.type !== 'file') {
                input.style.fontSize = '16px';
            }
            
            // Enhanced focus states
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
            });
        });
        
        // Carousel touch support
        const carousels = document.querySelectorAll('.carousel');
        carousels.forEach(carousel => {
            let startX = 0;
            let endX = 0;
            
            carousel.addEventListener('touchstart', e => {
                startX = e.touches[0].clientX;
            });
            
            carousel.addEventListener('touchend', e => {
                endX = e.changedTouches[0].clientX;
                handleSwipe(carousel, startX, endX);
            });
        });
        
        // Modal body scroll prevention
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('show.bs.modal', function() {
                body.style.overflow = 'hidden';
            });
            
            modal.addEventListener('hidden.bs.modal', function() {
                body.style.overflow = '';
            });
        });
        
        // Video optimization
        const videos = document.querySelectorAll('video');
        if ('IntersectionObserver' in window) {
            const videoObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    const video = entry.target;
                    if (entry.isIntersecting) {
                        video.play().catch(() => {});
                    } else {
                        video.pause();
                    }
                });
            });
            
            videos.forEach(video => videoObserver.observe(video));
        }
        
        // Performance optimizations for mobile
        if (window.innerWidth <= 768) {
            // Reduce animation duration on mobile
            const animatedElements = document.querySelectorAll('.wow, .animated');
            animatedElements.forEach(element => {
                element.style.animationDuration = '1s';
            });
            
            // Disable hover effects on touch devices
            const hoverElements = document.querySelectorAll('.service-item, .team-item, .blog-item');
            hoverElements.forEach(element => {
                element.style.pointerEvents = 'none';
            });
        }
    }
    
    // Swipe handler for carousels
    function handleSwipe(carousel, startX, endX) {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            const prevBtn = carousel.querySelector('.carousel-control-prev');
            const nextBtn = carousel.querySelector('.carousel-control-next');
            
            if (diff > 0 && nextBtn) {
                nextBtn.click();
            } else if (diff < 0 && prevBtn) {
                prevBtn.click();
            }
        }
    }
    
    // Utility functions
    window.responsiveUtils = {
        isMobile: () => window.innerWidth <= 767,
        isTablet: () => window.innerWidth > 767 && window.innerWidth <= 991,
        isDesktop: () => window.innerWidth > 991,
        debounce: debounce,
        throttle: throttle
    };
    
    // Event listeners with performance optimizations
    window.addEventListener('scroll', throttle(handleScroll, 16)); // ~60fps
    window.addEventListener('resize', debounce(() => {
        // Handle resize events
    }, 250));
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Back to top functionality
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
})();

