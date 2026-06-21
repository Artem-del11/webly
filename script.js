// ===============================
// LOADER (УЛУЧШЕННАЯ ВЕРСИЯ ДЛЯ МОБИЛЬНЫХ)
// ===============================
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader && !loader.classList.contains('hidden')) {
        loader.classList.add('hidden');
        setTimeout(() => {
            if (loader && loader.parentNode) {
                loader.remove();
            }
        }, 600);
    }
}

window.addEventListener('load', () => {
    setTimeout(hideLoader, 1500);
});

setTimeout(hideLoader, 3000);
window.addEventListener('scroll', hideLoader, { once: true });
document.addEventListener('click', hideLoader, { once: true });
document.addEventListener('touchstart', hideLoader, { once: true });


// ===============================
// КУРСОР-ЭФФЕКТ
// ===============================
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

if (cursor && cursorDot && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });
    
    function animateCursor() {
        const speed = 0.15;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    const interactiveElements = document.querySelectorAll('a, button, .btn, input, textarea, select, .tilt, .project, .service, .skill, .calc-option, label');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
    
    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));
}


// ===============================
// ПРОГРЕСС-БАР ЧТЕНИЯ
// ===============================
const readingProgress = document.getElementById('readingProgress');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    readingProgress.style.width = progress + '%';
});


// ===============================
// ЗВЁЗДНОЕ НЕБО
// ===============================
const starsContainer = document.getElementById('stars');

if (starsContainer) {
    const starsCount = 100;
    
    for (let i = 0; i < starsCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        const size = Math.random() * 2 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        starsContainer.appendChild(star);
    }
}


// ===============================
// ПЕЧАТАЮЩИЙСЯ ТЕКСТ
// ===============================
const typingElement = document.getElementById('typing');

if (typingElement) {
    const words = ['сайты', 'лендинги', 'дизайн', 'будущее'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 150;
    
    function typeWord() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 80;
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150;
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500;
        }
        
        setTimeout(typeWord, typingSpeed);
    }
    
    setTimeout(typeWord, 2500);
}


// ===============================
// 3D TILT ЭФФЕКТ
// ===============================
const tiltElements = document.querySelectorAll('.tilt');

tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});


// ===============================
// МАГНИТНЫЕ КНОПКИ
// ===============================
const magneticElements = document.querySelectorAll('.magnetic');

magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
    });
});


// ===============================
// GLOW-ЭФФЕКТ
// ===============================
const glowElements = document.querySelectorAll('.service, .skill');

glowElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        el.style.setProperty('--mouse-x', x + '%');
        el.style.setProperty('--mouse-y', y + '%');
    });
});


// ===============================
// THEME SWITCHER
// ===============================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light');
    
    if (body.classList.contains('light')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'dark');
    }
});


// ===============================
// БУРГЕР-МЕНЮ
// ===============================
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
    });
});


// ===============================
// КНОПКА "НАВЕРХ"
// ===============================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===============================
// АНИМАЦИЯ ПОЯВЛЕНИЯ СЕКЦИЙ
// ===============================
const animateElements = document.querySelectorAll('.service, .project, .process-step, .skill, .contact-card, .about-feature, .calc-block');

animateElements.forEach(el => {
    el.classList.add('animate');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

animateElements.forEach(el => observer.observe(el));


// ===============================
// АНИМАЦИЯ ЦИФР В HERO
// ===============================
const heroStats = document.querySelectorAll('.hero-stat__number');
let heroAnimated = false;

function animateHeroStats() {
    if (heroAnimated) return;
    heroAnimated = true;
    
    heroStats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const duration = 2000;
        const step = target / (duration / 16);
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 16);
    });
}

setTimeout(animateHeroStats, 2800);


// ===============================
// АНИМАЦИЯ ПРОГРЕСС-БАРОВ НАВЫКОВ
// ===============================
const skillBars = document.querySelectorAll('.skill__progress');
let skillsAnimated = false;

function animateSkills() {
    if (skillsAnimated) return;
    skillsAnimated = true;
    
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
}

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkills();
        }
    });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) skillsObserver.observe(skillsSection);


