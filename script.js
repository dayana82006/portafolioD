// Smooth scrolling and navigation
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    function setMenuOpen(open) {
        hamburger.classList.toggle('active', open);
        navMenu.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
        hamburger.textContent = open ? 'Cerrar' : 'Menú';
    }

    hamburger.addEventListener('click', function() {
        setMenuOpen(!navMenu.classList.contains('active'));
    });

    navMenu.addEventListener('click', function(event) {
        if (event.target === navMenu) {
            setMenuOpen(false);
        }
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            setMenuOpen(false);
        });
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            setMenuOpen(false);
        }
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Gallery filter and featured view
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryGrid = document.querySelector('.gallery-grid');
    const galleryMore = document.getElementById('galleryMore');
    let galleryFilter = 'all';
    let galleryExpanded = false;

    function applyGalleryView() {
        const collapsed = galleryFilter === 'all' && !galleryExpanded;
        if (galleryGrid) {
            galleryGrid.classList.toggle('is-collapsed', collapsed);
            galleryGrid.classList.toggle('is-filtered', galleryFilter !== 'all');
        }
        galleryItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const matches = galleryFilter === 'all' || category === galleryFilter;
            item.classList.toggle('is-hidden', !matches);
        });
        if (galleryMore) {
            const showToggle = galleryFilter === 'all';
            galleryMore.hidden = !showToggle;
            galleryMore.setAttribute('aria-expanded', galleryExpanded ? 'true' : 'false');
            galleryMore.textContent = galleryExpanded ? 'Ver las 6 destacadas' : 'Ver las 12 piezas';
        }
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            galleryFilter = this.getAttribute('data-filter') || 'all';
            applyGalleryView();
        });
    });

    if (galleryMore) {
        galleryMore.addEventListener('click', function() {
            galleryExpanded = !galleryExpanded;
            applyGalleryView();
        });
    }

    applyGalleryView();

    // Contact form handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');

            // Simple validation
            if (!name || !email || !subject || !message) {
                showNotification('Por favor, completa todos los campos', 'error');
                return;
            }

            // Simulate form submission
            showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
            this.reset();
        });
    }

    // Notification system
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.about-content, .gallery-item, .video-item, .timeline-item, .certificate-item, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // A slight shift of the portrait, without moving the phrase
    window.addEventListener('scroll', function() {
        const heroBg = document.querySelector('.hero-bg');
        if (!heroBg) return;
        const shift = Math.min(window.pageYOffset * 0.12, 80);
        heroBg.style.transform = 'translateY(' + shift + 'px) scale(1.04)';
    });

    // Counter animation for stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }
        updateCounter();
    }

    // Animate counters when they come into view
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                animateCounter(entry.target, target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    // Image lazy loading simulation
    const imagePlaceholders = document.querySelectorAll('.image-placeholder');
    imagePlaceholders.forEach(placeholder => {
        placeholder.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });

        placeholder.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Certificate hover effects
    const certificateItems = document.querySelectorAll('.certificate-item');
    certificateItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Video functionality - simplified
    const videoItems = document.querySelectorAll('.video-item');

    // Video player functionality
    const videoPlayers = document.querySelectorAll('.video-player');
    videoPlayers.forEach(video => {
        // Pause other videos when one starts playing
        video.addEventListener('play', function() {
            videoPlayers.forEach(otherVideo => {
                if (otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });
        });

        // Add loading state
        video.addEventListener('loadstart', function() {
            this.style.opacity = '0.7';
        });

        video.addEventListener('canplay', function() {
            this.style.opacity = '1';
        });

        // Error handling
        video.addEventListener('error', function() {
            console.log('Error loading video:', this.src);
            this.style.background = 'linear-gradient(135deg, #1a1a1a, #2a2a2a)';
        });
    });

    // Scroll to top functionality
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #d8d8d8, #f4f4f4);
        color: #1a1a1a;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 5px 15px rgba(220, 220, 220, 0.3);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;

    document.body.appendChild(scrollToTopBtn);

    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });

    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add hover effect to scroll to top button
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 8px 20px rgba(220, 220, 220, 0.4)';
    });

    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 5px 15px rgba(220, 220, 220, 0.3)';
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

    // Add loading animation to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.type === 'submit') return;
            
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Certificate Modal Functions
    window.openCertificateModal = function(src, title, subtitle, year) {
        const modal = document.getElementById('certificateModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalSubtitle = document.getElementById('modalSubtitle');
        const modalYear = document.getElementById('modalYear');
        const modalImage = document.getElementById('modalImage');
        const modalPdf = document.getElementById('modalPdf');
        
        modalTitle.textContent = title;
        modalSubtitle.textContent = subtitle;
        modalYear.textContent = year;
        
        if (src.endsWith('.pdf')) {
            modalImage.style.display = 'none';
            modalPdf.style.display = 'block';
            modalPdf.src = src;
        } else {
            modalPdf.style.display = 'none';
            modalImage.style.display = 'block';
            modalImage.src = src;
            modalImage.alt = title;
        }
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Store current certificate for download
        window.currentCertificate = src;
    };

    window.closeCertificateModal = function() {
        const modal = document.getElementById('certificateModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Clear iframe src to stop PDF loading
        const modalPdf = document.getElementById('modalPdf');
        modalPdf.src = '';
    };

    window.downloadCertificate = function() {
        if (window.currentCertificate) {
            const link = document.createElement('a');
            link.href = window.currentCertificate;
            link.download = window.currentCertificate.split('/').pop();
            link.click();
        }
    };

    // Close modal when clicking outside
    window.onclick = function(event) {
        const modal = document.getElementById('certificateModal');
        if (event.target === modal) {
            closeCertificateModal();
        }
    };

    // Gallery lightbox
    const galleryLightbox = document.getElementById('galleryLightbox');
    const galleryLightboxImg = document.getElementById('galleryLightboxImg');
    const galleryLightboxTitle = document.getElementById('galleryLightboxTitle');
    const galleryLightboxStory = document.getElementById('galleryLightboxStory');
    const galleryLightboxClose = document.getElementById('galleryLightboxClose');
    const galleryLightboxPrev = document.getElementById('galleryLightboxPrev');
    const galleryLightboxNext = document.getElementById('galleryLightboxNext');
    let galleryIndex = 0;

    function visibleGalleryItems() {
        return Array.from(document.querySelectorAll('.gallery-item')).filter(function(item) {
            return item.offsetParent !== null;
        });
    }

    function openGalleryAt(index) {
        const items = visibleGalleryItems();
        if (!items.length || !galleryLightbox) return;
        galleryIndex = (index + items.length) % items.length;
        const item = items[galleryIndex];
        const img = item.querySelector('.gallery-img');
        const title = item.querySelector('.gallery-overlay h3');
        const story = item.querySelector('.gallery-story');
        galleryLightboxImg.src = img.getAttribute('src');
        galleryLightboxImg.alt = img.getAttribute('alt') || '';
        if (galleryLightboxTitle) {
            galleryLightboxTitle.textContent = title ? title.textContent.trim() : '';
        }
        if (galleryLightboxStory) {
            galleryLightboxStory.textContent = story ? story.textContent.trim() : '';
        }
        galleryLightbox.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeGallery() {
        if (!galleryLightbox || galleryLightbox.hidden) return;
        galleryLightbox.hidden = true;
        galleryLightboxImg.src = '';
        document.body.style.overflow = 'auto';
    }

    galleryItems.forEach(function(item) {
        item.addEventListener('click', function() {
            const items = visibleGalleryItems();
            openGalleryAt(items.indexOf(item));
        });
        item.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                const items = visibleGalleryItems();
                openGalleryAt(items.indexOf(item));
            }
        });
    });

    if (galleryLightboxClose) {
        galleryLightboxClose.addEventListener('click', closeGallery);
    }
    if (galleryLightboxPrev) {
        galleryLightboxPrev.addEventListener('click', function() {
            openGalleryAt(galleryIndex - 1);
        });
    }
    if (galleryLightboxNext) {
        galleryLightboxNext.addEventListener('click', function() {
            openGalleryAt(galleryIndex + 1);
        });
    }
    if (galleryLightbox) {
        galleryLightbox.addEventListener('click', function(event) {
            if (event.target === galleryLightbox) {
                closeGallery();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeCertificateModal();
            closeGallery();
        }
        if (galleryLightbox && !galleryLightbox.hidden) {
            if (event.key === 'ArrowLeft') openGalleryAt(galleryIndex - 1);
            if (event.key === 'ArrowRight') openGalleryAt(galleryIndex + 1);
        }
    });
});

// Additional utility functions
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    // Your scroll handling code here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);
