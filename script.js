// DOM Elements
const navbar = document.getElementById("navbar");
const mobileMenu = document.getElementById("mobile-menu");
const navMenu = document.getElementById("nav-menu");
const backToTop = document.getElementById("back-to-top");
const contactForm = document.getElementById("contact-form");

const typingText = document.querySelector(".typing-text");

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
  const currentText = texts[textIndex];

  if (isDeleting) {
    typingText.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingText.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    typeSpeed = 500; // Pause before typing next text
  }

  setTimeout(typeWriter, typeSpeed);
}

// Mobile menu toggle
function toggleMobileMenu() {
  mobileMenu.classList.toggle("active");
  navMenu.classList.toggle("active");
  document.body.style.overflow = navMenu.classList.contains("active")
    ? "hidden"
    : "";
}

// Close mobile menu when clicking on a link
function closeMobileMenu() {
  mobileMenu.classList.remove("active");
  navMenu.classList.remove("active");
  document.body.style.overflow = "";
}

// Navbar scroll effect
function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

// Back to top button visibility
function handleBackToTopVisibility() {
  if (window.scrollY > 300) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
}

// Smooth scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Active navigation link highlighting
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

// Intersection Observer for animations
function createIntersectionObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");

        // Animate skill bars
        if (entry.target.classList.contains("skills")) {
          animateSkillBars();
        }

        // Animate counter numbers
        if (entry.target.classList.contains("about")) {
          animateCounters();
        }
      }
    });
  }, observerOptions);

  // Observe sections for animation
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    observer.observe(section);
  });
}

// Animate skill progress bars
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress");

  skillBars.forEach((bar) => {
    const width = bar.dataset.width;
    setTimeout(() => {
      bar.style.width = width + "%";
    }, 100);
  });
}

// Animate counter numbers
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");

  counters.forEach((counter) => {
    const target = parseInt(counter.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current);
      }
    }, 16);
  });
}

// Form validation
function validateForm(formData) {
  const errors = {};

  // Name validation
  if (!formData.get("name").trim()) {
    errors.name = "Name is required";
  } else if (formData.get("name").trim().length < 2) {
    errors.name = "Name must be at least 2 characters long";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.get("email").trim()) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(formData.get("email").trim())) {
    errors.email = "Please enter a valid email address";
  }

  // Subject validation
  if (!formData.get("subject").trim()) {
    errors.subject = "Subject is required";
  }

  // Message validation
  if (!formData.get("message").trim()) {
    errors.message = "Message is required";
  } else if (formData.get("message").trim().length < 10) {
    errors.message = "Message must be at least 10 characters long";
  }

  return errors;
}

// Display form errors
function displayFormErrors(errors) {
  // Clear previous errors
  document.querySelectorAll(".form-error").forEach((error) => {
    error.textContent = "";
  });
  document.querySelectorAll(".form-group").forEach((group) => {
    group.classList.remove("error");
  });

  // Display new errors
  Object.keys(errors).forEach((field) => {
    const errorElement = document.getElementById(`${field}-error`);
    const formGroup = errorElement.closest(".form-group");

    if (errorElement) {
      errorElement.textContent = errors[field];
      formGroup.classList.add("error");
    }
  });
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const errors = validateForm(formData);

  if (Object.keys(errors).length > 0) {
    displayFormErrors(errors);
    return;
  }

  // Clear any previous errors
  displayFormErrors({});

  // Simulate form submission (replace with actual submission logic)
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const originalText = submitButton.innerHTML;

  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitButton.disabled = true;

  setTimeout(() => {
    // Show success message
    alert("Thank you for your message! I'll get back to you soon.");
    contactForm.reset();

    // Reset button
    submitButton.innerHTML = originalText;
    submitButton.disabled = false;
  }, 2000);
}

// Add smooth scroll to navigation links
function addSmoothScrollToNavLinks() {
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });

        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });
}

// Initialize parallax effect for hero section
function initParallax() {
  const hero = document.querySelector(".hero");

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;

    if (hero && scrolled < hero.offsetHeight) {
      hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
  });
}

// Add hover effects to project cards
function addProjectCardEffects() {
  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
}

// Add loading animation
function addLoadingAnimation() {
  window.addEventListener("load", () => {
    document.body.classList.add("loaded");

    // Trigger typing animation after page load
    setTimeout(() => {
      typeWriter();
    }, 500);
  });
}