// ===============================
// КАЛЬКУЛЯТОР СТОИМОСТИ
// ===============================
const calcInputs = document.querySelectorAll('.calc-option input');
const calcPriceEl = document.getElementById('calcPrice');
const calcDaysEl = document.getElementById('calcDays');
const calcListEl = document.getElementById('calcList');
const calcResetBtn = document.getElementById('calcResetBtn');
const calcOrderBtn = document.getElementById('calcOrderBtn');

function calculatePrice() {
    let basePrice = 0;
    let totalDays = 0;
    let multiplier = 1;
    let selectedItems = [];
    let urgencyName = '';
    
    const typeInput = document.querySelector('input[name="type"]:checked');
    if (typeInput) {
        basePrice += parseInt(typeInput.value);
        totalDays += parseInt(typeInput.getAttribute('data-days'));
        selectedItems.push({
            name: typeInput.getAttribute('data-name'),
            price: parseInt(typeInput.value)
        });
    }
    
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    checkboxes.forEach(cb => {
        basePrice += parseInt(cb.value);
        totalDays += parseInt(cb.getAttribute('data-days'));
        selectedItems.push({
            name: cb.getAttribute('data-name'),
            price: parseInt(cb.value)
        });
    });
    
    const urgencyInput = document.querySelector('input[name="urgency"]:checked');
    if (urgencyInput) {
        multiplier = parseFloat(urgencyInput.getAttribute('data-mult'));
        urgencyName = urgencyInput.getAttribute('data-name');
        
        if (multiplier === 1.3) {
            totalDays = Math.max(2, Math.ceil(totalDays * 0.5));
        } else if (multiplier === 1.5) {
            totalDays = 1;
        }
    }
    
    const finalPrice = Math.round(basePrice * multiplier);
    
    animatePrice(calcPriceEl, finalPrice);
    
    const calcFloatingPriceEl = document.getElementById('calcFloatingPrice');
    if (calcFloatingPriceEl) {
        animatePrice(calcFloatingPriceEl, finalPrice);
    }
    
    calcDaysEl.textContent = formatDays(totalDays);
    
    const calcFloatingDaysEl = document.getElementById('calcFloatingDays');
    if (calcFloatingDaysEl) {
        calcFloatingDaysEl.textContent = formatDays(totalDays);
    }
    
    updateCalcList(selectedItems, urgencyName, multiplier);
}

function animatePrice(element, targetPrice) {
    const currentPrice = parseInt(element.textContent.replace(/\D/g, '')) || 0;
    const duration = 400;
    const steps = 20;
    const increment = (targetPrice - currentPrice) / steps;
    let step = 0;
    
    element.classList.add('updated');
    setTimeout(() => element.classList.remove('updated'), 500);
    
    const timer = setInterval(() => {
        step++;
        const newPrice = Math.round(currentPrice + (increment * step));
        element.textContent = formatPrice(newPrice);
        
        if (step >= steps) {
            element.textContent = formatPrice(targetPrice);
            clearInterval(timer);
        }
    }, duration / steps);
}

function formatPrice(price) {
    return price.toLocaleString('ru-RU');
}

function formatDays(days) {
    if (days === 0) return 'обсуждается';
    if (days === 1) return '1 день';
    if (days >= 2 && days <= 4) return days + ' дня';
    return days + ' дней';
}

function updateCalcList(items, urgencyName, multiplier) {
    calcListEl.innerHTML = '';
    
    items.forEach(item => {
        const itemEl = document.createElement('p');
        itemEl.classList.add('calc-result__item');
        itemEl.textContent = '✓ ' + item.name;
        calcListEl.appendChild(itemEl);
    });
    
    if (multiplier > 1) {
        const urgencyEl = document.createElement('p');
        urgencyEl.classList.add('calc-result__item', 'urgency');
        const percent = Math.round((multiplier - 1) * 100);
        urgencyEl.textContent = '⚡ ' + urgencyName + ' (+' + percent + '%)';
        calcListEl.appendChild(urgencyEl);
    }
}

calcInputs.forEach(input => {
    input.addEventListener('change', calculatePrice);
});

calcResetBtn.addEventListener('click', () => {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
    });
    
    document.querySelector('input[name="type"][value="5000"]').checked = true;
    document.querySelector('input[name="urgency"][value="1"]').checked = true;
    
    calculatePrice();
});

