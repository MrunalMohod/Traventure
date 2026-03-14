(function () {
    const STORAGE_KEY = 'traventure_user';

    window.auth = {
        getUser: () => {
            const user = localStorage.getItem(STORAGE_KEY);
            return user ? JSON.parse(user) : null;
        },
        login: async (email, password) => {
            // Mock Login
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (email && password) {
                        // Simple Mock Logic: Accept any non-empty creds
                        const user = {
                            name: email.split('@')[0],
                            email: email,
                            avatar: `https://ui-avatars.com/api/?name=${email}&background=0D8ABC&color=fff`
                        };
                        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
                        resolve(user);
                    } else {
                        reject("Invalid credentials");
                    }
                }, 800);
            });
        },
        signup: async (name, email, password) => {
            // Mock Signup
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (name && email && password) {
                        const user = {
                            name: name,
                            email: email,
                            avatar: `https://ui-avatars.com/api/?name=${name}&background=0D8ABC&color=fff`
                        };
                        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
                        resolve(user);
                    } else {
                        reject("Signup failed");
                    }
                }, 800);
            });
        },
        logout: () => {
            localStorage.removeItem(STORAGE_KEY);
            window.location.href = 'login.html';
        },
        requireAuth: () => {
            if (!localStorage.getItem(STORAGE_KEY)) window.location.href = 'login.html';
        },
        redirectIfLoggedIn: () => {
            if (localStorage.getItem(STORAGE_KEY)) window.location.href = 'home.html';
        }
    };
})();
