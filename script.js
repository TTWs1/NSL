// Мобильное меню
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Выбор товара и прокрутка к форме
function selectProduct(productName) {
    const select = document.getElementById('productSelect');
    if (select) {
        select.value = productName;
    }
    const orderSection = document.getElementById('order');
    if (orderSection) {
        orderSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Обработка отправки формы
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        
        btn.innerText = 'Отправка...';
        btn.disabled = true;
        btn.classList.add('opacity-75');

        setTimeout(() => {
            alert('Спасибо за заказ! Наш менеджер свяжется с вами в ближайшие 5 минут.');
            this.reset();
            btn.innerText = originalText;
            btn.disabled = false;
            btn.classList.remove('opacity-75');
        }, 1500);
    });
}

// Анимация появления секций при скролле
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
    });
}, {
    threshold: 0.1
});

// Применяем анимацию ко всем секциям
document.querySelectorAll('section > div').forEach((el) => {
    el.classList.add('transition', 'duration-1000', 'opacity-0', 'translate-y-10');
    observer.observe(el);
});