calcOrderBtn.addEventListener('click', () => {
    document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
    
    setTimeout(() => {
        const messageField = document.getElementById('contactMessage');
        if (messageField) {
            const price = calcPriceEl.textContent;
            const days = calcDaysEl.textContent;
            const items = Array.from(calcListEl.querySelectorAll('.calc-result__item'))
                .map(item => item.textContent)
                .join('\n');
            
            messageField.value = `Здравствуйте! Хочу обсудить заказ из калькулятора:\n\n${items}\n\nПримерная стоимость: ${price} ₽\nСрок: ${days}`;
            messageField.focus();
        }
    }, 800);
});

calculatePrice();


// ===============================
// ПЛАВАЮЩАЯ ПЛАШКА КАЛЬКУЛЯТОРА
// ===============================
const calcFloating = document.getElementById('calcFloating');
const calcFloatingOrderBtn = document.getElementById('calcFloatingOrderBtn');
const calculatorSection = document.getElementById('calculator');

function checkFloatingVisibility() {
    if (!calcFloating || !calculatorSection) return;
    
    const rect = calculatorSection.getBoundingClientRect();
    const isInCalculator = rect.top < 200 && rect.bottom > 200;
    
    if (isInCalculator) {
        calcFloating.classList.add('active');
    } else {
        calcFloating.classList.remove('active');
    }
}

window.addEventListener('scroll', checkFloatingVisibility);
checkFloatingVisibility();

if (calcFloatingOrderBtn) {
    calcFloatingOrderBtn.addEventListener('click', () => {
        document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
        
        setTimeout(() => {
            const messageField = document.getElementById('contactMessage');
            if (messageField) {
                const price = calcPriceEl.textContent;
                const days = calcDaysEl.textContent;
                const items = Array.from(calcListEl.querySelectorAll('.calc-result__item'))
                    .map(item => item.textContent)
                    .join('\n');
                
                messageField.value = `Здравствуйте! Хочу обсудить заказ из калькулятора:\n\n${items}\n\nПримерная стоимость: ${price} ₽\nСрок: ${days}`;
                messageField.focus();
            }
        }, 800);
    });
}


// ===============================
// СИСТЕМА ОТЗЫВОВ (LOCAL STORAGE)
// ===============================
const reviewForm = document.getElementById('reviewForm');
const reviewsList = document.getElementById('reviewsList');
const starsInput = document.getElementById('starsInput');
const starElements = starsInput.querySelectorAll('i');
let selectedRating = 0;

starElements.forEach(star => {
    star.addEventListener('click', () => {
        selectedRating = parseInt(star.getAttribute('data-rating'));
        updateStars(selectedRating);
    });
    
    star.addEventListener('mouseenter', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        updateStars(rating);
    });
});

starsInput.addEventListener('mouseleave', () => {
    updateStars(selectedRating);
});

function updateStars(rating) {
    starElements.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('webly_reviews')) || getDefaultReviews();
    displayReviews(reviews);
}

function getDefaultReviews() {
    return [
        {
            name: 'Иван Морозов',
            role: 'Владелец кофейни',
            rating: 5,
            text: 'Артём сделал сайт для моей кофейни — выше всяких похвал! Современный дизайн, всё работает идеально. Клиенты постоянно говорят что сайт очень красивый. Рекомендую!',
            date: '2 дня назад'
        },
        {
            name: 'Екатерина Петрова',
            role: 'Маркетолог',
            rating: 5,
            text: 'Заказывала лендинг для запуска нового продукта. Артём быстро понял задачу, предложил классные идеи и сделал всё в срок. Конверсия с сайта отличная!',
            date: '5 дней назад'
        },
        {
            name: 'Михаил Соколов',
            role: 'Стартапер',
            rating: 5,
            text: 'Отличный специалист! Помог с доработкой моего сайта, нашёл баги, добавил новые блоки. Цена адекватная, качество — топ. Буду обращаться ещё.',
            date: '1 неделю назад'
        }
    ];
}

