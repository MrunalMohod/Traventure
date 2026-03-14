/**
 * Traventure Authentication Module
 * Handles Login, Signup, Logout, and Route Protection
 */

const STORAGE_KEY = 'traventure_user';

export const auth = {
    /**
     * Check if user is logged in
     * @returns {object|null} User object or null
     */
    getUser: () => {
        const user = localStorage.getItem(STORAGE_KEY);
        return user ? JSON.parse(user) : null;
    },

    /**
     * Simulated Login
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise} Resolves with user or rejects with error
     */
    login: (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Mock validation
                if (email && password.length >= 6) {
                    const user = {
                        id: 'u_' + Date.now(),
                        name: email.split('@')[0],
                        email: email,
                        avatar: 'https://ui-avatars.com/api/?background=f97316&color=fff&name=' + email.split('@')[0]
                    };
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
                    resolve(user);
                } else {
                    reject('Invalid credentials');
                }
            }, 800); // Fake delay
        });
    },

    /**
     * Simulated Signup
     */
    signup: (name, email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const user = {
                    id: 'u_' + Date.now(),
                    name: name,
                    email: email,
                    avatar: 'https://ui-avatars.com/api/?background=f97316&color=fff&name=' + name
                };
                localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
                resolve(user);
            }, 800);
        });
    },

    /**
     * Logout User
     */
    logout: () => {
        localStorage.removeItem(STORAGE_KEY);
        window.location.href = 'login.html';
    },

    /**
     * Protect Route - Redirect to login if not authenticated
     */
    requireAuth: () => {
        const user = localStorage.getItem(STORAGE_KEY);
        if (!user) {
            window.location.href = 'login.html';
        }
    },

    /**
     * Redirect if already logged in (for login/signup pages)
     */
    redirectIfLoggedIn: () => {
        const user = localStorage.getItem(STORAGE_KEY);
        if (user) {
            window.location.href = 'home.html';
        }
    }
};
