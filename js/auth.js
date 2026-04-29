// Auth System
const DEMO_USERS = {
    'ahmed@tabibi.com': btoa('password123tabibi'),
    'sara@example.com': btoa('myp@ssw0rd456'),
    'user@tabibi.com': btoa('secure2024!tabibi')
};

function updateAuthUI() {
    const token = localStorage.getItem('tabibi_token');
    const authGroup = document.getElementById('authNavGroup');
    const userWidget = document.getElementById('userWidget');
    
    if (token && isTokenValid(token)) {
        authGroup.style.display = 'none';
        userWidget.style.display = 'flex';
        try {
            const data = JSON.parse(atob(token));
            document.getElementById('userNameDisplay').textContent = data.name;
        } catch(e) {}
        return true;
    }
    authGroup.style.display = 'flex';
    userWidget.style.display = 'none';
    return false;
}

function isTokenValid(token) {
    try {
        const data = JSON.parse(atob(token));
        return Date.now() < data.exp;
    } catch {
        return false;
    }
}

function logout() {
    if(confirm('تسجيل خروج؟')) {
        localStorage.removeItem('tabibi_token');
        updateAuthUI();
        showToast('تم تسجيل الخروج');
    }
}

function handleLogin(form) {
    const email = form.querySelector('[name="email"]').value.trim().toLowerCase();
    const password = form.querySelector('[name="password"]').value;
    
    if (!validateEmail(email) || password.length < 6) {
        showToast('بيانات غير صحيحة', 'error');
        return;
    }
    
    const hashed = btoa(password + 'tabibi-salt');
    if (DEMO_USERS[email] === hashed) {
        const token = btoa(JSON.stringify({
            email, name: email.split('@')[0],
            exp: Date.now() + 24*60*60*1000
        }));
        localStorage.setItem('tabibi_token', token);
        showToast('مرحباً! ✅');
        updateAuthUI();
    } else {
        showToast('خطأ في البيانات', 'error');
    }
}

// Init
document.addEventListener('DOMContentLoaded', updateAuthUI);