function displayReviews(reviews) {
    if (reviews.length === 0) {
        reviewsList.innerHTML = `
            <div class="no-reviews">
                <i class="fas fa-comment-slash"></i>
                <p>Пока нет отзывов. Будьте первым!</p>
            </div>
        `;
        return;
    }
    
    reviewsList.innerHTML = '';
    
    reviews.forEach((review, index) => {
        const initials = review.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        const isUserReview = !['Иван Морозов', 'Екатерина Петрова', 'Михаил Соколов'].includes(review.name);
        
        const card = document.createElement('div');
        card.classList.add('review-card');
        card.innerHTML = `
            <div class="review-card__header">
                <div class="review-card__author">
                    <div class="review-card__avatar">${initials}</div>
                    <div>
                        <h4 class="review-card__name">${escapeHTML(review.name)}</h4>
                        <p class="review-card__role">${escapeHTML(review.role)}</p>
                    </div>
                </div>
                <div class="review-card__rating">${stars}</div>
            </div>
            <p class="review-card__text">${escapeHTML(review.text)}</p>
            <p class="review-card__date">${review.date}</p>
            ${isUserReview ? `<button class="review-card__delete" data-index="${index}" title="Удалить"><i class="fas fa-trash"></i></button>` : ''}
        `;
        
        reviewsList.appendChild(card);
    });
    
    const deleteButtons = reviewsList.querySelectorAll('.review-card__delete');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = parseInt(btn.getAttribute('data-index'));
            deleteReview(index);
        });
    });
}

function escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('reviewName').value.trim();
    const role = document.getElementById('reviewRole').value.trim();
    const text = document.getElementById('reviewText').value.trim();
    
    if (!name || !role || !text) {
        alert('⚠️ Заполните все поля!');
        return;
    }
    
    if (selectedRating === 0) {
        alert('⚠️ Поставьте оценку!');
        return;
    }
    
    const newReview = {
        name: name,
        role: role,
        rating: selectedRating,
        text: text,
        date: 'только что'
    };
    
    const reviews = JSON.parse(localStorage.getItem('webly_reviews')) || getDefaultReviews();
    reviews.unshift(newReview);
    localStorage.setItem('webly_reviews', JSON.stringify(reviews));
    displayReviews(reviews);
    
    reviewForm.reset();
    selectedRating = 0;
    updateStars(0);
    
    alert('✅ Спасибо за отзыв! Он появился в списке.');
    
    setTimeout(() => {
        reviewsList.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
});

function deleteReview(index) {
    if (!confirm('Удалить этот отзыв?')) return;
    
    const reviews = JSON.parse(localStorage.getItem('webly_reviews')) || getDefaultReviews();
    reviews.splice(index, 1);
    localStorage.setItem('webly_reviews', JSON.stringify(reviews));
    displayReviews(reviews);
}

loadReviews();


// ===============================
// ОБРАБОТКА КОНТАКТНОЙ ФОРМЫ (ФИНАЛЬНАЯ ВЕРСИЯ - КЛИК ПО КНОПКЕ)
// ===============================
const TELEGRAM_BOT_TOKEN = '8723856218:AAHOa2Ktl8LQ2UWsjTmtRRKHl0SIpLXw-yM';
const TELEGRAM_CHAT_ID = '8276090058';
const TELEGRAM_USERNAME = 'grinch1111111';

const contactForm = document.getElementById('contactForm');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');

