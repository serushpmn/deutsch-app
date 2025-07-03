// js/pages/gallery.js
import { texts } from '../data.js';
import { createTextCard } from '../components/TextCard.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('Gallery page DOMContentLoaded.'); // اشکال‌زدایی
    console.log('Loaded texts:', texts); // اشکال‌زدایی: بررسی کنید که آرایه texts پر است.

    const textGallery = document.getElementById('textGallery');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // تابعی برای رندر کردن کارت‌های متون
    function renderTexts(filterLevel = 'all') {
        console.log('Rendering texts with filter:', filterLevel); // اشکال‌زدایی
        textGallery.innerHTML = ''; // پاک کردن گالری
        const filteredTexts = filterLevel === 'all'
            ? texts
            : texts.filter(text => text.level === filterLevel);

        if (filteredTexts.length === 0) {
            textGallery.innerHTML = '<p style="text-align: center; color: var(--text-color);">هیچ متنی برای نمایش یافت نشد.</p>';
            console.log('No texts found for current filter.'); // اشکال‌زدایی
            return;
        }

        filteredTexts.forEach((text, index) => {
            const card = createTextCard(text);
            // تنظیم تاخیر انیمیشن برای هر کارت
            card.style.animationDelay = `${index * 0.1}s`;
            textGallery.appendChild(card);
        });
        console.log(`Rendered ${filteredTexts.length} texts.`); // اشکال‌زدایی
    }

    // اضافه کردن شنونده رویداد به دکمه‌های فیلتر
    filterButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            console.log('Filter button clicked:', event.target.dataset.level); // اشکال‌زدایی
            // حذف کلاس active از همه دکمه‌ها
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // اضافه کردن کلاس active به دکمه کلیک شده
            event.target.classList.add('active');

            const level = event.target.dataset.level;
            renderTexts(level);
        });
    });

    // رندر اولیه همه متون
    renderTexts('all');
});