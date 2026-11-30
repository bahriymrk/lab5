// 1. Системна інформація
function getSystemInfo() {
    return {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: navigator.languages,
        cookieEnabled: navigator.cookieEnabled,
        online: navigator.onLine,
        vendor: navigator.vendor,
        appName: navigator.appName,
        appVersion: navigator.appVersion,
        product: navigator.product,
        hardwareConcurrency: navigator.hardwareConcurrency,
        maxTouchPoints: navigator.maxTouchPoints,
        deviceMemory: navigator.deviceMemory ?? 'Недоступно',
        screenWidth: screen.width,
        screenHeight: screen.height,
        colorDepth: screen.colorDepth,
        pixelDepth: screen.pixelDepth,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };
}

function readStorage() {
    localStorage.setItem('systemInfo', JSON.stringify(getSystemInfo()));
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const value = localStorage.getItem(key);
        try {
            data[key] = JSON.parse(value);
        } catch {
            data[key] = value;
        }
    }
    return data;
}

document.getElementById('storageInfo').textContent =
    JSON.stringify(readStorage(), null, 2);

// 2. Отримання відгуків (варіант 2)
async function loadReviews() {
    const list = document.getElementById('reviewsList');
    const status = document.getElementById('reviewsStatus');
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/posts/2/comments'
        );
        if (!response.ok) throw new Error('Помилка завантаження');
        const comments = await response.json();
        comments.forEach(comment => {
            const article = document.createElement('article');
            article.className = 'review-card';
            const title = document.createElement('h3');
            title.textContent = comment.name;
            const email = document.createElement('p');
            email.textContent = comment.email;
            const body = document.createElement('p');
            body.textContent = comment.body;
            article.append(title, email, body);
            list.append(article);
        });
        status.textContent = '';
    } catch (error) {
        status.textContent = error.message;
    }
}
loadReviews();

// 3. Форма зворотного зв'язку
const modal = document.getElementById('contactModal');
const form = document.getElementById('contactForm');
setTimeout(() => modal.showModal(), 60000);
document.getElementById('closeModal').addEventListener('click', () => {
    modal.close();
});
form.addEventListener('submit', event => {
    if (form.action.includes('YOUR_FORM_ID')) {
        event.preventDefault();
        document.getElementById('formStatus').textContent =
            'Спочатку додайте власний endpoint Formspree.';
    }
});

// 4. Денна та нічна тема
function getTimeTheme() {
    const hours = new Date().getHours();
    return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

const themeToggle = document.getElementById('themeToggle');
let timeTheme = getTimeTheme();
function setTheme(theme) {
    document.body.classList.toggle('dark', theme === 'dark');
    themeToggle.textContent = theme === 'dark' ? 'Денна тема' : 'Нічна тема';
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
}
setTheme(timeTheme);
themeToggle.addEventListener('click', () => {
    setTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});
// Автоматичне перемикання при зміні періоду доби.
setInterval(() => {
    const next = getTimeTheme();
    if (next !== timeTheme) {
        timeTheme = next;
        setTheme(next);
    }
}, 1000);
