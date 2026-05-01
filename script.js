document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Typing Effect for Hero Section ---
  const typingTextElement = document.querySelector('.typing-text');
  const roles = [
    "Cyber Security Undergraduate",
    "Network Analyst",
    "AI Builder"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;
  let erasingDelay = 50;
  let newTextDelay = 2000;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      // Remove char
      typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = erasingDelay;
    } else {
      // Add char
      typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 100; // Normal typing speed
    }

    // If word is complete
    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingDelay = newTextDelay; // Pause at the end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingDelay = 500; // Pause before typing new word
    }

    setTimeout(type, typingDelay);
  }

  // Start typing effect
  if (roles.length > 0) {
    setTimeout(type, 1000);
  }

  // --- 2. Scroll Reveal Animation ---
  const fadeElements = document.querySelectorAll('.fade-in');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Optional: stop observing once revealed
      }
    });
  }, observerOptions);

  fadeElements.forEach(element => {
    observer.observe(element);
  });

  // --- 3. Navbar Sticky Effect & Active State ---
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- 4. Mobile Menu Toggle ---
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Close mobile menu when a link is clicked
  const mobileLinks = document.querySelectorAll('.nav-links li a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    });
  });

});
