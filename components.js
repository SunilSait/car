// ===== DRIVEREADY — SHARED COMPONENTS =====
// Car Driving School — Navbar + Footer injection

(function () {
    'use strict';

    // --- Configuration ---
    const BRAND_NAME = 'DriveReady';
    const CURRENT_YEAR = new Date().getFullYear();
    const PHONE = '+1 (555) 247-8900';
    const EMAIL = 'hello@driveready.com';
    const ADDRESS = '142 Motorway Lane, Westfield District';

    const NAV_LINKS = [
        { label: 'Home', href: 'index.html' },
        { label: 'Home 2', href: 'home2.html' },
        { label: 'About', href: 'about.html' },
        { label: 'Services', href: 'services.html' },
        { label: 'Instructors', href: 'instructors.html' },
        { label: 'License Process', href: 'license-process.html' },
        { label: 'Pricing', href: 'pricing.html' },
        { label: 'Contact', href: 'contact.html' },
    ];

    const FOOTER_QUICK_LINKS = [
        { label: 'Home', href: 'index.html' },
        { label: 'Home 2', href: 'home2.html' },
        { label: 'About Us', href: 'about.html' },
        { label: 'Services', href: 'services.html' },
        { label: 'Pricing', href: 'pricing.html' },
        { label: 'License Process', href: 'license-process.html' },
        { label: 'Contact', href: 'contact.html' },
    ];

    const FOOTER_STUDENT_LINKS = [
        { label: 'Sign In', href: 'login.html' },
        { label: 'Register', href: 'signup.html' },
        { label: 'Dashboard', href: 'dashboard.html' },
        { label: 'Coming Soon', href: 'coming-soon.html' },
        { label: '404 Page', href: '404.html' },
        { label: 'FAQ', href: 'about.html#faq' },
        { label: 'Privacy Policy', href: '#' },
    ];

    const SOCIAL_LINKS = [
        { icon: 'fab fa-facebook-f', href: '#', label: 'Facebook' },
        { icon: 'fab fa-instagram', href: '#', label: 'Instagram' },
        { icon: 'fab fa-youtube', href: '#', label: 'YouTube' },
        { icon: 'fab fa-tiktok', href: '#', label: 'TikTok' },
    ];

    // --- Logo SVG (Steering Wheel) ---
    const LOGO_SVG = `<svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="50" cy="50" r="46" stroke="var(--logo-primary)" stroke-width="5" fill="none"/>
        <circle cx="50" cy="50" r="10" fill="var(--logo-primary)"/>
        <line x1="50" y1="40" x2="50" y2="10" stroke="var(--logo-primary)" stroke-width="5" stroke-linecap="round"/>
        <line x1="50" y1="60" x2="25" y2="83" stroke="var(--logo-primary)" stroke-width="5" stroke-linecap="round"/>
        <line x1="50" y1="60" x2="75" y2="83" stroke="var(--logo-primary)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="50" r="26" stroke="var(--logo-primary)" stroke-width="3" fill="none" stroke-opacity="0.35"/>
    </svg>`;

    const LOGO_SVG_DARK_BG = `<svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="50" cy="50" r="46" stroke="#4D8FFF" stroke-width="5" fill="none"/>
        <circle cx="50" cy="50" r="10" fill="#4D8FFF"/>
        <line x1="50" y1="40" x2="50" y2="10" stroke="#4D8FFF" stroke-width="5" stroke-linecap="round"/>
        <line x1="50" y1="60" x2="25" y2="83" stroke="#4D8FFF" stroke-width="5" stroke-linecap="round"/>
        <line x1="50" y1="60" x2="75" y2="83" stroke="#4D8FFF" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="50" r="26" stroke="#4D8FFF" stroke-width="3" fill="none" stroke-opacity="0.35"/>
    </svg>`;

    // --- Get current page ---
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // --- Render Navbar ---
    function renderNavbar() {
        const navLinksHTML = NAV_LINKS.map(link => {
            const isActive = link.href === currentPage ||
                (currentPage === '' && link.href === 'index.html');
            return `<a href="${link.href}" class="nav-link${isActive ? ' active' : ''}">${link.label}</a>`;
        }).join('');

        const navMobileLinksHTML = NAV_LINKS.map(link => {
            const isActive = link.href === currentPage ||
                (currentPage === '' && link.href === 'index.html');
            return `<a href="${link.href}" class="nav-mobile-link${isActive ? ' active' : ''}">
                ${link.label}
            </a>`;
        }).join('');

        const navbarHTML = `
        <nav class="navbar" id="main-navbar" role="navigation" aria-label="Main navigation">
            <div class="nav-container">
                <a href="index.html" class="nav-logo" aria-label="${BRAND_NAME} Home">
                    ${LOGO_SVG}
                    <span class="nav-logo-text">Drive<span>Ready</span></span>
                </a>

                <div class="nav-links" id="nav-links-desktop">
                    ${navLinksHTML}
                </div>

                <div class="nav-actions">
                    <button class="nav-icon-btn" id="nav-theme-btn" onclick="toggleTheme()" aria-label="Toggle dark mode" title="Toggle dark mode">
                        <i class="fas fa-moon nav-theme-icon"></i>
                    </button>
                    <button class="nav-icon-btn nav-rtl-btn" id="nav-rtl-btn" onclick="toggleRTL()" aria-label="Toggle RTL" title="Toggle RTL/LTR" style="font-size:0.68rem;font-weight:800;">LTR</button>
                    <a href="login.html" class="btn btn-ghost btn-sm" id="nav-signin-btn">Sign In</a>
                    <a href="dashboard.html" class="btn btn-primary btn-sm btn-shine" id="nav-book-btn">Dashboard</a>
                    <button class="nav-hamburger" id="nav-hamburger" onclick="toggleMobileNav()" aria-label="Toggle menu">
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </div>
        </nav>

        <div class="nav-mobile" id="nav-mobile">
            <div id="nav-mobile-links">
                ${navMobileLinksHTML}
            </div>
            <div class="nav-mobile-actions">
                <a href="login.html" class="btn btn-ghost btn-full" style="margin-bottom:8px;">Sign In</a>
                <a href="dashboard.html" class="btn btn-primary btn-full btn-shine" style="margin-bottom:16px;">Dashboard</a>
                
                <div class="nav-mobile-toggles">
                    <button class="nav-icon-btn nav-rtl-btn" onclick="toggleRTL()" aria-label="Toggle RTL" title="Toggle RTL/LTR" style="font-size:0.68rem;font-weight:800;">LTR</button>
                    <button class="nav-icon-btn" onclick="toggleTheme()" aria-label="Toggle dark mode" title="Toggle dark mode">
                        <i class="fas fa-moon nav-theme-icon"></i>
                    </button>
                </div>
            </div>
        </div>`;

        const placeholder = document.getElementById('navbar-placeholder');
        if (placeholder) {
            placeholder.innerHTML = navbarHTML;
        } else {
            const div = document.createElement('div');
            div.innerHTML = navbarHTML;
            document.body.insertBefore(div.firstElementChild, document.body.firstChild);
            document.body.insertBefore(div.firstElementChild, document.body.firstChild);
        }

        // Scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('main-navbar');
            if (navbar) {
                navbar.classList.toggle('scrolled', window.scrollY > 20);
            }
        });
    }

    // --- Render Footer ---
    function renderFooter() {
        const quickLinksHTML = FOOTER_QUICK_LINKS.map(l =>
            `<li><a href="${l.href}">${l.label}</a></li>`).join('');

        const studentLinksHTML = FOOTER_STUDENT_LINKS.map(l =>
            `<li><a href="${l.href}">${l.label}</a></li>`).join('');

        const socialHTML = SOCIAL_LINKS.map(s =>
            `<a href="${s.href}" aria-label="${s.label}"><i class="${s.icon}"></i></a>`).join('');

        const footerHTML = `
        <footer class="footer" role="contentinfo">
            <div class="footer-container">
                <div class="footer-grid">
                    <div class="footer-brand">
                        <a href="index.html" class="nav-logo" style="margin-bottom:12px;">
                            ${LOGO_SVG_DARK_BG}
                            <span style="font-family:'Plus Jakarta Sans',sans-serif;font-size:1.15rem;font-weight:800;color:#fff;letter-spacing:-0.03em;">Drive<span style="color:#4D8FFF;">Ready</span></span>
                        </a>
                        <p>Your trusted partner on the road to a driver's license. Professional instruction, flexible scheduling, and guaranteed confidence behind the wheel.</p>
                        <div class="footer-social">${socialHTML}</div>
                    </div>

                    <div class="footer-col">
                        <h4>Quick Links</h4>
                        <ul>${quickLinksHTML}</ul>
                    </div>

                    <div class="footer-col">
                        <h4>Support</h4>
                        <ul>${studentLinksHTML}</ul>
                    </div>

                    <div class="footer-newsletter-card">
                        <div class="newsletter-title-wrap">
                            <span class="newsletter-dot"></span>
                            <h4>Stay Updated</h4>
                        </div>
                        <p>Get exclusive updates, driving tips & session alerts.</p>
                        <form class="footer-newsletter-form" onsubmit="event.preventDefault(); alert('Subscribed!');">
                            <input type="email" placeholder="Your email address" required class="newsletter-input">
                            <button type="submit" class="btn btn-primary btn-shine btn-full" style="padding:10px 16px;text-transform:uppercase;font-size:0.78rem;letter-spacing:0.06em;font-weight:700;">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div class="footer-bottom">
                    <p>© ${CURRENT_YEAR} ${BRAND_NAME} Driving School. All rights reserved.</p>
                    <div class="footer-bottom-info">
                        <a href="tel:+15552478900"><i class="fas fa-phone-alt" style="margin-right:5px;color:#4D8FFF;"></i> ${PHONE}</a>
                        <span class="divider">|</span>
                        <a href="#">Privacy</a>
                        <span class="divider">|</span>
                        <a href="#">Terms</a>
                    </div>
                </div>
            </div>
            <!-- Back to top button -->
            <button onclick="window.scrollTo({top:0, behavior:'smooth'})" class="back-to-top-btn" id="back-to-top-btn" aria-label="Back to top" title="Back to top">
                <i class="fas fa-chevron-up"></i>
            </button>
        </footer>`;

        const placeholder = document.getElementById('footer-placeholder');
        if (placeholder) {
            placeholder.innerHTML = footerHTML;
        } else {
            document.body.insertAdjacentHTML('beforeend', footerHTML);
        }

        // Initialize back to top button behavior
        const backToTopBtn = document.getElementById('back-to-top-btn');
        if (backToTopBtn) {
            window.addEventListener('scroll', () => {
                backToTopBtn.classList.toggle('visible', window.scrollY > 300);
            });
        }
    }

    // --- Initialize ---
    document.addEventListener('DOMContentLoaded', () => {
        renderNavbar();
        renderFooter();
        restoreSettings();
        initAnimations();
        initFAQ();
    });

    // --- Theme Toggle ---
    window.toggleTheme = function () {
        const html = document.documentElement;
        const isDark = html.classList.toggle('dark');
        localStorage.setItem('dr-dark', isDark ? '1' : '0');
        updateThemeIcon(isDark);
        updateRTLLabel();
    };

    function updateThemeIcon(isDark) {
        const icons = document.querySelectorAll('.nav-theme-icon');
        icons.forEach(i => {
            i.className = isDark ? 'fas fa-sun nav-theme-icon' : 'fas fa-moon nav-theme-icon';
        });
    }

    // --- RTL Toggle ---
    window.toggleRTL = function () {
        const html = document.documentElement;
        const isRTL = html.getAttribute('dir') === 'rtl';
        html.setAttribute('dir', isRTL ? 'ltr' : 'rtl');
        localStorage.setItem('dr-rtl', isRTL ? '0' : '1');
        updateRTLLabel();
    };

    function updateRTLLabel() {
        const btns = document.querySelectorAll('.nav-rtl-btn');
        const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
        btns.forEach(b => b.textContent = isRTL ? 'RTL' : 'LTR');
    }

    // --- Restore settings ---
    function restoreSettings() {
        const html = document.documentElement;
        const darkPref = localStorage.getItem('dr-dark');
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (darkPref === '1' || (darkPref === null && systemDark)) {
            html.classList.add('dark');
        }
        if (localStorage.getItem('dr-rtl') === '1') {
            html.setAttribute('dir', 'rtl');
        }
        updateThemeIcon(html.classList.contains('dark'));
        updateRTLLabel();
    }

    // --- Mobile Nav Toggle ---
    window.toggleMobileNav = function () {
        const mobileNav = document.getElementById('nav-mobile');
        const hamburger = document.getElementById('nav-hamburger');
        if (mobileNav && hamburger) {
            mobileNav.classList.toggle('open');
            hamburger.classList.toggle('open');
        }
    };

    // --- Scroll Animations ---
    function initAnimations() {
        const elements = document.querySelectorAll('.animate-on-scroll, .zoom-in, .slide-left, .slide-right');
        if (!elements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

        elements.forEach(el => observer.observe(el));
    }

    // --- FAQ Accordion ---
    function initFAQ() {
        document.querySelectorAll('.faq-question').forEach(q => {
            q.addEventListener('click', () => {
                const item = q.closest('.faq-item');
                const isOpen = item.classList.contains('open');
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
                if (!isOpen) item.classList.add('open');
            });
        });
    }

})();
