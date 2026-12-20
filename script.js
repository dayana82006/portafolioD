document.addEventListener('DOMContentLoaded', function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const progress = document.getElementById('progress');

    function setMenu(open) {
        navLinks.classList.toggle('is-open', open);
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        navToggle.textContent = open ? 'Cerrar' : 'Menú';
    }

    navToggle.addEventListener('click', function () {
        setMenu(!navLinks.classList.contains('is-open'));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            setMenu(false);
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (event) {
            const id = link.getAttribute('href');
            const target = document.querySelector(id);
            if (!target) return;
            event.preventDefault();
            const bar = document.querySelector('.nav');
            const top = target.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 68);
            window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
    });

    function onScroll() {
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = height > 0 ? window.scrollY / height : 0;
        progress.style.width = (ratio * 100) + '%';
        if (reduceMotion) return;
        const heroImg = document.querySelector('.hero-media img');
        if (heroImg && window.innerWidth >= 900 && window.scrollY < window.innerHeight) {
            heroImg.style.transform = 'translateY(' + (window.scrollY * 0.08) + 'px) scale(1.04)';
        } else if (heroImg) {
            heroImg.style.transform = '';
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function openDetail(dialog) {
        document.querySelectorAll('.detail').forEach(function (item) { item.hidden = true; });
        dialog.hidden = false;
        document.body.style.overflow = 'hidden';
        dialog.scrollTop = 0;
    }

    function closeDetail(dialog) {
        dialog.hidden = true;
        dialog.querySelectorAll('video').forEach(function (video) { video.pause(); });
        if (lightbox.hidden) document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-open]').forEach(function (button) {
        button.addEventListener('click', function () {
            const dialog = document.getElementById(button.getAttribute('data-open'));
            if (dialog) openDetail(dialog);
        });
    });

    document.querySelectorAll('[data-close]').forEach(function (button) {
        button.addEventListener('click', function () {
            const dialog = button.closest('.detail');
            if (dialog) closeDetail(dialog);
        });
    });

    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('galleryLightboxImg');
    const lightboxTitle = document.getElementById('galleryLightboxTitle');
    const lightboxStory = document.getElementById('galleryLightboxStory');
    let frames = [];
    let frameIndex = 0;

    function openFrame(index) {
        if (!frames.length) return;
        frameIndex = (index + frames.length) % frames.length;
        const frame = frames[frameIndex];
        const img = frame.querySelector('img');
        const title = frame.querySelector('strong');
        const story = frame.querySelector('.gallery-story');
        lightboxImg.src = img.getAttribute('src');
        lightboxImg.alt = img.getAttribute('alt') || '';
        lightboxTitle.textContent = title ? title.textContent : '';
        lightboxStory.textContent = story ? story.textContent : '';
        lightbox.hidden = false;
    }

    function closeFrame() {
        lightbox.hidden = true;
        lightboxImg.src = '';
    }

    document.querySelectorAll('.frame').forEach(function (frame) {
        frame.addEventListener('click', function () {
            const group = frame.closest('[data-work]');
            frames = group ? Array.from(group.querySelectorAll('.frame')).filter(function (item) {
                return item.getClientRects().length > 0;
            }) : [frame];
            openFrame(frames.indexOf(frame));
        });
        frame.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                frame.click();
            }
        });
    });

    const galleryGrid = document.querySelector('.gallery-grid');
    const galleryMore = document.getElementById('galleryMore');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let galleryFilter = 'all';
    let galleryExpanded = false;

    function syncGallery() {
        if (!galleryGrid) return;
        const collapsed = galleryFilter === 'all' && !galleryExpanded;
        galleryGrid.classList.toggle('is-collapsed', collapsed);
        galleryGrid.classList.toggle('is-filtered', galleryFilter !== 'all');
        galleryGrid.querySelectorAll('.gallery-item').forEach(function (item) {
            const match = galleryFilter === 'all' || item.getAttribute('data-category') === galleryFilter;
            item.classList.toggle('is-hidden', !match);
        });
        if (galleryMore) {
            galleryMore.hidden = galleryFilter !== 'all';
            galleryMore.setAttribute('aria-expanded', galleryExpanded ? 'true' : 'false');
            galleryMore.textContent = galleryExpanded ? 'Ver las 6 destacadas' : 'Ver las 12 piezas';
        }
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            filterButtons.forEach(function (item) { item.classList.remove('active'); });
            button.classList.add('active');
            galleryFilter = button.getAttribute('data-filter') || 'all';
            syncGallery();
        });
    });

    if (galleryMore) {
        galleryMore.addEventListener('click', function () {
            galleryExpanded = !galleryExpanded;
            syncGallery();
        });
    }

    document.getElementById('galleryLightboxClose').addEventListener('click', closeFrame);
    document.getElementById('galleryLightboxPrev').addEventListener('click', function () { openFrame(frameIndex - 1); });
    document.getElementById('galleryLightboxNext').addEventListener('click', function () { openFrame(frameIndex + 1); });
    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) closeFrame();
    });

    const certModal = document.getElementById('certificateModal');
    const certTitle = document.getElementById('modalTitle');
    const certSub = document.getElementById('modalSubtitle');
    const certYear = document.getElementById('modalYear');
    const certImage = document.getElementById('modalImage');
    const certPdf = document.getElementById('modalPdf');
    let currentCertificate = '';

    function openCertificate(src, title, subtitle, year) {
        certTitle.textContent = title;
        certSub.textContent = subtitle;
        certYear.textContent = year;
        currentCertificate = src;
        if (src.endsWith('.pdf')) {
            certImage.hidden = true;
            certPdf.hidden = false;
            certPdf.src = src;
        } else {
            certPdf.hidden = true;
            certPdf.src = '';
            certImage.hidden = false;
            certImage.src = src;
            certImage.alt = title;
        }
        certModal.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeCertificate() {
        certModal.hidden = true;
        certPdf.src = '';
        document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-cert]').forEach(function (button) {
        button.addEventListener('click', function () {
            openCertificate(
                button.getAttribute('data-cert'),
                button.getAttribute('data-title'),
                button.getAttribute('data-sub'),
                button.getAttribute('data-year')
            );
        });
    });

    document.getElementById('certClose').addEventListener('click', closeCertificate);
    document.getElementById('certDownload').addEventListener('click', function () {
        if (!currentCertificate) return;
        const link = document.createElement('a');
        link.href = currentCertificate;
        link.download = currentCertificate.split('/').pop();
        link.click();
    });
    certModal.addEventListener('click', function (event) {
        if (event.target === certModal) closeCertificate();
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            if (!lightbox.hidden) {
                closeFrame();
                return;
            }
            document.querySelectorAll('.detail').forEach(function (dialog) {
                if (!dialog.hidden) closeDetail(dialog);
            });
            if (!certModal.hidden) closeCertificate();
        }
        if (!lightbox.hidden && event.key === 'ArrowLeft') openFrame(frameIndex - 1);
        if (!lightbox.hidden && event.key === 'ArrowRight') openFrame(frameIndex + 1);
    });

    if (!reduceMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        document.querySelectorAll('.identity-layout, .work, .research-grid article, .path-list li, .study-list li, .contact').forEach(function (el) {
            observer.observe(el);
        });
    }
});
