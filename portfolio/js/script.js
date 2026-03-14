/* ═══════════════════════════════════════════════════════════
   AHMED HASSAN — PORTFOLIO JAVASCRIPT
   Premium Animations & Interactions
═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 0. Page Loader ─────────────────────────────────────── */
  const loader = document.getElementById('page-loader');
  const loaderFill = document.querySelector('.loader-fill');

  // Simulate loading progress
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 100) progress = 100;
    
    if (loaderFill) {
      loaderFill.style.width = `${progress}%`;
    }

    if (progress === 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => loader.style.display = 'none', 600);
        
        // Trigger initial entrance animations
        document.querySelectorAll('#home .reveal-left, #home .reveal-right, #home .reveal-up').forEach(el => {
          el.classList.add('visible');
        });
        
        initTypingEffect();
        animateCounters();
      }, 500);
    }
  }, 100);


  /* ─── 1. Theme Toggle ────────────────────────────────────── */
  const themeToggle = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  
  if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
    htmlEl.setAttribute('data-theme', 'light');
  } else {
    htmlEl.setAttribute('data-theme', 'dark');
  }

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Refresh particle colors based on theme
    initParticles(newTheme);
  });


  /* ─── 2. Navbar & Mobile Menu ────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('nav-links');
  const navLinksItems = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');

  // Scroll events for Navbar and Back to Top
  window.addEventListener('scroll', () => {
    // Navbar glass effect
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.add('scrolled'); // Keep minimal glass even at top, or remove if preferred: navbar.classList.remove('scrolled');
      // For this luxury look, keeping it scrolled gives a solid border, but let's make it truly dynamic:
      if(window.scrollY < 20) navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    // Active link highlighting
    updateActiveNavLink();
  });

  // Mobile Menu Toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksList.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksList.classList.remove('open');
    });
  });

  // Back to Top click
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Update active nav link based on scroll position
  function updateActiveNavLink() {
    let current = '';
    const sections = document.querySelectorAll('.section, .hero-section');
    const scrollY = window.scrollY;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinksItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  }


  /* ─── 3. Typing Effect ───────────────────────────────────── */
  function initTypingEffect() {
    const typedTextSpan = document.getElementById("typed-text");
    const cursorSpan = document.querySelector(".cursor-blink");
    
    if(!typedTextSpan) return;

    const textArray = [
      "Backend .NET Developer", 
      "API Architect", 
      "Software Engineer", 
      "Data Modeler",
      "Problem Solver"
    ];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
      if (charIndex < textArray[textArrayIndex].length) {
        if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
      } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
      }
    }

    function erase() {
      if (charIndex > 0) {
        if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
        charIndex--;
        setTimeout(erase, erasingDelay);
      } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if(textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
      }
    }

    // Start typing effect
    setTimeout(type, newTextDelay + 250);
  }


  /* ─── 4. Scroll Intersection Observer (Reveals) ──────────── */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        // Check for delay data attribute
        const delay = el.getAttribute('data-delay');
        if (delay) {
          setTimeout(() => {
            el.classList.add('visible');
          }, delay);
        } else {
          el.classList.add('visible');
        }
        observer.unobserve(el); // Only reveal once
      }
    });
  };

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
  
  // Don't observe hero elements since they animate on load
  revealElements.forEach(el => {
    if(!el.closest('#home')) {
      revealObserver.observe(el);
    }
  });


  /* ─── 5. Number Counters Animation ───────────────────────── */
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // The lower the slower

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const inc = target / speed;
      let count = 0;

      const updateCount = () => {
        count += inc;
        if (count < target) {
          counter.innerText = Math.ceil(count);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };

      updateCount();
    });
  }


  /* ─── 6. Skill Bars Animation on Scroll ──────────────────── */
  const skillFills = document.querySelectorAll('.skill-fill');
  
  const skillCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
        observer.unobserve(bar);
      }
    });
  };

  const skillObserver = new IntersectionObserver(skillCallback, { threshold: 0.5 });
  
  skillFills.forEach(fill => skillObserver.observe(fill));


  /* ─── 7. Testimonials Slider ─────────────────────────────── */
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const dotsContainer = document.getElementById('testimonial-dots');
  
  if (track) {
    const cards = document.querySelectorAll('.testimonial-card');
    const cardsCount = cards.length;
    let currentIndex = 0;

    // Create dots
    for(let i=0; i<cardsCount; i++) {
        const dot = document.createElement('div');
        dot.classList.add('t-dot');
        if(i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            currentIndex = i;
            updateSlider();
        });
        dotsContainer.appendChild(dot);
    }

    const allDots = document.querySelectorAll('.t-dot');

    function updateSlider() {
      // Calculate transform relying on 100% width per card
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      
      // Update dots
      allDots.forEach(dot => dot.classList.remove('active'));
      allDots[currentIndex].classList.add('active');
    }

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex === cardsCount - 1) ? 0 : currentIndex + 1;
      updateSlider();
    });

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex === 0) ? cardsCount - 1 : currentIndex - 1;
      updateSlider();
    });

    // Auto slide optional (disabled for now intentionally for a calm UI)
  }


  /* ─── 8. Contact Form Handling ───────────────────────────── */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      
      // Loading state
      btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i><span>Sending...</span>';
      
      // Simulate API call
      setTimeout(() => {
        form.reset();
        btn.innerHTML = originalText;
        formStatus.className = 'form-status success';
        formStatus.innerText = 'Message sent successfully! I will get back to you soon.';
        
        setTimeout(() => {
          formStatus.innerText = '';
          formStatus.className = 'form-status';
        }, 5000);
      }, 1500);
    });
  }


  /* ─── 9. Particles Background ────────────────────────────── */
  function initParticles(theme) {
    const canvas = document.getElementById('particles-canvas');
    if(!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Set canvas dimensions
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // Determine colors based on theme
    const darkPalette = ['rgba(79, 142, 247, 0.4)', 'rgba(124, 92, 191, 0.4)', 'rgba(34, 211, 238, 0.4)'];
    const lightPalette = ['rgba(79, 142, 247, 0.6)', 'rgba(124, 92, 191, 0.5)', 'rgba(34, 211, 238, 0.6)'];
    const currentColors = theme === 'light' ? lightPalette : darkPalette;

    class Particle {
      constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.size = Math.random() * 2 + 0.5;
          this.speedX = (Math.random() - 0.5) * 0.4;
          this.speedY = (Math.random() - 0.5) * 0.4;
          this.color = currentColors[Math.floor(Math.random() * currentColors.length)];
      }

      update() {
          this.x += this.speedX;
          this.y += this.speedY;

          if (this.x > width) this.x = 0;
          if (this.x < 0) this.x = width;
          if (this.y > height) this.y = 0;
          if (this.y < 0) this.y = height;
      }

      draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.fill();
      }
    }

    const particlesArray = [];
    // Adjust number of particles based on screen width for performance
    const particlesCount = width > 768 ? 60 : 30;

    for (let i = 0; i < particlesCount; i++) {
        particlesArray.push(new Particle());
    }

    let animationId;
    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        
        // Connect particles with very faint lines if close
        for (let i = 0; i < particlesArray.length; i++) {
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.beginPath();
                    // Line opacity depends on distance
                    const opacity = theme === 'light' ? 
                         0.08 * (1 - distance/150) : 
                         0.05 * (1 - distance/150);
                         
                    ctx.strokeStyle = `rgba(79, 142, 247, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Stop previous animation if re-initing
    if(window.particleAnimId) cancelAnimationFrame(window.particleAnimId);
    animate();
    window.particleAnimId = animationId;
  }

  // Initialize particles with starting theme
  initParticles(htmlEl.getAttribute('data-theme'));

});
