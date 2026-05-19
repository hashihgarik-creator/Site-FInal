/**
 * COFFEEMOOD — управление сайтом при помощи JavaScript
 * Практическая работа: обработка форм и модальное окно бронирования
 */

// ============================================================
// 1. Мобильное меню навигации
// ============================================================

const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', isOpen);
    });

    mainNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// ============================================================
// 2. Модальное окно бронирования столика
// ============================================================

// Элементы DOM, с которыми будем работать
const openBookingBtn = document.getElementById('openBookingBtn');
const closeBookingBtn = document.getElementById('closeBookingBtn');
const bookingModal = document.getElementById('bookingModal');
const bookingForm = document.getElementById('bookingForm');
const formError = document.getElementById('formError');
const formSuccess = document.getElementById('formSuccess');
const successMessage = document.getElementById('successMessage');

const guestNameInput = document.getElementById('guestName');
const guestPhoneInput = document.getElementById('guestPhone');
const guestCountSelect = document.getElementById('guestCount');

/**
 * Открывает модальное окно и сбрасывает состояние формы
 */
function openModal() {
    bookingModal.classList.add('active');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // При повторном открытии показываем форму, а не сообщение об успехе
    bookingForm.style.display = '';
    formSuccess.classList.remove('visible');
    formError.classList.remove('visible');
    clearFieldErrors();
}

/**
 * Закрывает модальное окно
 */
function closeModal() {
    bookingModal.classList.remove('active');
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

/**
 * Снимает подсветку ошибок с полей
 */
function clearFieldErrors() {
    [guestNameInput, guestPhoneInput, guestCountSelect].forEach((field) => {
        field.classList.remove('invalid');
    });
}

/**
 * Базовая валидация: все поля должны быть заполнены
 * @returns {boolean} true — если форма валидна
 */
function validateForm() {
    clearFieldErrors();
    formError.classList.remove('visible');

    const name = guestNameInput.value.trim();
    const phone = guestPhoneInput.value.trim();
    const guests = guestCountSelect.value;

    let isValid = true;

    if (!name) {
        guestNameInput.classList.add('invalid');
        isValid = false;
    }

    if (!phone) {
        guestPhoneInput.classList.add('invalid');
        isValid = false;
    }

    if (!guests) {
        guestCountSelect.classList.add('invalid');
        isValid = false;
    }

    if (!isValid) {
        formError.classList.add('visible');
    }

    return isValid;
}

// --- Открытие окна по клику на кнопку в шапке ---
openBookingBtn.addEventListener('click', openModal);

// --- Закрытие по клику на крестик ---
closeBookingBtn.addEventListener('click', closeModal);

// --- Закрытие по клику на затемнённый фон (overlay) ---
bookingModal.addEventListener('click', (event) => {
    // Закрываем только если клик был именно по overlay, а не по самому окну
    if (event.target === bookingModal) {
        closeModal();
    }
});

// --- Закрытие по клавише Escape (дополнительное удобство) ---
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && bookingModal.classList.contains('active')) {
        closeModal();
    }
});

// ============================================================
// 3. Обработка отправки формы (событие submit)
// ============================================================

bookingForm.addEventListener('submit', (event) => {
    // preventDefault() отменяет стандартную перезагрузку страницы при отправке
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const name = guestNameInput.value.trim();
    const phone = guestPhoneInput.value.trim();

    // Показываем сообщение об успешной брони прямо в модальном окне
    successMessage.innerHTML =
        `Спасибо, <strong>${name}</strong>! Столик успешно забронирован. ` +
        `Мы свяжемся с вами по телефону <strong>${phone}</strong>.`;

    bookingForm.style.display = 'none';
    formSuccess.classList.add('visible');

    // Очищаем поля формы
    bookingForm.reset();

    // Закрываем окно через 3 секунды, чтобы пользователь успел прочитать сообщение
    setTimeout(() => {
        closeModal();
        bookingForm.style.display = '';
        formSuccess.classList.remove('visible');
    }, 3000);
});
