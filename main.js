

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Анимация при скролле
function animateOnScroll() {
    const elements = document.querySelectorAll('.hero-content, .about-content > div, .service-card, .advantage, .contact-content > div, .case-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
            element.classList.add('animate-fadeIn');
        }
    });
}

// Инициализация анимаций
window.addEventListener('load', function() {
    const animatedElements = document.querySelectorAll('.hero-content, .about-content > div, .service-card, .advantage, .contact-content > div, .case-card');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();
});

// Форма обратной связи
const contactForm = document.getElementById('consultationForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Анимация отправки
        submitBtn.innerHTML = 'Отправка... <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Имитация отправки
        setTimeout(() => {
            submitBtn.innerHTML = 'Отправлено! <i class="fas fa-check"></i>';
            
            // Анимация успешной отправки
            submitBtn.classList.add('pulse');
            
            // Сброс формы через 3 секунды
            setTimeout(() => {
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('pulse');
            }, 3000);
        }, 1500);
    });
}

// Адаптивный хедер
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'var(--primary)';
        header.style.padding = '1rem 0';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.background = 'transparent';
        header.style.padding = '2rem 0';
        header.style.boxShadow = 'none';
    }
});