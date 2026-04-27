/* MDM — main.js */

// ── Nav: scroll state ──────────────────────────
const header = document.querySelector('.site-header');
const updateNav = () => header.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ── Nav: mobile toggle ─────────────────────────
const toggle   = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on link click or Escape
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

function closeMenu() {
  navLinks.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// ── Scroll animations ──────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── Contact form → mailto ──────────────────────
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const email = form.querySelector('#email');
    if (!email.value.trim() || !email.validity.valid) {
      email.classList.add('error');
      email.focus();
      setTimeout(() => email.classList.remove('error'), 2000);
      return;
    }

    const company = form.querySelector('#company').value.trim();
    const website = form.querySelector('#website').value.trim();
    const message = form.querySelector('#message').value.trim();

    const body = [
      company ? `Company: ${company}`   : null,
      website ? `Website: ${website}`   : null,
      `Email: ${email.value.trim()}`,
      message ? `\nMessage:\n${message}` : null,
    ].filter(Boolean).join('\n');

    const subject = encodeURIComponent(
      'Free SEO Analysis Request' + (company ? ` — ${company}` : '')
    );

    window.location.href =
      `mailto:malmdigitalmarketing.mdm@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  });
}
