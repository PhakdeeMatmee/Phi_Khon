document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       1. MOBILE MENU TOGGLE
       ========================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('mobile-active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('mobile-active');
            mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    /* ==========================================
       2. HEADER SCROLL EFFECT
       ========================================== */
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================
       3. INTERSECTION OBSERVER FOR SCROLL REVEAL & NAVIGATION
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Unobserve after revealing to prevent repeating animation
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section');
    
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-80px 0px -50% 0px' // Adjust for header height
    });

    sections.forEach(sec => {
        navObserver.observe(sec);
    });

    /* ==========================================
       4. INTERACTIVE CUSTOM VIDEO PLAYER
       ========================================== */
    const video = document.getElementById('phi-khon-video');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const overlayPlayBtn = document.getElementById('overlay-play-btn');
    const videoOverlay = document.getElementById('video-overlay');
    const muteBtn = document.getElementById('mute-btn');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.getElementById('progress-container');
    const videoTime = document.getElementById('video-time');

    function togglePlay() {
        if (video.paused || video.ended) {
            video.play();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            videoOverlay.classList.add('hide');
        } else {
            video.pause();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            videoOverlay.classList.remove('hide');
        }
    }

    // Event listeners for play/pause
    playPauseBtn.addEventListener('click', togglePlay);
    overlayPlayBtn.addEventListener('click', togglePlay);
    video.addEventListener('click', togglePlay);

    // Update Progress Bar & Time
    function updateProgress() {
        // Percentage for bar width
        const percentage = (video.currentTime / video.duration) * 100;
        progressBar.style.width = `${percentage}%`;

        // Format current time and total duration
        videoTime.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration || 0)}`;
    }

    function formatTime(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        const formattedSec = sec < 10 ? `0${sec}` : sec;
        const formattedMin = min < 10 ? `0${min}` : min;
        return `${formattedMin}:${formattedSec}`;
    }

    video.addEventListener('timeupdate', updateProgress);

    // Seek Video on progress bar click
    progressContainer.addEventListener('click', (e) => {
        const rect = progressContainer.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        video.currentTime = pos * video.duration;
    });

    // Mute/Unmute Logic
    muteBtn.addEventListener('click', () => {
        video.muted = !video.muted;
        if (video.muted) {
            muteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        } else {
            muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        }
    });

    // Fullscreen Toggle
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            if (video.requestFullscreen) {
                video.requestFullscreen();
            } else if (video.webkitRequestFullscreen) { /* Safari */
                video.webkitRequestFullscreen();
            } else if (video.msRequestFullscreen) { /* IE11 */
                video.msRequestFullscreen();
            }
        } else {
            document.exitFullscreen();
        }
    });

    // Handle video end state
    video.addEventListener('ended', () => {
        playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        videoOverlay.classList.remove('hide');
        progressBar.style.width = '0%';
    });

    /* ==========================================
       5. INTERACTIVE IMAGE GALLERY (LIGHTBOX)
       ========================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-image');
            const titleText = item.querySelector('h3').textContent;
            const descText = item.querySelector('p').textContent;

            lightboxImg.src = imgSrc;
            lightboxCaption.innerHTML = `<strong>${titleText}</strong><br><span style="font-size:0.95rem;color:var(--color-text-muted);">${descText}</span>`;
            lightbox.classList.add('active');
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
    }

    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close when clicking outside the content
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
});
