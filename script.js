/* ========================================
   SCROLL REVEAL & INTERACTIONS
   ======================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      navToggle.classList.toggle('open');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('open');
      });
    });
  }

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optional: observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Animated Statistics Counter
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const statsSection = document.getElementById('achievements');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          statNumbers.forEach(num => {
            const target = +num.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;

            const updateCount = () => {
              current += increment;
              if (current < target) {
                num.innerText = Math.ceil(current);
                requestAnimationFrame(updateCount);
              } else {
                num.innerText = target;
              }
            };
            updateCount();
          });
          animated = true;
        }
      });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
  }

  // Contact Form — sends straight to the owner's inbox via FormSubmit (no server needed on GitHub Pages).
  // NOTE: FormSubmit emails an activation link to arjunrulz1@gmail.com on first use. Click it once to activate, then all messages arrive directly.
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');
  const emailField = document.getElementById('email');
  const replytoMirror = document.getElementById('replyto-mirror');

  if (contactForm && emailField && replytoMirror) {
    emailField.addEventListener('input', () => { replytoMirror.value = emailField.value; });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      if (formMessage) { formMessage.style.color = ''; formMessage.textContent = ''; }

      try {
        const res = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' }
        });
        if (!res.ok) throw new Error('Send failed');
        submitBtn.textContent = 'Message sent';
        if (formMessage) {
          formMessage.style.color = '#38bdf8';
          formMessage.textContent = 'Thank you. Your message has been sent.';
        }
        contactForm.reset();
      } catch (err) {
        submitBtn.textContent = 'Send message';
        if (formMessage) {
          formMessage.style.color = '#f87171';
          formMessage.textContent = 'Something went wrong. Please email arjunrulz1@gmail.com directly.';
        }
      } finally {
        submitBtn.disabled = false;
        setTimeout(() => {
          submitBtn.textContent = 'Send message';
          if (formMessage) formMessage.textContent = '';
        }, 6000);
      }
    });
  }
});
