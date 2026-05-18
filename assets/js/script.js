document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const subscribeForm = document.getElementById('subscribe-form');
    const subscribeMessage = document.querySelector('.subscribe-message');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const emailInput = subscribeForm.querySelector('input[type="email"]');
            const email = emailInput?.value?.trim();

            if (!email) {
                subscribeMessage.textContent = 'Please enter a valid email address.';
                return;
            }

            emailInput.value = '';
            subscribeMessage.textContent = 'Thanks for subscribing! We will keep you updated.';
        });
    }
});
