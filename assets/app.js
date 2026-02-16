const dropdowns = document.querySelectorAll('[data-lang-dropdown]');
dropdowns.forEach((dropdown) => {
  const trigger = dropdown.querySelector('[data-lang-trigger]');
  trigger?.addEventListener('click', () => {
    const openNow = dropdown.classList.toggle('open');
    dropdown.setAttribute('aria-expanded', String(openNow));
  });
  document.addEventListener('click', (event) => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove('open');
      dropdown.setAttribute('aria-expanded', 'false');
    }
  });
});

const faqItems = Array.from(document.querySelectorAll('.faq-item'));
faqItems.forEach((item) => {
  const button = item.querySelector('.faq-q');
  button?.addEventListener('click', () => {
    faqItems.forEach((other) => {
      if (other !== item) other.classList.remove('open');
    });
    item.classList.toggle('open');
  });
});

const bars = document.querySelectorAll('.bar > span');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = entry.target.getAttribute('data-value') || '65';
      entry.target.style.width = `${target}%`;
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
bars.forEach((bar) => observer.observe(bar));

const modal = document.getElementById('privacy-modal');
const openers = document.querySelectorAll('[data-open-privacy]');
const closer = modal?.querySelector('.modal-close');
let lastFocus = null;

const trapFocus = (event) => {
  if (!modal?.classList.contains('open') || event.key !== 'Tab') return;
  const focusables = modal.querySelectorAll('a, button, input, [tabindex]:not([tabindex="-1"])');
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  }
  if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('body-lock');
  document.removeEventListener('keydown', handleEsc);
  document.removeEventListener('keydown', trapFocus);
  lastFocus?.focus();
};

const handleEsc = (event) => {
  if (event.key === 'Escape') closeModal();
};

const openModal = (event) => {
  event.preventDefault();
  if (!modal) return;
  lastFocus = event.currentTarget;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('body-lock');
  closer?.focus();
  document.addEventListener('keydown', handleEsc);
  document.addEventListener('keydown', trapFocus);
};

openers.forEach((link) => link.addEventListener('click', openModal));
closer?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
