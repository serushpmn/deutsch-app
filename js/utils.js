// js/utils.js
// توابع کمکی عمومی
export function createElement(tag, classNames = [], attributes = {}) {
    const element = document.createElement(tag);
    if (classNames.length > 0) {
        element.classList.add(...classNames);
    }
    for (const key in attributes) {
        element.setAttribute(key, attributes[key]);
    }
    return element;
}

export function toggleClass(element, className) {
    element.classList.toggle(className);
}