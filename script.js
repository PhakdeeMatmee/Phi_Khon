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

    /* ==========================================
       6. MULTI-LANGUAGE TRANSLATION (TH / EN / ZH)
       ========================================== */
    const translations = {
        th: {
            "title": "โครงการเมืองปานฮ่วมใจ สืบสานผีขน ปั้นเศรษฐกิจการท่องเที่ยวชุมชน (ปีที่ 1)",
            "logo-main": '<span class="gold-text">เมืองปาน</span>ฮ่วมใจสืบสานผีขน ปั้นเศรษฐกิจการท่องเที่ยวชุมชน',
            "logo-author": "ดร.ศิริขวัญ ปัญญาเรียน",
            "logo-univ": "มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา ลำปาง",
            "nav-home": "หน้าแรก",
            "nav-video": "วิดีโอตำนาน",
            "nav-history": "ประวัติและความเชื่อ",
            "nav-costume": "เครื่องแต่งกาย",
            "nav-gallery": "คลังภาพ",
            "nav-event": "ข้อมูลงาน",
            "hero-sub": "โครงการเมืองปานฮ่วมใจ",
            "hero-title": 'สืบสานผีขน<br><span class="gold-glow">ปั้นเศรษฐกิจการท่องเที่ยวชุมชน (ปีที่ 1)</span>',
            "hero-desc": 'สืบสานตำนานดวงวิญญาณบรรพบุรุษผู้ตามมาร่วมสร้างบุญกุศล สะพานบุญแห่งความศรัทธาของชาวบ้านศรีหลวงแจ้ซ้อน อำเภอเมืองปาน จังหวัดลำปาง ที่จัดขึ้นปีละครั้งใน "วันแปดเป็ง"',
            "hero-btn-play": '<i class="fa-solid fa-play"></i> ชมวิดีโอตำนาน',
            "hero-btn-study": "ศึกษาประวัติความเชื่อ",
            "video-badge": "วีดิทัศน์แนะนำ",
            "video-title": "สัมผัสบรรยากาศจริงผ่านภาพเคลื่อนไหว",
            "video-desc": "วิดีโอตำนานและการละเล่นประเพณีผีขน สัมผัสความสนุกสนานผสมผสานความขลังอันเป็นเอกลักษณ์ของคนแจ้ซ้อน",
            "history-badge": "ประวัติและความเชื่อ",
            "history-title": 'ดวงวิญญาณบรรพบุรุษ<br><span class="gold-text">ผู้มาร่วมสรงน้ำพระธาตุ</span>',
            "history-lead": '"ผีขน" ไม่ใช่ผีที่น่ากลัว แต่คือสัญลักษณ์แห่งความกตัญญูและความผูกพันระหว่างคนเป็นกับดวงวิญญาณผู้ล่วงลับ',
            "history-p1": 'ตามความเชื่อที่สืบทอดกันมากว่า 100 ปี ณ บ้านศรีหลวงแจ้ซ้อน ชาวบ้านเชื่อว่าดวงวิญญาณของบรรพบุรุษที่ล่วงลับไปแล้ว จะเดินทางกลับมาร่วมอนุโมทนาบุญใหญ่ใน <strong>"วันแปดเป็ง"</strong> (ขึ้น 15 ค่ำ เดือน 8 เหนือ หรือวันวิสาขบูชา) ซึ่งเป็นวันสรงน้ำพระธาตุวัดศรีหลวงแจ้ซ้อน',
            "history-p2": 'ในอดีต ผู้ที่ประสงค์จะแต่งตัวเป็นผีขน จะต้องเข้าไปทำพิธีเซ่นไหว้ขอบารมีและดึงดวงวิญญาณจากป่าช้าเข้ามาสถิตในร่าง เพื่อร่วมขบวนแห่ครัวตานและจุดบั้งไฟถวายเป็นพุทธบูชา การได้สวมบทบาทเป็นผีขนและเต้นรำหยอกล้อชาวบ้าน เชื่อว่าจะนำมาซึ่งความเป็นสิริมงคล ขจัดปัดเป่าสิ่งชั่วร้าย และเสริมสร้างรูปโฉมงดงามในชาติภพหน้า',
            "card-title-1": "สรงน้ำพระธาตุและแห่ครัวตาน",
            "card-desc-1": "ผีขนจะเต้นรำร่ายรำไปพร้อมกับขบวนเครื่องไทยทาน (ครัวตาน) และร่วมแห่บั้งไฟถวายบูชาพระธาตุวัดศรีหลวงแจ้ซ้อน",
            "card-title-2": "ความสิริมงคลแก่ผู้เล่น",
            "card-desc-2": "เชื่อว่าคนที่ไม่หล่อหรือมีตำหนิ หากมาแต่งตัวผีขนจะได้รับสิริมงคล ปลดเปลื้องทุกข์โศก และชาติหน้าจะมีรูปร่างหน้าตาดี",
            "card-title-3": "พิธีกรรมจากป่าช้าดั้งเดิม",
            "card-desc-3": "การอัญเชิญดวงวิญญาณในป่าช้าเพื่อให้มาร่วมสนุกและรับส่วนบุญส่วนกุศล สะท้อนความกตัญญูกตเวทิตาต่อบรรพบุรุษ",
            "comp-title": '<i class="fa-solid fa-code-compare gold-text"></i> ความแตกต่างที่งดงาม: ผีขน (แจ้ซ้อน) vs ผีตาโขน (เลย)',
            "comp-title-lanna": '<span class="marker gold"></span> ประเพณีผีขน (บ้านศรีหลวงแจ้ซ้อน ลำปาง)',
            "comp-lanna-time": '<strong>ช่วงเวลา:</strong> จัดในวันวิสาขบูชา (วันแปดเป็ง) ของทุกปี',
            "comp-lanna-purpose": '<strong>จุดประสงค์หลัก:</strong> ร่วมฉลองและสร้างความรื่นเริงในงานสรงน้ำพระธาตุวัดศรีหลวงแจ้ซ้อน และสรงน้ำพระตามประเพณี',
            "comp-lanna-costume": '<strong>การแต่งกาย:</strong> ชุดทำจากเศษผ้าเก่าหรือจีวรพระเก่า เน้นความ "รุงรังเหมือนมีขนปกคลุม" ตามชื่อผีขน',
            "comp-lanna-belief": '<strong>ความเชื่อดั้งเดิม:</strong> เชิญวิญญาณบรรพบุรุษมารับบุญกุศล และเปลี่ยนโชคชะตาของผู้สวมใส่',
            "comp-title-loei": '<span class="marker crimson"></span> ประเพณีผีตาโขน (ด่านซ้าย เลย)',
            "comp-loei-time": '<strong>ช่วงเวลา:</strong> จัดในงานบุญหลวง (บุญพระเวสและบุญบั้งไฟ) มักอยู่ในช่วงเดือนมิถุนายน',
            "comp-loei-purpose": '<strong>จุดประสงค์หลัก:</strong> การละเล่นเพื่อบูชาสิ่งศักดิ์สิทธิ์และฉลองการเสด็จกลับของพระเวสสันดร',
            "comp-loei-costume": '<strong>การแต่งกาย:</strong> หน้ากากทำจากหวดนึ่งข้าวเหนียวและทางมะพร้าวเพ้นท์สีสันสดใสชดช้อยสวยงาม',
            "comp-loei-belief": '<strong>ความเชื่อดั้งเดิม:</strong> เกี่ยวโยงกับตำนานพุทธประวัติเมื่อครั้งพระเวสสันดรเสด็จกลับเข้าเมือง',
            "costume-badge": "ความงดงามแห่งอัตลักษณ์",
            "costume-title": "ลักษณะเครื่องแต่งกายและหน้ากาก",
            "costume-desc": "ความสร้างสรรค์จากสิ่งของรอบตัว สรรค์สร้างศิลปะพื้นบ้านที่สะท้อนวิถีชีวิตและความขลัง",
            "costume-card-title-1": "หน้ากากผีขน",
            "costume-card-desc-1": "หน้ากากจะทำด้วยวัสดุธรรมชาติในท้องถิ่นหรือวัสดุเหลือใช้ นำมาประดับประดา วาดลวดลายดุดันแต่ยังคงความขี้เล่น เพื่อซ่อนใบหน้าของผู้เล่นและแสดงรูปลักษณ์ของวิญญาณบรรพบุรุษที่มาเยือน",
            "costume-card-title-2": "ชุดผ้าเก่าที่รุงรัง",
            "costume-card-desc-2": "ตัวชุดทำขึ้นจากการเย็บต่อกันของเศษผ้าเก่า หรือใช้เศษจีวรพระสงฆ์เก่าที่ชาวบ้านบริจาค นำมาร้อยต่อกันจนดูหนาและมีลักษณะรุ่ยร่ายรุงรังเหมือนสัตว์มีขน ซึ่งเป็นที่มาของคำว่า \"ผีขน\"",
            "costume-card-title-3": "กระดิ่งและอุปกรณ์เคาะ",
            "costume-card-desc-3": "ผู้เล่นจะแขวนกระดิ่ง โลหะ หรือกระบอกไม้ไผ่ไว้รอบตัว เพื่อสร้างเสียงดังกริ๊งกร๊างและโป๊กเป๊กในยามก้าวย่างและเต้นรำ ทำให้เกิดความคึกคักและส่งสัญญาณความสนุกสนานไปทั่วขบวนแห่",
            "gallery-badge": "คลังภาพประวัติศาสตร์",
            "gallery-title": "ภาพถ่ายประเพณีผีขนแจ้ซ้อน",
            "gallery-desc": "คลิกที่รูปภาพเพื่อเปิดรับชมรายละเอียดความประณีตของชุดและหน้ากากผีขนในมุมมองที่ใหญ่ขึ้น",
            "gallery-zoom": "ขยายรูปภาพ",
            "gallery-img-t-1": "หน้ากากผีขนดั้งเดิม",
            "gallery-img-d-1": "อัตลักษณ์ความงดงามของการสร้างสรรค์หน้ากากผีขนบ้านศรีหลวงแจ้ซ้อน",
            "gallery-img-t-2": "ความรื่นเริงในขบวนแห่",
            "gallery-img-d-2": "การแสดงความสนุกสนานและหยอกเย้าผู้มาร่วมสรงน้ำพระธาตุ",
            "gallery-img-t-3": "ศิลปะหน้าผีสะท้อนจิตวิญญาณ",
            "gallery-img-d-3": "ความละเมียดละไมของช่างพื้นบ้านในการวาดใบหน้าแสดงอารมณ์",
            "gallery-img-t-4": "กระเป๋าที่ระลึกอัตลักษณ์ผีขน",
            "gallery-img-d-4": "งานทำมือสร้างสรรค์โดยกลุ่มแม่บ้านและชุมชนเพื่อเพิ่มมูลค่าเศรษฐกิจท้องถิ่น",
            "gallery-img-t-5": "กิจกรรมการท่องเที่ยวเชิงสร้างสรรค์",
            "gallery-img-d-5": "นักท่องเที่ยวและชุมชนร่วมเรียนรู้วิธีการทำหน้ากากและสินค้าที่ระลึก",
            "gallery-img-t-6": "สินค้าชุมชนเพื่อการท่องเที่ยว",
            "gallery-img-d-6": "ต่อยอดศิลปวัฒนธรรมผีขนดั้งเดิมสู่ผลิตภัณฑ์ของฝากที่เป็นสากล",
            "event-badge": "การเดินทางและช่วงเวลาจัดงาน",
            "event-title": "ข้อมูลสำหรับผู้สนใจเข้าร่วมชมงาน",
            "event-lead": "หากคุณต้องการสัมผัสความขลังและวัฒนธรรมประเพณีดั้งเดิมนี้ด้วยตาตนเอง สามารถร่วมเดินทางมาท่องเที่ยวได้",
            "event-label-time": "ช่วงเวลาจัดงาน:",
            "event-val-time": "ทุกปีในวันวิสาขบูชา (วันแปดเป็ง เดือน 8 เหนือ) ช่วงเวลาประมาณเดือนพฤษภาคม",
            "event-label-loc": "สถานที่จัดงาน:",
            "event-val-loc": "วัดศรีหลวงแจ้ซ้อน ต.แจ้ซ้อน อ.เมืองปาน จ.ลำปาง",
            "event-label-rules": "ข้อปฏิบัติในการร่วมงาน:",
            "event-val-rules": "สามารถร่วมรำถวาย ถ่ายภาพ และสรงน้ำพระธาตุร่วมกับคนในพื้นที่ได้ด้วยกิริยาที่เคารพ",
            "map-title": "แผนที่ที่ตั้ง: วัดศรีหลวงแจ้ซ้อน",
            "map-btn": '<i class="fa-solid fa-location-arrow"></i> เปิดใน Google Maps',
            "footer-logo-main": '<span class="gold-text">เมืองปาน</span>ฮ่วมใจ',
            "footer-copy": "© 2026 โครงการเมืองปานฮ่วมใจ สืบสานผีขน ปั้นเศรษฐกิจการท่องเที่ยวชุมชน (ปีที่ 1)",
            "footer-info": "พัฒนาขึ้นเพื่อส่งเสริมการท่องเที่ยวเชิงวัฒนธรรมและร่วมอนุรักษ์อัตลักษณ์ล้านนา"
        },
        en: {
            "title": "Muang Pan Joint Project: Preserving Phi Khon, Building Community Tourism (Year 1)",
            "logo-main": '<span class="gold-text">Muang Pan</span> Joint Project: Preserving Phi Khon, Building Tourism Economy (Year 1)',
            "logo-author": "Dr. Sirikhwan Panyarian",
            "logo-univ": "Rajamangala University of Technology Lanna Lampang",
            "nav-home": "Home",
            "nav-video": "Legend Video",
            "nav-history": "History & Beliefs",
            "nav-costume": "Costumes",
            "nav-gallery": "Gallery",
            "nav-event": "Event Info",
            "hero-sub": "Muang Pan Joint Project",
            "hero-title": 'Preserving Phi Khon<br><span class="gold-glow">Building Community Tourism Economy (Year 1)</span>',
            "hero-desc": 'Preserving the legend of ancestral spirits participating in great merit-making. A bridge of faith for Ban Sri Luang Chae Son villagers in Mueang Pan District, Lampang, held annually on "Wan Paed Peng" (Visakha Bucha).',
            "hero-btn-play": '<i class="fa-solid fa-play"></i> Watch Legend Video',
            "hero-btn-study": "Study History & Beliefs",
            "video-badge": "Featured Video",
            "video-title": "Experience the Real Atmosphere in Motion",
            "video-desc": "Legend video and the local play of the Phi Khon tradition. Experience the joy blended with the unique sacredness of Chae Son locals.",
            "history-badge": "History & Beliefs",
            "history-title": 'Ancestral Spirits<br><span class="gold-text">Joining the Relic Bathing Ceremony</span>',
            "history-lead": '"Phi Khon" is not a scary ghost, but a symbol of gratitude and connection between the living and the deceased ancestral spirits.',
            "history-p1": 'According to beliefs passed down for over 100 years in Ban Sri Luang Chae Son, locals believe that deceased ancestors\' spirits return to join in the great merit-making on "Wan Paed Peng" (Full Moon of the 8th Lanna month, or Visakha Bucha Day), which is the bathing ceremony of Wat Sri Luang Chae Son\'s relics.',
            "history-p2": 'In the past, those wishing to dress as Phi Khon had to perform rituals in the cemetery to invite the ancestral spirits into their bodies, joining the Kruea Tan parade and lighting rockets as a Buddhist offering. Playing Phi Khon and dancing to tease villagers is believed to bring auspiciousness, ward off evil, and enhance one\'s appearance in the next life.',
            "card-title-1": "Relic Bathing & Kruea Tan Parade",
            "card-desc-1": "Phi Khon dance along with the parade of offerings (Kruea Tan) and join the rocket parade to worship Wat Sri Luang Chae Son's relics.",
            "card-title-2": "Blessings for the Dancers",
            "card-desc-2": "It is believed that those who are less attractive or have physical flaws will receive blessings, release grief, and gain good looks in the next life if they dress as Phi Khon.",
            "card-title-3": "Traditional Cemetery Ritual",
            "card-desc-3": "Inviting spirits from the cemetery to join the fun and receive merit, reflecting gratitude and devotion to ancestors.",
            "comp-title": '<i class="fa-solid fa-code-compare gold-text"></i> Beautiful Difference: Phi Khon (Chae Son) vs Phi Ta Khon (Loei)',
            "comp-title-lanna": '<span class="marker gold"></span> Phi Khon Tradition (Ban Sri Luang Chae Son, Lampang)',
            "comp-lanna-time": '<strong>Time:</strong> Held annually on Visakha Bucha Day (Wan Paed Peng)',
            "comp-lanna-purpose": '<strong>Primary Purpose:</strong> To celebrate and create joy during the bathing ceremony of Wat Sri Luang Chae Son\'s relics and traditional monk bathing.',
            "comp-lanna-costume": '<strong>Costume:</strong> Outfit made of old cloth scraps or old saffron robes, emphasizing a "messy, hair-covered look" matching the name "Phi Khon" (hairy ghost).',
            "comp-lanna-belief": '<strong>Traditional Beliefs:</strong> Invite ancestral spirits to receive merit and transform the wearer\'s destiny.',
            "comp-title-loei": '<span class="marker crimson"></span> Phi Ta Khon Tradition (Dan Sai, Loei)',
            "comp-loei-time": '<strong>Time:</strong> Held during Bun Luang festival (Bun Phawet & Rocket Festival), usually in June',
            "comp-loei-purpose": '<strong>Primary Purpose:</strong> Performance to worship sacred spirits and celebrate Prince Vessantara\'s return to the city.',
            "comp-loei-costume": '<strong>Costume:</strong> Mask made from sticky rice steamers and coconut leaves painted with bright, delicate colors.',
            "comp-loei-belief": '<strong>Traditional Beliefs:</strong> Linked to the Buddhist legend when Prince Vessantara returned to his city.',
            "costume-badge": "Beauty of Identity",
            "costume-title": "Costumes & Masks Characteristics",
            "costume-desc": "Creativity from everyday items, crafting folk art that reflects local way of life and sacredness.",
            "costume-card-title-1": "Phi Khon Mask",
            "costume-card-desc-1": "Masks are made of local natural materials or recycled items, decorated and painted with fierce yet playful patterns to hide the wearer's face and represent visiting ancestors' spirits.",
            "costume-card-title-2": "Messy Old Cloth Costume",
            "costume-card-desc-2": "The costume is made by sewing together old cloth scraps or donated old saffron robes. They are layered to look thick and shaggy, resembling a hairy creature, which gives rise to the name \"Phi Khon\".",
            "costume-card-title-3": "Bells & Percussion Devices",
            "costume-card-desc-3": "Players hang metal bells or bamboo cylinders around their bodies to make clanging and knocking sounds while walking and dancing, creating excitement and signaling joy throughout the parade.",
            "gallery-badge": "Historical Photo Archive",
            "gallery-title": "Phi Khon Chae Son Tradition Photos",
            "gallery-desc": "Click on images to open a larger view showcasing the exquisite details of Phi Khon costumes and masks.",
            "gallery-zoom": "Zoom Image",
            "gallery-img-t-1": "Traditional Phi Khon Mask",
            "gallery-img-d-1": "Beautiful identity of custom-made Phi Khon masks from Ban Sri Luang Chae Son.",
            "gallery-img-t-2": "Parade Festivities",
            "gallery-img-d-2": "Joyful performance and playful teasing of participants during the relic bathing ceremony.",
            "gallery-img-t-3": "Ghost Art Reflecting the Soul",
            "gallery-img-d-3": "Exquisite details painted by local craftsmen to express ghostly emotions on the masks.",
            "gallery-img-t-4": "Phi Khon Souvenir Bags",
            "gallery-img-d-4": "Handmade crafts created by housewives and community to boost local economic value.",
            "gallery-img-t-5": "Creative Tourism Activities",
            "gallery-img-d-5": "Tourists and locals learning together how to make masks and souvenir items.",
            "gallery-img-t-6": "Community Products for Tourism",
            "gallery-img-d-6": "Extending traditional Phi Khon art and culture into international souvenir products.",
            "event-badge": "Travel & Event Schedule",
            "event-title": "Information for Visitors",
            "event-lead": "If you wish to experience this sacred and traditional culture with your own eyes, you are welcome to visit.",
            "event-label-time": "Event Date:",
            "event-val-time": "Every year on Visakha Bucha Day (Wan Paed Peng Lanna), typically in May.",
            "event-label-loc": "Venue:",
            "event-val-loc": "Wat Sri Luang Chae Son, Chae Son, Mueang Pan, Lampang",
            "event-label-rules": "Code of Conduct:",
            "event-val-rules": "Feel free to dance in offering, take photos, and bathe the relic with locals in a respectful manner.",
            "map-title": "Location Map: Wat Sri Luang Chae Son",
            "map-btn": '<i class="fa-solid fa-location-arrow"></i> Open in Google Maps',
            "footer-logo-main": '<span class="gold-text">Muang Pan</span> Joint Project',
            "footer-copy": "© 2026 Muang Pan Joint Project: Preserving Phi Khon, Building Community Tourism (Year 1)",
            "footer-info": "Developed to promote cultural tourism and preserve Lanna identity."
        },
        zh: {
            "title": "门班联合项目：传承皮坤，构建社区旅游经济（第一年）",
            "logo-main": '<span class="gold-text">门班</span>联合项目：传承皮坤，构建社区旅游经济（第一年）',
            "logo-author": "诗丽宽·攀雅林 博士",
            "logo-univ": "兰纳皇家理工大学南邦分校",
            "nav-home": "首页",
            "nav-video": "传奇视频",
            "nav-history": "历史与信仰",
            "nav-costume": "传统服饰",
            "nav-gallery": "画廊相册",
            "nav-event": "活动信息",
            "hero-sub": "门班联合项目",
            "hero-title": '传承皮坤鬼脸<br><span class="gold-glow">构建社区旅游经济（第一年）</span>',
            "hero-desc": '传承祖先灵魂参与大功德的传说。南邦府门班县班斯里良才颂村民信仰的桥梁，每年在“八月满月日”（卫塞节）举行。',
            "hero-btn-play": '<i class="fa-solid fa-play"></i> 观看传奇视频',
            "hero-btn-study": "研究历史与信仰",
            "video-badge": "推荐视频",
            "video-title": "体验动态真实氛围",
            "video-desc": "皮坤传统的传奇视频和地方戏演出。体验融合了才颂当地人独特神圣感的欢乐。",
            "history-badge": "历史与信仰",
            "history-title": '祖先的灵魂<br><span class="gold-text">共同参与佛舍利浴佛仪式</span>',
            "history-lead": '“皮坤”并非可怕的鬼怪，而是生者与已故祖先灵魂之间感恩与联结的象征。',
            "history-p1": '根据班斯里良才颂传承了100多年的信仰，当地人认为已故祖先的灵魂会在“八月满月日”（兰纳历八月十五，即卫塞节）返回，参与在大善事——斯里良才颂寺佛舍利浴佛仪式。',
            "history-p2": '过去，想装扮成皮坤的人必须在墓地举行仪式，邀请祖先灵魂进入体内，加入Kruea Tan游行并点燃火箭作为佛教供品。扮演皮坤并跳舞逗弄村民被认为能带来吉祥、驱除邪恶，并能在来世改善个人的容貌。',
            "card-title-1": "佛舍利浴佛与供品游行",
            "card-desc-1": "皮坤随供品（Kruea Tan）游行队伍共舞，并加入火箭游行，以朝拜斯里良才颂寺的佛舍利。",
            "card-title-2": "给参与者的吉祥祝福",
            "card-desc-2": "相信容貌欠佳或有缺陷的人，如果装扮成皮坤，将获得祝福、释放悲伤，并在来世获得俊俏的容貌。",
            "card-title-3": "传统墓地仪式",
            "card-desc-3": "邀请墓地中的灵魂加入欢乐并接受功德，体现了对祖先的感恩与奉献。",
            "comp-title": '<i class="fa-solid fa-code-compare gold-text"></i> 美丽的差异：皮坤（才颂）vs 皮塔空（雷府）',
            "comp-title-lanna": '<span class="marker gold"></span> 皮坤传统（南邦府班斯里良才颂）',
            "comp-lanna-time": '<strong>举行时间：</strong> 每年卫塞节（八月满月日）举行',
            "comp-lanna-purpose": '<strong>主要目的：</strong> 在斯里良才颂寺佛舍利浴佛仪式 and 传统僧人浴佛期间进行庆祝并带来欢乐。',
            "comp-lanna-costume": '<strong>服饰特点：</strong> 由旧布料碎片或旧袈裟制成的服饰，强调“杂乱、毛发覆盖的外观”，与其名称“皮坤”（毛茸茸的鬼）相符。',
            "comp-lanna-belief": '<strong>传统信仰：</strong> 邀请祖先灵魂接受功德，并改变穿着者的命运。',
            "comp-title-loei": '<span class="marker crimson"></span> 皮塔空传统（雷府丹赛）',
            "comp-loei-time": '<strong>举行时间：</strong> 在Bun Luang节（Bun Phawet与火箭节）期间举行，通常在六月',
            "comp-loei-purpose": '<strong>主要目的：</strong> 祭祀神灵并庆祝毗湿奴王子归来的表演。',
            "comp-loei-costume": '<strong>服饰特点：</strong> 面具由糯米蒸笼和椰子树叶制成，涂有鲜艳精致的色彩。',
            "comp-loei-belief": '<strong>传统信仰：</strong> 与跨越边界回到他的城市的佛教传说相关联。',
            "costume-badge": "独特的文化标识",
            "costume-title": "传统服饰与面具特色",
            "costume-desc": "日常物品的创意，打造反映当地生活方式和神圣感的人民艺术。",
            "costume-card-title-1": "皮坤面具",
            "costume-card-desc-1": "面具由当地天然材料或回收物品制成，装饰并涂有凶猛而有趣的图案，以隐藏穿着者的面部，并代表来访的祖先灵魂。",
            "costume-card-title-2": "杂乱的旧布服饰",
            "costume-card-desc-2": "该服饰是通过缝合旧布料碎片或捐赠的旧袈裟制成的。它们层叠在一起，看起来厚实而蓬乱，像一个毛茸茸的生物，这就产生了“皮坤”这个名字。",
            "costume-card-title-3": "铃铛与打击乐器",
            "costume-card-desc-3": "参与者在身体周围挂金属铃铛或竹筒，在行走和跳舞时发出当啷声和敲击声，在整个游行过程中营造兴奋并传递欢乐信号。",
            "gallery-badge": "历史相册",
            "gallery-title": "皮坤才颂传统照片",
            "gallery-desc": "点击图片以打开更大的视图，展示皮坤服饰和面具的精致细节。",
            "gallery-zoom": "放大图片",
            "gallery-img-t-1": "传统皮坤面具",
            "gallery-img-d-1": "班斯里良才颂定制皮坤面具的精美特色。",
            "gallery-img-t-2": "游行盛况",
            "gallery-img-d-2": "在舍利浴佛仪式上给参与者带来欢乐和俏皮逗弄的表演。",
            "gallery-img-t-3": "反映灵魂的鬼怪艺术",
            "gallery-img-d-3": "当地工匠为在面具上表达鬼魂情感而绘制的精致细节。",
            "gallery-img-t-4": "皮坤特色纪念包",
            "gallery-img-d-4": "由主妇和社区创作的手工艺品，以提升当地经济价值。",
            "gallery-img-t-5": "创意旅游活动",
            "gallery-img-d-5": "游客和当地人共同学习如何制作面具和纪念品。",
            "gallery-img-t-6": "旅游社区商品",
            "gallery-img-d-6": "将传统皮坤艺术和文化推广到国际纪念品商品中。",
            "event-badge": "交通与活动日程",
            "event-title": "游客信息",
            "event-lead": "如果您希望亲眼体验这种神圣而传统的文化，欢迎光临。",
            "event-label-time": "活动日期：",
            "event-val-time": "每年卫塞节（兰纳历八月满月日），通常在五月。",
            "event-label-loc": "地点：",
            "event-val-loc": "南邦府门班县才颂镇斯里良才颂寺",
            "event-label-rules": "行为准则：",
            "event-val-rules": "欢迎以恭敬的方式与当地人一起跳舞供奉、拍照以及为佛舍利沐浴。",
            "map-title": "位置地图：斯里良才颂寺",
            "map-btn": '<i class="fa-solid fa-location-arrow"></i> 在谷歌地图中打开',
            "footer-logo-main": '<span class="gold-text">门班</span>联合',
            "footer-copy": "© 2026 门班联合项目：传承皮坤，构建社区旅游经济（第一年）",
            "footer-info": "旨在促进文化旅游并维护兰纳特征。"
        }
    };

    function setLanguage(lang) {
        // Toggle active class on lang buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Set document title
        if (translations[lang] && translations[lang]['title']) {
            document.title = translations[lang]['title'];
        }

        // Translate text elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Translate HTML elements
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
        
        // Save preferred language
        localStorage.setItem('preferredLang', lang);
    }

    // Attach click listeners to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Load saved language or default to 'th'
    const savedLang = localStorage.getItem('preferredLang') || 'th';
    setLanguage(savedLang);
});