// Функция отправки заявки
async function sendContactForm() {
    const inputs = contactForm.querySelectorAll('.form__input');
    let allFilled = true;
    
    inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            allFilled = false;
            input.style.borderColor = '#ef4444';
        } else {
            input.style.borderColor = '';
        }
    });
    
    if (!allFilled) {
        alert('⚠️ Пожалуйста, заполните все обязательные поля!');
        return;
    }
    
    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const phone = contactForm.querySelector('input[type="tel"]').value.trim();
    const projectType = contactForm.querySelector('select').value;
    const message = contactForm.querySelector('textarea').value.trim() || 'Не указано';
    
    const now = new Date();
    const date = now.toLocaleDateString('ru-RU');
    const time = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    
    const telegramMessage = `🚀 НОВАЯ ЗАЯВКА С САЙТА WEBLY!\n\n👤 Имя: ${name}\n📞 Контакт: ${phone}\n💼 Тип проекта: ${projectType}\n\n💬 Сообщение:\n${message}\n\n━━━━━━━━━━━━━━━━━━━━\n⏰ ${date}, ${time}\n🌐 webly.github.io`;
    
    const fallbackMessage = `Здравствуйте! Я с сайта Webly, хочу обсудить проект:\n\n👤 Имя: ${name}\n📞 Контакт: ${phone}\n💼 Тип проекта: ${projectType}\n\n💬 Сообщение:\n${message}`;
    
    const originalBtnHTML = contactSubmitBtn.innerHTML;
    contactSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправляется...';
    contactSubmitBtn.disabled = true;
    
    // Функция открытия Telegram (резервный вариант)
    function openTelegramFallback() {
        const encodedMessage = encodeURIComponent(fallbackMessage);
        const telegramURL = `https://t.me/${TELEGRAM_USERNAME}?text=${encodedMessage}`;
        
        const link = document.createElement('a');
        link.href = telegramURL;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setTimeout(() => {
            contactForm.reset();
            alert('✅ Telegram открыт!\n\nПросто нажмите "Отправить" в Telegram, и я получу заявку сразу.');
        }, 500);
    }
    
    // Таймаут 5 секунд
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    try {
        const response = await fetch(
            `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
            {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: telegramMessage
                }),
                signal: controller.signal
            }
        );
        
        clearTimeout(timeoutId);
        
        if (response.ok) {
            alert('🎉 Заявка успешно отправлена!\n\n✅ Я свяжусь с вами в течение часа.\n\nЕсли вопрос срочный — напишите в Telegram: @' + TELEGRAM_USERNAME);
            contactForm.reset();
        } else {
            throw new Error('API error');
        }
    } catch (error) {
        clearTimeout(timeoutId);
        console.error('Ошибка отправки:', error);
        
        const userAgrees = confirm(
            '⚠️ Не удалось отправить заявку автоматически.\n\n' +
            '📱 Открыть Telegram чтобы отправить напрямую?\n\n' +
            '(Сообщение уже готово — нужно только нажать "Отправить")'
        );
        
        if (userAgrees) {
            openTelegramFallback();
        } else {
            alert(
                '📞 Свяжитесь со мной любым удобным способом:\n\n' +
                '💬 Telegram: @' + TELEGRAM_USERNAME + '\n' +
                '📧 Email: poluskinartem1@gmail.com\n' +
                '📱 Телефон: +7 (922) 039-58-57'
            );
        }
    } finally {
        contactSubmitBtn.innerHTML = originalBtnHTML;
        contactSubmitBtn.disabled = false;
    }
}

// Обработчик клика по кнопке
if (contactSubmitBtn) {
    contactSubmitBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        sendContactForm();
        return false;
    });
}

// Блокируем отправку формы по Enter
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();
        sendContactForm();
        return false;
    });
    
    // Блокируем submit на всех полях
    const formInputs = contactForm.querySelectorAll('input');
    formInputs.forEach(input => {
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && input.type !== 'textarea') {
                e.preventDefault();
                sendContactForm();
                return false;
            }
        });
    });
}


// ===============================
// ЭФФЕКТ ШАПКИ ПРИ СКРОЛЛЕ
// ===============================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '12px 0';
        if (body.classList.contains('light')) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.background = 'rgba(10, 10, 15, 0.95)';
        }
    } else {
        header.style.padding = '18px 0';
        if (body.classList.contains('light')) {
            header.style.background = 'rgba(255, 255, 255, 0.85)';
        } else {
            header.style.background = 'rgba(10, 10, 15, 0.85)';
        }
    }
});


// ===============================
// АКТИВНАЯ ССЫЛКА В МЕНЮ
// ===============================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (link) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                link.style.color = '#ec4899';
            } else {
                link.style.color = '';
            }
        }
    });
});


// ===============================
// ПРИВЕТСТВИЕ В КОНСОЛИ
// ===============================
console.log('%c⚡ Webly', 'color: #7c3aed; font-size: 48px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
console.log('%cПривет, разработчик! 👋', 'color: #ec4899; font-size: 16px;');
console.log('%cСайт создан Артёмом Полушкиным', 'color: #ffffff; font-size: 14px;');
console.log('%cTelegram: @grinch1111111', 'color: #3b82f6; font-size: 14px;');
console.log('%cНравится сайт? Давай работать! 🚀', 'color: #4ade80; font-size: 14px; font-weight: bold;');