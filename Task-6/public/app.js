const API_URL = 'http://localhost:3000/api';
const authForms = document.getElementById('auth-forms');
const dataSection = document.getElementById('data-section');
const messageDiv = document.getElementById('message');
const userDisplay = document.getElementById('user-display');
const dataList = document.getElementById('data-list');

// Token Handling
function setToken(token) { localStorage.setItem('auth-token', token); }
function getToken() { return localStorage.getItem('auth-token'); }
function removeToken() { localStorage.removeItem('auth-token'); }

// UI Helpers
function showMessage(msg, type = 'success') {
    messageDiv.textContent = msg;
    messageDiv.className = type;
    messageDiv.classList.remove('hidden');
    setTimeout(() => messageDiv.classList.add('hidden'), 3000);
}

function checkAuth() {
    const token = getToken();
    if (token) {
        authForms.classList.add('hidden');
        dataSection.classList.remove('hidden');
        userDisplay.textContent = 'User (Authenticated)'; // ideally decode token for name
        loadData();
    } else {
        authForms.classList.remove('hidden');
        dataSection.classList.add('hidden');
    }
}

// Event Listeners
document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    try {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        const data = await res.json();
        if (res.ok) {
            showMessage('Registration Successful! Please Login.');
            e.target.reset();
        } else {
            showMessage(data.message || 'Registration Failed', 'error');
        }
    } catch (err) {
        showMessage('Error connecting to server', 'error');
    }
});

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (res.ok) {
            setToken(data.token);
            showMessage('Login Successful!');
            checkAuth();
            e.target.reset();
        } else {
            showMessage(data.message || data || 'Login Failed', 'error');
        }
    } catch (err) {
        showMessage('Error connecting to server', 'error');
    }
});

document.getElementById('logout-btn').addEventListener('click', () => {
    removeToken();
    checkAuth();
    showMessage('Logged out');
});

document.getElementById('data-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const content = document.getElementById('data-content').value;
    const token = getToken();

    try {
        const res = await fetch(`${API_URL}/data`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ content })
        });
        const data = await res.json();
        if (res.ok) {
            showMessage('Data Saved!');
            document.getElementById('data-content').value = '';
            loadData();
        } else {
            showMessage(data.message || 'Failed to save data', 'error');
        }
    } catch (err) {
        showMessage('Error saving data', 'error');
    }
});

document.getElementById('refresh-data').addEventListener('click', loadData);

async function loadData() {
    const token = getToken();
    try {
        const res = await fetch(`${API_URL}/data`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();

        dataList.innerHTML = '';
        if (Array.isArray(data)) {
            data.forEach(item => {
                const li = document.createElement('li');
                li.textContent = `${item.content} (Created: ${new Date(item.createdAt).toLocaleTimeString()})`;
                dataList.appendChild(li);
            });
        }
    } catch (err) {
        console.error('Error loading data', err);
    }
}

// Init
checkAuth();
