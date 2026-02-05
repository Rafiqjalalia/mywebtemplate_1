// === CURSOR ===
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.5;
  cursorY += (mouseY - cursorY) * 0.5;
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  
  requestAnimationFrame(animateCursor);
}

animateCursor();

// Cursor hover effects
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(0)';
    follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    follower.style.borderColor = '#7c3aed';
  });
  
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.borderColor = 'white';
  });
});

// === SCROLL PROGRESS ===
function updateScrollProgress() {
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.querySelector('.scroll-progress').style.width = progress + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// === HEADER ===
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  if (currentScroll > lastScroll && currentScroll > 500) {
    header.style.transform = 'translateY(-100%)';
  } else {
    header.style.transform = 'translateY(0)';
  }
  
  lastScroll = currentScroll;
});

// === MOBILE MENU ===
const menuBtn = document.getElementById('menu-btn');
const sideMenu = document.getElementById('side-menu');
let isMenuOpen = false;

menuBtn.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;
  
  if (isMenuOpen) {
    sideMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
    menuBtn.querySelector('span').textContent = 'CLOSE';
  } else {
    sideMenu.classList.remove('active');
    document.body.style.overflow = '';
    menuBtn.querySelector('span').textContent = 'MENU';
  }
});

// Close menu on link click
document.querySelectorAll('.menu-link').forEach(link => {
  link.addEventListener('click', () => {
    sideMenu.classList.remove('active');
    document.body.style.overflow = '';
    menuBtn.querySelector('span').textContent = 'MENU';
    isMenuOpen = false;
  });
});

// Close menu on overlay click
document.querySelector('.menu-overlay')?.addEventListener('click', () => {
  sideMenu.classList.remove('active');
  document.body.style.overflow = '';
  menuBtn.querySelector('span').textContent = 'MENU';
  isMenuOpen = false;
});

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') {
      e.preventDefault();
      return;
    }
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});

// === SCROLL ANIMATIONS ===
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.service-card, .project-card, .award-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
  observer.observe(el);
});

// === STAT COUNTER ===
function animateCounter(element, target) {
  const duration = 2000;
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + (target > 50 ? '+' : '');
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + (target > 50 ? '+' : '');
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-number').forEach(stat => {
        const target = parseInt(stat.textContent);
        animateCounter(stat, target);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroRight = document.querySelector('.hero-right');
if (heroRight) statsObserver.observe(heroRight);

// === TESTIMONIAL SLIDER ===
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(n) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  currentSlide = (n + slides.length) % slides.length;
  
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => showSlide(index));
});

// Auto-advance slides
setInterval(() => {
  showSlide(currentSlide + 1);
}, 5000);

// === FORM SUBMISSION ===
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const btn = contactForm.querySelector('.btn-submit');
    const originalText = btn.textContent;
    
    btn.textContent = 'Sending...';
    btn.disabled = true;
    
    setTimeout(() => {
      btn.textContent = 'Message Sent!';
      contactForm.reset();
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 2000);
      
      alert('Thank you! Your message has been sent.');
    }, 1500);
  });
}

// === PROJECT CARD TILT ===
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// === PAGE LOAD ===
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
  window.scrollTo(0, 0);
});

// === CONSOLE MESSAGE ===
console.log('%c👋 Welcome!', 'font-size: 20px; font-weight: bold; color: #7c3aed;');
console.log('%cPortfolio by Alex Morgan', 'font-size: 14px; color: #999;');
