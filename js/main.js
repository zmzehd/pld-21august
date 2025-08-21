document.addEventListener('DOMContentLoaded', () => {
  // Nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
      navMenu.classList.remove('active');
    });
  });

  // Testimonial slider
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('dots');
  let index = 0;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.addEventListener('click', () => showSlide(i));
    dotsContainer.appendChild(dot);
  });

  function showSlide(i) {
    index = i;
    slides.forEach((s, idx) => {
      s.style.transform = `translateX(${100 * (idx - index)}%)`;
    });
    document.querySelectorAll('.dot').forEach((d, idx) => {
      d.classList.toggle('active', idx === index);
    });
  }

  showSlide(0);
  document.getElementById('prev-btn').addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });
  document.getElementById('next-btn').addEventListener('click', () => {
    index = (index + 1) % slides.length;
    showSlide(index);
  });
  setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
  }, 5000);

  // Contact form
  const form = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      formMessage.textContent = 'Please fill in all fields.';
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      return;
    }
    formMessage.textContent = `Thank you, ${name}! We received your message.`;
    localStorage.setItem('username', name);
    form.reset();
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
});
