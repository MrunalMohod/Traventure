// Shared Navbar Component
// Usage: Add <div id="navbar-placeholder"></div> and <script src="js/navbar.js"></script>

function injectNavbar() {
    const placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;

    // determine active page
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'home.html';

    // Customize style based on page
    let navStyle = 'position: sticky; top: 0; z-index: 1000; background: rgba(255,255,255,0.9); backdrop-filter: blur(10px); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);';

    // Home Page Special Styling (Transparent Overlay)
    if (page === 'home.html' || path === '/') {
        navStyle = 'position: absolute; top: 0; left: 0; width: 100%; z-index: 1000; background: transparent; transition: background 0.3s;';
    }

    const navHTML = `
    <nav class="navbar" id="navbar" style="${navStyle}">
        <div class="container flex-between">
            <div class="flex-center" style="gap: 2rem;">
                <a href="home.html" class="logo" style="font-size: 1.5rem; font-weight: 800; color: #0f172a;">
                    Tra<span class="text-accent">venture</span>
                </a>
                <div class="nav-links">
                    <a href="home.html" class="nav-link ${page === 'home.html' ? 'active' : ''}" data-i18n="nav.home">Home</a>
                    <a href="packages.html" class="nav-link ${page.includes('package') ? 'active' : ''}" data-i18n="nav.packages">Packages</a>
                    <a href="transport.html" class="nav-link ${page === 'transport.html' ? 'active' : ''}" data-i18n="nav.transport">Transport</a>
                    <a href="incity-travel.html" class="nav-link ${page === 'incity-travel.html' ? 'active' : ''}" data-i18n="nav.incity">In-City Travel</a>
                    <a href="planner.html" class="nav-link ${page === 'planner.html' ? 'active' : ''}"><i class="fa-solid fa-wand-magic-sparkles text-accent"></i> <span data-i18n="nav.planner">AI Planner</span></a>
                </div>
            </div>

            <!-- User Actions -->
            <div class="user-actions">
                <div class="lang-selector" style="position: relative;" onclick="toggleLangMenu()">
                    <i class="fa-solid fa-globe"></i> <span id="currentLang">EN</span>
                    <div id="langDropdown" style="
                        display: none; 
                        position: absolute; 
                        top: 100%; 
                        right: 0; 
                        background: white; 
                        border-radius: 8px; 
                        box-shadow: 0 4px 12px rgba(0,0,0,0.1); 
                        padding: 0.5rem; 
                        min-width: 120px;
                        z-index: 1001;
                    ">
                        <div onclick="changeLanguage('en')" style="padding: 0.5rem; cursor: pointer; hover:bg-gray-100;">English</div>
                        <div onclick="changeLanguage('hi')" style="padding: 0.5rem; cursor: pointer;">हिन्दी (Hindi)</div>
                        <div onclick="changeLanguage('es')" style="padding: 0.5rem; cursor: pointer;">Español</div>
                        <div onclick="changeLanguage('fr')" style="padding: 0.5rem; cursor: pointer;">Français</div>
                    </div>
                </div>
                <div style="width: 1px; height: 24px; background: rgba(0,0,0,0.1);"></div>
                <div class="user-menu" id="userMenuContainer">
                    <!-- Default State (Login) -->
                    <a href="login.html" class="btn btn-primary btn-sm" id="authBtn" data-i18n="nav.login">Login</a>
                    
                    <!-- Auth State (Hidden by default) -->
                    <div class="avatar-trigger" id="avatarTrigger" style="display: none;" onclick="toggleUserDrawer()">
                        <div class="avatar-container">
                            <span id="navbarUserInitial">U</span>
                            <img id="navbarUserAvatar" src="" class="avatar-img" style="display:none;">
                        </div>
                        <i class="fa-solid fa-chevron-down trigger-chevron"></i>
                    </div>
                </div>
            </div>

            <button class="mobile-menu-btn" onclick="alert('Mobile menu coming soon!')"><i class="fa-solid fa-bars"></i></button>
        </div>
    </nav>
    `;

    placeholder.innerHTML = navHTML;
    injectDrawer();
    checkAuthStatus();
}

