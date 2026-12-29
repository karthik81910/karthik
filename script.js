const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navLinks.classList.toggle('is-open', !isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navLinks.classList.remove('is-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const typedRole = document.querySelector('.typed-role');
const roles = ['Full Stack Developer', 'Web Developer', 'Python Programmer', 'Problem Solver'];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = false;

  const typeNext = () => {
    const currentRole = roles[roleIndex];
    if (deleting) {
      characterIndex -= 1;
      typedRole.textContent = currentRole.slice(0, characterIndex);
      if (characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(typeNext, 250);
        return;
      }
      window.setTimeout(typeNext, 42);
      return;
    }

    characterIndex += 1;
    typedRole.textContent = roles[roleIndex].slice(0, characterIndex);
    if (characterIndex === roles[roleIndex].length) {
      deleting = true;
      window.setTimeout(typeNext, 1500);
      return;
    }
    window.setTimeout(typeNext, 68);
  };

  window.setTimeout(typeNext, 1700);
}

const revealTargets = document.querySelectorAll(
  '.about-content, .about-aside, .skill-card, .project-card, .education-card, .contact-socials, .contact-form'
);
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealTargets.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}

const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  if (formData.get('_honey')) return;

  const formStatus = document.querySelector('#form-status');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const senderName = String(formData.get('name')).trim();
  const previousButtonText = submitButton.innerHTML;
  const submission = Object.fromEntries(formData.entries());
  submission._subject = `Portfolio message from ${senderName}`;
  submission._template = 'table';

  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  formStatus.textContent = 'Sending your message…';

  try {
    const response = await fetch('https://formsubmit.co/ajax/karthiksql1234@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(submission),
    });
    const result = await response.json();
    if (!response.ok || result.success === false || result.success === 'false') {
      throw new Error('Message could not be sent right now. Please email Karthik directly.');
    }

    formStatus.textContent = 'Message sent successfully. Thanks for reaching out!';
    contactForm.reset();
  } catch {
    formStatus.textContent = 'Message could not be sent. Please email karthiksql1234@gmail.com directly.';
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = previousButtonText;
  }
});
