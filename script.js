// ===== DRIVEREADY — UTILITY SCRIPTS =====
// Auth pages, Dashboard interactions, Animations

(function () {
    'use strict';

    // ---- Helper: run after DOM is ready ----
    // Since scripts are at bottom of <body>, DOM is always parsed already.
    // This helper runs fn immediately (DOM ready) but gracefully handles
    // edge cases where the script might be moved to <head>.
    function onReady(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fn);
        } else {
            fn();
        }
    }

    // ---- Password Toggle ----
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', function () {
            const wrapper = this.closest('.input-wrapper');
            const input = wrapper ? wrapper.querySelector('input') : null;
            if (input) {
                const isText = input.type === 'text';
                input.type = isText ? 'password' : 'text';
                const icon = this.querySelector('i');
                if (icon) icon.className = isText ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
            }
        });
    });

    // ---- Auth Page Theme Toggle ----
    document.querySelectorAll('.dark-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const html = document.documentElement;
            const isDark = html.classList.toggle('dark');
            localStorage.setItem('dr-dark', isDark ? '1' : '0');
            const icon = btn.querySelector('i');
            if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        });
    });

    // ---- Auth Page RTL Toggle ----
    document.querySelectorAll('.rtl-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const html = document.documentElement;
            const isRTL = html.getAttribute('dir') === 'rtl';
            const newDir = isRTL ? 'ltr' : 'rtl';
            html.setAttribute('dir', newDir);
            localStorage.setItem('dr-rtl', isRTL ? '0' : '1');
            // Update button label text directly (button IS the text node)
            btn.childNodes.forEach(n => {
                if (n.nodeType === Node.TEXT_NODE) n.textContent = newDir.toUpperCase();
            });
            if (!btn.childNodes.length || [...btn.childNodes].every(n => n.nodeType !== Node.TEXT_NODE)) {
                btn.textContent = newDir.toUpperCase();
            }
        });
    });

    // ---- Restore Settings ----
    (function restoreSettings() {
        const html = document.documentElement;

        // Dark mode
        const darkPref = localStorage.getItem('dr-dark');
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (darkPref === '1' || (darkPref === null && systemDark)) {
            html.classList.add('dark');
            document.querySelectorAll('.dark-toggle i').forEach(i =>
                i.className = 'fas fa-sun');
        }

        // RTL — set dir AND sync all .rtl-toggle button labels
        if (localStorage.getItem('dr-rtl') === '1') {
            html.setAttribute('dir', 'rtl');
            document.querySelectorAll('.rtl-toggle').forEach(btn => {
                btn.textContent = 'RTL';
            });
        }
    })();

    // ---- Scroll-triggered Animations ----
    onReady(() => {
        const elements = document.querySelectorAll('.animate-on-scroll, .zoom-in, .slide-left, .slide-right');

        if (elements.length) {
            const animObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        animObserver.unobserve(entry.target); // fire once
                    }
                });
            }, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

            elements.forEach(el => animObserver.observe(el));
        }

        // NOTE: FAQ accordion is handled by components.js initFAQ() — do NOT duplicate here.

        // ---- Navbar Scroll Shadow ----
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll(); // run once on load
        }

        // ---- Broken Image Fallback ----
        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('error', function () {
                if (!this.dataset.fallback) {
                    this.dataset.fallback = '1';
                    this.style.background = 'linear-gradient(135deg, #EEF3FF 0%, #C7D9FF 100%)';
                    this.style.minHeight = '120px';
                }
            });
        });
    });

    // ---- Counter Animation ----
    window.animateCounters = function () {
        document.querySelectorAll('.counter-num').forEach(el => {
            const target = parseInt(el.dataset.target, 10);
            if (isNaN(target)) return;
            let start = 0;
            const duration = 1600;
            const step = (timestamp) => {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(eased * target).toLocaleString();
                if (progress < 1) requestAnimationFrame(step);
                else el.textContent = target.toLocaleString();
            };
            requestAnimationFrame(step);
        });
    };

    // Trigger counters when scrolled into view
    onReady(() => {
        const counters = document.querySelectorAll('.counter-num');
        if (!counters.length) return;
        let triggered = false;
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting && !triggered) {
                    triggered = true;
                    window.animateCounters();
                    obs.disconnect();
                }
            });
        }, { threshold: 0.3 });
        counters.forEach(c => obs.observe(c));
    });

})();

