// State
const state = {
    currentRoute: '',
    formData: {
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    }
};

// Router
const routes = {
    '': renderHome,
    'register': renderRegister,
    'success': renderSuccess
};

function navigate(route) {
    window.location.hash = route;
}

function router() {
    const hash = window.location.hash.slice(1) || ''; // Remove #
    state.currentRoute = hash;
    const renderFn = routes[hash] || routes[''];
    renderFn();
}

// Views
function renderHome() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="card">
            <h1 class="title">Welcome</h1>
            <p class="subtitle">Experience our advanced form validation and dynamic DOM manipulation.</p>
            <button class="btn" id="start-btn">Get Started</button>
        </div>
    `;

    document.getElementById('start-btn').addEventListener('click', () => navigate('register'));
}

function renderRegister() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="card">
            <h1 class="title">Create Account</h1>
            <p class="subtitle">Join us today! It's free.</p>
            <form id="register-form" novalidate>
                <div class="form-group">
                    <label class="form-label" for="username">Username</label>
                    <input type="text" class="form-input" id="username" value="${state.formData.username}" required minlength="3" placeholder="johndoe">
                    <div class="error-message" id="username-error">Username must be at least 3 characters</div>
                </div>
                
                <div class="form-group">
                    <label class="form-label" for="email">Email Address</label>
                    <input type="email" class="form-input" id="email" value="${state.formData.email}" required placeholder="john@example.com">
                    <div class="error-message" id="email-error">Please enter a valid email address</div>
                </div>
                
                <div class="form-group">
                    <label class="form-label" for="password">Password</label>
                    <input type="password" class="form-input" id="password" required placeholder="********">
                    <div class="strength-meter">
                        <div class="strength-segment" id="seg-1"></div>
                        <div class="strength-segment" id="seg-2"></div>
                        <div class="strength-segment" id="seg-3"></div>
                        <div class="strength-segment" id="seg-4"></div>
                    </div>
                    <div class="strength-text" id="strength-text"></div>
                    <div class="error-message" id="password-error">Password must be at least 8 chars with varied types</div>
                </div>
                
                <div class="form-group">
                    <label class="form-label" for="confirmPassword">Confirm Password</label>
                    <input type="password" class="form-input" id="confirmPassword" required placeholder="********">
                    <div class="error-message" id="confirm-error">Passwords do not match</div>
                </div>
                
                <button type="submit" class="btn" id="submit-btn">Create Account</button>
            </form>
            <div style="margin-top: 1rem; text-align: center;">
                 <a id="home-link" class="link">Back to Home</a>
            </div>
        </div>
    `;

    setupFormListeners();
    document.getElementById('home-link').addEventListener('click', (e) => {
        e.preventDefault();
        navigate('');
    });
}

