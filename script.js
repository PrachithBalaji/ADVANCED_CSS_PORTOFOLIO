// Small progressive enhancements. Core navigation and form fields work without JavaScript.
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = document.querySelector('#form-status');
    if (!form.reportValidity()) {
      status.textContent = 'Please complete the required fields correctly.';
      return;
    }
    status.textContent = 'Form validation succeeded. This demo does not send your message.';
    form.reset();
  });
}
