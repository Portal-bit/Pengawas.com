/* ==========================================================================
   SCRIPT JS - OFFICIAL PORTAL PENGAWAS SEKOLAH KOTA SABANG
   Fokus: Kinerja Tinggi, Animasi Halus, & Interaksi Premium
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. UTILITY: SELECTORS ---
    const loader = document.getElementById('loader-wrapper');
    const navbar = document.getElementById('mainNavbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const overlay = document.getElementById('mainOverlay');
    const themeToggle = document.getElementById('theme-toggle');
    const backToTop = document.getElementById('backToTop');

    // --- 2. LOADING SCREEN SYSTEM ---
    // Menghilangkan loader setelah halaman benar-benar siap
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => { loader.style.display = 'none'; }, 600);
            }
        }, 1000);
    });

    // --- 3. SCROLL MONITORING (Navbar, Progress Bar, Back to Top) ---
    const handleScroll = () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;

        // Sticky Navbar & Shrink
        if (winScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Progress Bar
        if (scrollProgress) scrollProgress.style.width = scrolled + "%";

        // Back to Top Button visibility
        if (backToTop) {
            if (winScroll > 500) {
                backToTop.style.display = "flex";
                setTimeout(() => { backToTop.style.opacity = "1"; }, 10);
            } else {
                backToTop.style.opacity = "0";
                setTimeout(() => { if(backToTop.style.opacity === "0") backToTop.style.display = "none"; }, 300);
            }
        }

        // Jalankan animasi counter & reveal saat scroll
        revealOnScroll();
        if (winScroll > 100 && !countStarted) animateCounter();
    };

    window.addEventListener('scroll', handleScroll);

    // --- 4. MOBILE NAVIGATION & OVERLAY ---
    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    };

    if (hamburger) hamburger.addEventListener('click', toggleMenu);
    if (overlay) overlay.addEventListener('click', toggleMenu);

    // Menutup menu saat klik link (Mobile UX)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) toggleMenu();
        });
    });

    // --- 5. ACCORDION SYSTEM (Tugas & Fungsi / FAQ) ---
    // Menggunakan teknikscrollHeight agar animasi buka-tutup mulus
    const setupAccordion = (selector) => {
        const items = document.querySelectorAll(selector);
        items.forEach(item => {
            const header = item.querySelector('.accordion-header') || item.querySelector('.faq-question');
            const body = item.querySelector('.accordion-body') || item.querySelector('.faq-answer');
            
            if (header && body) {
                header.addEventListener('click', () => {
                    const isOpen = item.classList.contains('active');
                    
                    // Tutup yang lain (Mode Exclusive)
                    items.forEach(other => {
                        other.classList.remove('active');
                        const otherBody = other.querySelector('.accordion-body') || other.querySelector('.faq-answer');
                        if (otherBody) otherBody.style.maxHeight = null;
                    });

                    // Buka yang diklik
                    if (!isOpen) {
                        item.classList.add('active');
                        body.style.maxHeight = body.scrollHeight + "px";
                    }
                });
            }
        });
    };

    setupAccordion('.accordion-item');
    setupAccordion('.faq-item');

    // --- 6. SCROLL REVEAL ANIMATION ---
    const revealItems = document.querySelectorAll('.reveal-item, .glass-card, .school-card, .section-header');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.9;
        revealItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            if (itemTop < triggerBottom) {
                item.classList.add('active');
            }
        });
    };

    // --- 7. COUNTER STATISTIC ANIMATION ---
    let countStarted = false;
    const animateCounter = () => {
        const counters = document.querySelectorAll('.stat-num');
        const speed = 200;

        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const updateCount = () => {
                const count = +counter.innerText;
                const inc = target / speed;
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
        countStarted = true;
    };

    // --- 8. DARK MODE SYSTEM ---
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.classList.remove('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    };

    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-theme');
            const theme = isDark ? 'dark' : 'light';
            localStorage.setItem('theme', theme);
            applyTheme(theme);
        });
    }

    // --- 9. SMOOTH SCROLL ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80; // Sesuaikan dengan tinggi navbar
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = target.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Inisialisasi awal
    handleScroll();
});