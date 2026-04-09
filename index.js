// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // App state
    let currentView = 'login';
    let currentUser = null;
    const app = document.getElementById('app');

    // Theme management
    function getTheme() {
        return localStorage.getItem('theme') || 'dark';
    }

    function setTheme(theme) {
        localStorage.setItem('theme', theme);
        if (theme === 'dark') {
            document.body.classList.remove('light');
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
            document.body.classList.add('light');
        }
    }

    // Initialize theme
    setTheme(getTheme());

    // Toggle theme
    function toggleTheme() {
        const currentTheme = getTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        render(); // Re-render to update theme toggle icon
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Login Page
    function renderLogin() {
        const isDark = getTheme() === 'dark';
        
        app.innerHTML = `
            <div class="min-h-screen flex items-center justify-center p-4">
                <div class="glass rounded-2xl p-8 w-full max-w-md fade-in relative">
                    <!-- Theme Toggle -->
                    <button id="themeToggle" class="absolute top-4 right-4 text-gray-400 hover:text-white text-xl">
                        <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i>
                    </button>

                    <!-- Header -->
                    <div class="text-center mb-8">
                        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4">
                            <i class="fas fa-robot text-white text-2xl"></i>
                        </div>
                        <h1 class="text-3xl font-bold text-white mb-2">Shunno AI</h1>
                        <p class="text-gray-400">Welcome back</p>
                    </div>

                    <!-- Form -->
                    <form id="loginForm" class="space-y-4">
                        <div>
                            <label class="block text-gray-300 text-sm mb-2">Email</label>
                            <div class="relative">
                                <i class="fas fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>
                                <input type="email" id="email" required class="w-full bg-gray-800/50 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-indigo-500 transition" placeholder="you@example.com">
                            </div>
                        </div>
                        <div>
                            <label class="block text-gray-300 text-sm mb-2">Password</label>
                            <div class="relative">
                                <i class="fas fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>
                                <input type="password" id="password" required class="w-full bg-gray-800/50 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-indigo-500 transition" placeholder="••••••••">
                            </div>
                        </div>
                        <button type="submit" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition">
                            Sign In
                        </button>
                    </form>

                    <div class="mt-6 text-center">
                        <p class="text-gray-400">
                            Don't have an account? 
                            <button id="gotoSignup" class="text-indigo-400 hover:text-indigo-300">Sign Up</button>
                        </p>
                    </div>
                </div>
            </div>
        `;

        // Add event listeners
        const form = document.getElementById('loginForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                
                if (email && password) {
                    currentUser = { email: email };
                    currentView = 'chat';
                    render();
                }
            });
        }

        const signupBtn = document.getElementById('gotoSignup');
        if (signupBtn) {
            signupBtn.addEventListener('click', function() {
                currentView = 'signup';
                render();
            });
        }

        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', function() {
                toggleTheme();
            });
        }
    }

    // Signup Page
    function renderSignup() {
        const isDark = getTheme() === 'dark';
        
        app.innerHTML = `
            <div class="min-h-screen flex items-center justify-center p-4">
                <div class="glass rounded-2xl p-8 w-full max-w-md fade-in relative">
                    <!-- Theme Toggle -->
                    <button id="themeToggle" class="absolute top-4 right-4 text-gray-400 hover:text-white text-xl">
                        <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i>
                    </button>

                    <!-- Header -->
                    <div class="text-center mb-8">
                        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl mb-4">
                            <i class="fas fa-user-plus text-white text-2xl"></i>
                        </div>
                        <h1 class="text-3xl font-bold text-white mb-2">Join Shunno</h1>
                        <p class="text-gray-400">Create your account</p>
                    </div>

                    <!-- Form -->
                    <form id="signupForm" class="space-y-4">
                        <div>
                            <label class="block text-gray-300 text-sm mb-2">Email</label>
                            <div class="relative">
                                <i class="fas fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>
                                <input type="email" id="email" required class="w-full bg-gray-800/50 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-indigo-500 transition" placeholder="you@example.com">
                            </div>
                        </div>
                        <div>
                            <label class="block text-gray-300 text-sm mb-2">Password</label>
                            <div class="relative">
                                <i class="fas fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>
                                <input type="password" id="password" required class="w-full bg-gray-800/50 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-indigo-500 transition" placeholder="••••••••">
                            </div>
                        </div>
                        <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition">
                            Create Account
                        </button>
                    </form>

                    <div class="mt-6 text-center">
                        <p class="text-gray-400">
                            Already have an account? 
                            <button id="gotoLogin" class="text-indigo-400 hover:text-indigo-300">Sign In</button>
                        </p>
                    </div>
                </div>
            </div>
        `;

        const form = document.getElementById('signupForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                
                if (email && password) {
                    currentUser = { email: email };
                    currentView = 'chat';
                    render();
                }
            });
        }

        const loginBtn = document.getElementById('gotoLogin');
        if (loginBtn) {
            loginBtn.addEventListener('click', function() {
                currentView = 'login';
                render();
            });
        }

        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', function() {
                toggleTheme();
            });
        }
    }

    // Chat Page
    function renderChat() {
        const isDark = getTheme() === 'dark';
        
        app.innerHTML = `
            <div class="min-h-screen">
                <!-- Header -->
                <div class="glass border-b border-gray-800 px-6 py-4">
                    <div class="max-w-6xl mx-auto flex justify-between items-center">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                                <i class="fas fa-robot text-white"></i>
                            </div>
                            <div>
                                <h1 class="text-xl font-bold text-white">Shunno AI</h1>
                                <p class="text-xs text-gray-400">${currentUser ? currentUser.email.split('@')[0] : 'User'}</p>
                            </div>
                        </div>
                        <div class="flex gap-3">
                            <button id="themeToggle" class="text-gray-400 hover:text-white text-xl">
                                <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i>
                            </button>
                            <button id="logoutBtn" class="text-gray-400 hover:text-red-400 transition">
                                <i class="fas fa-sign-out-alt text-xl"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Chat Area -->
                <div class="max-w-4xl mx-auto px-4 py-8">
                    <div class="glass rounded-2xl overflow-hidden">
                        <!-- Messages Container -->
                        <div id="messagesContainer" class="h-[500px] overflow-y-auto p-6 space-y-4">
                            <div class="flex gap-3">
                                <div class="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-robot text-white text-xs"></i>
                                </div>
                                <div class="bg-gray-800/50 rounded-2xl rounded-tl-sm px-4 py-2 max-w-[70%]">
                                    <p class="text-gray-300 text-sm">Welcome to Shunno AI! How can I help you today?</p>
                                </div>
                            </div>
                        </div>

                        <!-- Input Area -->
                        <div class="border-t border-gray-800 p-4">
                            <div class="flex gap-3">
                                <textarea id="messageInput" rows="1" placeholder="Type your message..." class="flex-1 bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white resize-none focus:border-indigo-500 transition" style="max-height: 100px;"></textarea>
                                <button id="sendBtn" class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-xl transition">
                                    <i class="fas fa-paper-plane"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Auto-resize textarea
        const textarea = document.getElementById('messageInput');
        if (textarea) {
            textarea.addEventListener('input', function() {
                this.style.height = 'auto';
                this.style.height = Math.min(this.scrollHeight, 100) + 'px';
            });
        }

        // Send message
        const sendBtn = document.getElementById('sendBtn');
        if (sendBtn) {
            sendBtn.addEventListener('click', function() {
                const input = document.getElementById('messageInput');
                const message = input.value.trim();
                
                if (message) {
                    const container = document.getElementById('messagesContainer');
                    
                    // Add user message
                    const userMsgDiv = document.createElement('div');
                    userMsgDiv.className = 'flex gap-3 justify-end';
                    userMsgDiv.innerHTML = `
                        <div class="bg-indigo-600 rounded-2xl rounded-tr-sm px-4 py-2 max-w-[70%]">
                            <p class="text-white text-sm">${escapeHtml(message)}</p>
                        </div>
                        <div class="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i class="fas fa-user text-white text-xs"></i>
                        </div>
                    `;
                    container.appendChild(userMsgDiv);
                    
                    // Clear input
                    input.value = '';
                    textarea.style.height = 'auto';
                    
                    // Scroll to bottom
                    container.scrollTop = container.scrollHeight;
                    
                    // Simulate AI response
                    setTimeout(function() {
                        const aiMsgDiv = document.createElement('div');
                        aiMsgDiv.className = 'flex gap-3';
                        aiMsgDiv.innerHTML = `
                            <div class="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-robot text-white text-xs"></i>
                            </div>
                            <div class="bg-gray-800/50 rounded-2xl rounded-tl-sm px-4 py-2 max-w-[70%]">
                                <p class="text-gray-300 text-sm">Response from Shunno AI: "${escapeHtml(message)}"</p>
                            </div>
                        `;
                        container.appendChild(aiMsgDiv);
                        container.scrollTop = container.scrollHeight;
                    }, 500);
                }
            });
        }

        // Enter to send
        if (textarea) {
            textarea.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    const sendButton = document.getElementById('sendBtn');
                    if (sendButton) sendButton.click();
                }
            });
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function() {
                currentUser = null;
                currentView = 'login';
                render();
            });
        }

        // Theme toggle
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', function() {
                toggleTheme();
            });
        }
    }

    // Main render function
    function render() {
        if (currentView === 'login') {
            renderLogin();
        } else if (currentView === 'signup') {
            renderSignup();
        } else if (currentView === 'chat') {
            renderChat();
        }
    }

    // Start the app
    render();
});