function injectDrawer() {
    if (document.getElementById('profileDrawer')) return;

    const drawerHTML = `
    <!-- Drawer Overlay -->
    <div class="drawer-overlay" id="drawerOverlay" onclick="toggleUserDrawer()"></div>
    <div class="profile-drawer" id="profileDrawer">
        <!-- Header -->
        <div class="drawer-header">
            <div class="drawer-user-info">
                <span class="drawer-name" id="drawerName">Guest</span>
                <span class="drawer-email" id="drawerEmail">Please login</span>
            </div>
            <button class="close-btn" onclick="toggleUserDrawer()"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <!-- Actions -->
        <div class="drawer-content">
            <a href="profile.html" class="drawer-item"><i class="fa-regular fa-user"></i> My Profile</a>
            <a href="profile.html#bookings" class="drawer-item"><i class="fa-solid fa-suitcase-rolling"></i> My Bookings</a>
            <a href="profile.html#plans" class="drawer-item"><i class="fa-solid fa-map"></i> My AI Plans</a>
            <div class="drawer-item item-logout" onclick="handleLogout()" style="margin-top:2rem; cursor:pointer;">
                <i class="fa-solid fa-power-off"></i> Logout
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', drawerHTML);
}

// Global Functions for Interaction
window.toggleUserDrawer = function () {
    const drawer = document.getElementById('profileDrawer');
    const overlay = document.getElementById('drawerOverlay');
    if (drawer && overlay) {
        drawer.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

window.handleLogout = function () {
    localStorage.removeItem('traventure_user');
    window.location.href = 'login.html';
}

// --- LANGUAGE LOGIC ---
window.toggleLangMenu = function () {
    const menu = document.getElementById('langDropdown');

    // Improved Toggle Logic
    if (menu.style.display === 'none' || menu.style.display === '') {
        menu.style.display = 'block';
    } else {
        menu.style.display = 'none';
    }
}

window.changeLanguage = function (lang) {
    localStorage.setItem('traventure_lang', lang);
    updateLanguage(lang);
    document.getElementById('langDropdown').style.display = 'none'; // Close menu
}

function updateLanguage(lang) {
    // 1. Update Current Lang Text
    const label = { en: 'EN', hi: 'HI', es: 'ES', fr: 'FR' };
    document.getElementById('currentLang').textContent = label[lang] || 'EN';

    // 2. Update Content
    // Ensure translations are loaded (checked via global variable)
    if (window.translations && window.translations[lang]) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (window.translations[lang][key]) {
                // If it's an input/placeholder
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = window.translations[lang][key];
                } else {
                    el.textContent = window.translations[lang][key];
                }
            }
        });
    }
}

// Init Language on Load
setTimeout(() => { // Small delay to ensure translations.js is loaded
    const savedLang = localStorage.getItem('traventure_lang') || 'en';
    updateLanguage(savedLang);
}, 100);

function checkAuthStatus() {
    // Basic check - reading directly to avoid dependency issues for now
    // In a real app we'd use the auth.js module, but for file:// compatibility this is safer
    const userStr = localStorage.getItem('traventure_user');
    if (userStr) {
        try {
            const user = JSON.parse(userStr);
            document.getElementById('authBtn').style.display = 'none';
            document.getElementById('avatarTrigger').style.display = 'flex';

            // Update Navbar Avatar
            document.getElementById('navbarUserInitial').textContent = user.name.charAt(0).toUpperCase();
            if (user.avatar && !user.avatar.includes('ui-avatars')) {
                const img = document.getElementById('navbarUserAvatar');
                img.src = user.avatar;
                img.style.display = 'block';
                document.getElementById('navbarUserInitial').style.display = 'none';
            }

            // Update Drawer Info
            setTimeout(() => {
                document.getElementById('drawerName').textContent = user.name;
                document.getElementById('drawerEmail').textContent = user.email || 'user@traventure.com';
            }, 100);
        } catch (e) {
            console.error("Auth Error", e);
        }
    }
}

// Auto-run
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectNavbar);
} else {
    injectNavbar();
}