function renderSuccess() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="card" style="text-align: center;">
            <div class="success-icon-container">
                <div class="success-icon">&#10003;</div>
            </div>
            <h1 class="title">Success!</h1>
            <p class="subtitle">Your account has been successfully created.</p>
            <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px; text-align: left; margin-bottom: 2rem; border: 1px solid var(--border);">
                <p style="margin-bottom: 0.5rem"><strong>Username:</strong> ${state.formData.username}</p>
                <p><strong>Email:</strong> ${state.formData.email}</p>
            </div>
            <button class="btn" id="home-btn">Back to Home</button>
        </div>
    `;

    document.getElementById('home-btn').addEventListener('click', () => {
        // Reset state
        state.formData = { username: '', email: '', password: '', confirmPassword: '' };
        navigate('');
    });
}

// Logic
function setupFormListeners() {
    const form = document.getElementById('register-form');
    const inputs = {
        username: document.getElementById('username'),
        email: document.getElementById('email'),
        password: document.getElementById('password'),
        confirm: document.getElementById('confirmPassword')
    };

    // Helper to update state and validate
    const handleInput = (key, element, validator) => {
        state.formData[key] = element.value;
        if (element.value.trim() !== '') {
            validator();
        } else {
            clearError(element);
        }
    };

    inputs.username.addEventListener('input', (e) => {
        handleInput('username', e.target, () => validateField(e.target, e.target.value.length >= 3));
    });

    inputs.email.addEventListener('input', (e) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        handleInput('email', e.target, () => validateField(e.target, emailRegex.test(e.target.value)));
    });

    inputs.password.addEventListener('input', (e) => {
        state.formData.password = e.target.value;
        checkPasswordStrength(e.target.value);
        if (inputs.confirm.value) validateMatch(inputs.confirm, inputs.password.value);
    });

    inputs.confirm.addEventListener('input', (e) => {
        state.formData.confirmPassword = e.target.value;
        validateMatch(e.target, inputs.password.value);
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (isFormValid()) {
            navigate('success');
        } else {
            // Trigger all validations to show errors
            validateField(inputs.username, inputs.username.value.length >= 3);
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            validateField(inputs.email, emailRegex.test(inputs.email.value));
            checkPasswordStrength(inputs.password.value); // Just to be sure visuals are correct
            validateMatch(inputs.confirm, inputs.password.value);

            // Add shake animation to invalid inputs
            const firstInvalid = form.querySelector('.invalid');
            if (firstInvalid) {
                firstInvalid.focus();
                const card = document.querySelector('.card');
                card.classList.remove('shake');
                void card.offsetWidth; // trigger reflow
                card.classList.add('shake');
            }
        }
    });
}

function clearError(input) {
    input.classList.remove('invalid', 'success');
    const group = input.closest('.form-group');
    const err = group.querySelector('.error-message');
    if (err) err.style.display = 'none';
}

function validateField(input, isValid) {
    const group = input.closest('.form-group');
    const err = group.querySelector('.error-message');

    if (!isValid) {
        input.classList.add('invalid');
        input.classList.remove('success');
        if (err) err.style.display = 'block';
    } else {
        input.classList.remove('invalid');
        input.classList.add('success');
        if (err) err.style.display = 'none';
    }
}

function validateMatch(confirmInput, password) {
    const isValid = confirmInput.value === password && confirmInput.value.length > 0;
    const group = confirmInput.closest('.form-group');
    const err = group.querySelector('.error-message');

    if (!isValid && confirmInput.value.length > 0) {
        confirmInput.classList.add('invalid');
        confirmInput.classList.remove('success');
        if (err) err.style.display = 'block';
    } else {
        if (confirmInput.value.length === 0) {
            confirmInput.classList.remove('invalid', 'success');
            if (err) err.style.display = 'none';
        } else {
            confirmInput.classList.remove('invalid');
            confirmInput.classList.add('success');
            if (err) err.style.display = 'none';
        }
    }
}

function checkPasswordStrength(password) {
    const segments = [
        document.getElementById('seg-1'),
        document.getElementById('seg-2'),
        document.getElementById('seg-3'),
        document.getElementById('seg-4')
    ];
    const text = document.getElementById('strength-text');

    let strength = 0;
    if (password.length >= 8) strength++; // Min length
    if (password.match(/[0-9]/)) strength++; // Number
    if (password.match(/[^a-zA-Z0-9]/)) strength++; // Special char
    if (password.match(/[A-Z]/)) strength++; // Uppercase

    // Visual Reset
    segments.forEach(s => {
        s.style.backgroundColor = '#e2e8f0';
    });
    text.textContent = '';

    if (password.length === 0) return;

    const colors = ['var(--error)', 'var(--warning)', 'var(--primary)', 'var(--success)'];
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];

    // Determine level (0 to 4)
    // We strictly map strength count to segments
    // 0 matches (but >0 length) -> Weak

    let level = strength;
    if (password.length < 6) level = 0; // Force weak if too short

    const color = colors[Math.min(level, 3)];
    const label = labels[Math.min(level, 3)];

    text.textContent = label;
    text.style.color = color;

    for (let i = 0; i <= Math.min(level, 3); i++) {
        segments[i].style.backgroundColor = color;
    }
}

function isFormValid() {
    const { username, email, password, confirmPassword } = state.formData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;

    return (
        username.length >= 3 &&
        emailRegex.test(email) &&
        strength >= 3 && // Enforce fairly strong password
        password === confirmPassword
    );
}

// Init
window.addEventListener('hashchange', router);
window.addEventListener('load', router);
