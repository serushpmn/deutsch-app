// js/pages/detail.js
import { texts } from '../data.js';
import { createElement, toggleClass } from '../utils.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('Detail page DOMContentLoaded.');

    const textTitleElement = document.getElementById('textTitle');
    const textContentElement = document.getElementById('textContent');
    const progressBar = document.getElementById('progressBar');
    const globalToggleBtn = document.getElementById('globalToggleTranslationBtn'); // دکمه کلی

    // دریافت ID متن از پارامترهای URL
    const urlParams = new URLSearchParams(window.location.search);
    const textId = urlParams.get('id');
    console.log('Text ID from URL:', textId);

    // پیدا کردن متن بر اساس ID
    const currentText = texts.find(text => text.id === textId);

    if (!currentText) {
        textContentElement.innerHTML = '<p style="text-align: center; color: var(--text-color);">متن مورد نظر یافت نشد.</p>';
        textTitleElement.textContent = 'خطا';
        console.error('Text not found for ID:', textId);
        return;
    }

    // تنظیم عنوان صفحه
    textTitleElement.textContent = currentText.title.fa;
    console.log('Displaying text:', currentText.title.fa);

    // رندر کردن محتوای متن
    currentText.content.forEach((paragraph, index) => {
        const paragraphDiv = createElement('div', ['text-paragraph']);

        const germanP = createElement('p', ['german-text']);
        germanP.textContent = paragraph.de;

        const persianP = createElement('p', ['persian-text']); // این پاراگراف‌ها را مخفی نگه می‌داریم
        persianP.textContent = paragraph.fa;

        paragraphDiv.appendChild(germanP);
        paragraphDiv.appendChild(persianP);
        textContentElement.appendChild(paragraphDiv);
    });
    console.log(`Rendered ${currentText.content.length} paragraphs.`);

    // منطق دکمه کلی نمایش/مخفی کردن ترجمه‌ها
    let translationsAreShown = false; // وضعیت فعلی ترجمه‌ها

    globalToggleBtn.addEventListener('click', () => {
        const persianParagraphs = document.querySelectorAll('.persian-text');
        
        translationsAreShown = !translationsAreShown; // تغییر وضعیت

        persianParagraphs.forEach(p => {
            if (translationsAreShown) {
                p.classList.add('show');
            } else {
                p.classList.remove('show');
            }
        });

        // تغییر متن دکمه
        globalToggleBtn.textContent = translationsAreShown ? 'مخفی کردن همه ترجمه‌ها' : 'نمایش همه ترجمه‌ها';
        console.log('Global toggle clicked. Translations are now:', translationsAreShown ? 'shown' : 'hidden');
    });

    // نشانگر پیشرفت مطالعه
    function updateProgressBar() {
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollHeight > 0) {
            const scrolled = (document.documentElement.scrollTop / scrollHeight) * 100;
            progressBar.style.width = `${scrolled}%`;
        } else {
            progressBar.style.width = '0%';
        }
    }

    window.addEventListener('scroll', updateProgressBar);
    updateProgressBar();
    console.log('Progress bar initialized.');
});