// js/components/TextCard.js
import { createElement } from '../utils.js';

// تابعی برای ساخت یک کارت متن
export function createTextCard(text) {
    console.log('Creating text card for:', text.title.fa); // اشکال‌زدایی
    const card = createElement('div', ['text-card']);
    // مطمئن شوید که id یک عدد است تا بتوان عملیات ریاضی روی آن انجام داد
    const idNum = parseInt(text.id);
    if (!isNaN(idNum)) {
        card.style.animationDelay = `${(idNum - 1) * 0.1}s`; // تاخیر برای انیمیشن ورود کارت‌ها
    } else {
        console.warn('Text ID is not a number:', text.id); // اشکال‌زدایی
    }


    const header = createElement('div', ['text-card-header']);
    const title = createElement('h3', ['text-card-title']);
    title.textContent = text.title.fa; // نمایش عنوان فارسی در گالری

    const levelSpan = createElement('span', ['text-card-level', text.level]);
    levelSpan.textContent = text.level === 'beginner' ? 'مبتدی' :
                            text.level === 'intermediate' ? 'متوسط' :
                            'پیشرفته';

    header.appendChild(title);
    header.appendChild(levelSpan);

    const contentDiv = createElement('div', ['text-card-content']);
    const previewParagraph = createElement('p');
    // نمایش دو خط اول متن آلمانی به عنوان پیش‌نمایش
    const previewText = text.content.slice(0, 2).map(p => p.de).join(' ');
    previewParagraph.textContent = previewText + (text.content.length > 2 ? '...' : '');

    contentDiv.appendChild(previewParagraph);

    card.appendChild(header);
    card.appendChild(contentDiv);

    // افزودن رویداد کلیک برای رفتن به صفحه جزئیات
    card.addEventListener('click', () => {
        window.location.href = `text-detail.html?id=${text.id}`;
    });

    return card;
}