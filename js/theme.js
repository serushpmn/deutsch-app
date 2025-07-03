// js/theme.js
// مدیریت حالت شب/روز
export function initTheme() {
    const themeToggle = document.getElementById('checkbox');
    const body = document.body;

    // بررسی ترجیح کاربر از localStorage یا سیستم
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.checked = true;
    } else if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        themeToggle.checked = false;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // اگر ترجیح سیستم حالت تاریک است و کاربر قبلاً انتخابی نداشته
        body.classList.add('dark-mode');
        themeToggle.checked = true;
    }

    // گوش دادن به تغییرات سوئیچ
    themeToggle.addEventListener('change', () => {
        if (themeToggle.checked) {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    });
    console.log('Theme initialized.'); // اشکال‌زدایی
}

// این تابع باید در هر دو صفحه فراخوانی شود
document.addEventListener('DOMContentLoaded', initTheme);