// Event Listeners
document.addEventListener("DOMContentLoaded", function () {
  // Initialize functions
  createIntersectionObserver();
  addSmoothScrollToNavLinks();
  addProjectCardEffects();
  addLoadingAnimation();

  // Mobile menu toggle
  mobileMenu.addEventListener("click", toggleMobileMenu);

  // Close mobile menu when clicking on nav links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Back to top button
  backToTop.addEventListener("click", scrollToTop);

  // Form submission
  contactForm.addEventListener("submit", handleFormSubmit);

  // Add input event listeners for real-time validation
  const formInputs = contactForm.querySelectorAll("input, textarea");
  formInputs.forEach((input) => {
    input.addEventListener("blur", function () {
      const formData = new FormData(contactForm);
      const errors = validateForm(formData);

      // Only show error for this specific field
      const fieldName = this.name;
      const fieldError = {};
      if (errors[fieldName]) {
        fieldError[fieldName] = errors[fieldName];
      }

      displayFormErrors(fieldError);
    });

    input.addEventListener("input", function () {
      // Clear error when user starts typing
      const formGroup = this.closest(".form-group");
      const errorElement = formGroup.querySelector(".form-error");

      if (errorElement.textContent) {
        errorElement.textContent = "";
        formGroup.classList.remove("error");
      }
    });
  });
});

// Scroll event listeners
window.addEventListener("scroll", function () {
  handleNavbarScroll();
  handleBackToTopVisibility();
  updateActiveNavLink();
});

// Resize event listener
window.addEventListener("resize", function () {
  // Close mobile menu on resize
  if (window.innerWidth > 768) {
    closeMobileMenu();
  }
});

// Keyboard navigation support
document.addEventListener("keydown", function (e) {
  // Close mobile menu with Escape key
  if (e.key === "Escape" && navMenu.classList.contains("active")) {
    closeMobileMenu();
  }

  // Navigate sections with arrow keys when focused
  if (document.activeElement.classList.contains("nav-link")) {
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const currentIndex = navLinks.indexOf(document.activeElement);

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % navLinks.length;
      navLinks[nextIndex].focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIndex =
        currentIndex === 0 ? navLinks.length - 1 : currentIndex - 1;
      navLinks[prevIndex].focus();
    }
  }
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Apply throttling to scroll events
window.addEventListener(
  "scroll",
  throttle(function () {
    handleNavbarScroll();
    handleBackToTopVisibility();
    updateActiveNavLink();
  }, 16)
); // ~60fps

// Add CSS class for JavaScript-enabled styling
document.documentElement.classList.add("js-enabled");

// Service Worker registration for PWA features (optional)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {});
}

// Add subtle animations to elements as they come into view
const animatedElements = document.querySelectorAll(
  ".skill-item, .project-card, .timeline-item, .contact-item"
);

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const elementObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }, index * 100); // Stagger animation
    }
  });
}, observerOptions);

// Initially hide elements and observe them
animatedElements.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(30px)";
  element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  elementObserver.observe(element);
});

// Add easter egg: Konami code
let konamiCode = [];
const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener("keydown", function (e) {
  konamiCode.push(e.keyCode);

  if (konamiCode.length > konami.length) {
    konamiCode.shift();
  }

  if (konamiCode.join(",") === konami.join(",")) {
    // Easter egg activated
    document.body.style.animation = "rainbow 2s infinite";
    setTimeout(() => {
      document.body.style.animation = "";
    }, 5000);
    konamiCode = [];
  }
});

// Add rainbow animation for easter egg
const rainbowCSS = `
@keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
}
`;

const style = document.createElement("style");
style.textContent = rainbowCSS;
document.head.appendChild(style);

document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll("#mobile-menu a");

  mobileMenuButton.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");

    // Animate hamburger to X
    const spans = mobileMenuButton.querySelectorAll("span");
    if (mobileMenu.classList.contains("hidden")) {
      // Reset to hamburger
      spans[0].style.transform = "";
      spans[1].style.opacity = "";
      spans[2].style.transform = "";
    } else {
      // Transform to X
      spans[0].style.transform = "translateY(6px) rotate(45deg)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "translateY(-6px) rotate(-45deg)";
    }
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      mobileMenu.classList.add("hidden");
      // Reset hamburger icon
      const spans = mobileMenuButton.querySelectorAll("span");
      spans[0].style.transform = "";
      spans[1].style.opacity = "";
      spans[2].style.transform = "";
    });
  });
});
