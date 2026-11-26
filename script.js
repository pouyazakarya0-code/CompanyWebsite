// نمایش پیام هنگام کلیک روی لینک‌های منو
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Navigation:', link.textContent);
    });
});

// نمایش سال جاری در فوتر
const footer = document.querySelector('footer p');

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} تمامی حقوق محفوظ است.`;
}