// ===== DASHBOARD SCRIPTS =====

// Dashboard Theme Toggle
function toggleDashTheme() {
    const html = document.documentElement;
    const isDark = html.classList.toggle('dark');
    localStorage.setItem('dr-dark', isDark ? '1' : '0');
    const icon = document.getElementById('dash-theme-icon');
    if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

// Dashboard RTL Toggle
function toggleDashDir() {
    const html = document.documentElement;
    const isRTL = html.getAttribute('dir') === 'rtl';
    const newDir = isRTL ? 'ltr' : 'rtl';
    html.setAttribute('dir', newDir);
    localStorage.setItem('dr-rtl', isRTL ? '0' : '1');
    const btn = document.getElementById('dash-dir-btn');
    if (btn) btn.textContent = newDir.toUpperCase();
}

// Restore dashboard settings on load
(function () {
    const html = document.documentElement;
    const darkPref = localStorage.getItem('dr-dark');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (darkPref === '1' || (darkPref === null && systemDark)) {
        html.classList.add('dark');
        const icon = document.getElementById('dash-theme-icon');
        if (icon) icon.className = 'fas fa-sun';
    }
    if (localStorage.getItem('dr-rtl') === '1') {
        html.setAttribute('dir', 'rtl');
        const btn = document.getElementById('dash-dir-btn');
        if (btn) btn.textContent = 'RTL';
    }
})();

// Notification Panel toggle
function toggleNotifPanel() {
    const panel = document.getElementById('notif-panel');
    if (panel) panel.classList.toggle('open');
}

// Close notification panel on outside click
document.addEventListener('click', e => {
    const panel = document.getElementById('notif-panel');
    const bell = document.getElementById('notif-bell-btn');
    if (panel && !panel.contains(e.target) && bell && !bell.contains(e.target)) {
        panel.classList.remove('open');
    }
});

// Mobile Drawer
function openMobileDrawer() {
    document.getElementById('dash-mobile-drawer')?.classList.add('open');
    document.getElementById('dash-drawer-overlay')?.classList.add('open');
}

function closeMobileDrawer() {
    document.getElementById('dash-mobile-drawer')?.classList.remove('open');
    document.getElementById('dash-drawer-overlay')?.classList.remove('open');
}

// Dashboard Tab Navigation
function showDashTab(tabId, clickedEl) {
    // Hide all tabs
    document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
    // Remove active from all sidebar nav links
    document.querySelectorAll('.sidebar-link[data-tab]').forEach(l => l.classList.remove('active'));
    // Show selected tab
    const tab = document.getElementById(tabId);
    if (tab) tab.classList.add('active');
    // Mark clicked link as active (covers both desktop sidebar + mobile drawer)
    document.querySelectorAll(`.sidebar-link[data-tab="${tabId}"]`).forEach(l => l.classList.add('active'));
    // Close mobile drawer
    closeMobileDrawer();
    // Scroll main area to top
    const main = document.querySelector('.dash-main');
    if (main) main.scrollTop = 0;
}

// Lesson slot selection
function selectSlot(el) {
    if (el.classList.contains('booked')) return;
    el.closest('.slot-grid')?.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
}

// Booking form submit
function submitBooking(e) {
    e.preventDefault();
    const btn = e.submitter || e.target.querySelector('[type="submit"]');
    if (btn) {
        const orig = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Lesson Booked!';
            btn.style.background = 'var(--success)';
            btn.style.borderColor = 'var(--success)';
            setTimeout(() => {
                btn.innerHTML = orig;
                btn.disabled = false;
                btn.style.background = '';
                btn.style.borderColor = '';
                showDashTab('tab-bookings', document.querySelector('[data-tab="tab-bookings"]'));
            }, 2200);
        }, 1000);
    }
}
