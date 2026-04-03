document.addEventListener("DOMContentLoaded", () => {
    // 1. Smooth page load fade-in
    document.body.classList.add('loaded');
  
    // 2. Custom Cursor Logic
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
  
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
  
    // Add hover state to interactive elements
    const interactives = document.querySelectorAll('a, button, .custom-hover');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  
    // 3. Navbar Scroll Blur
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  
    // 4. Page Transitions on Links
    const internalLinks = document.querySelectorAll('a[href^="/"], a[href^="./"], a[href^="."] , a[href^="index"], a[href^="menu"], a[href^="about"], a[href^="gallery"], a[href^="contact"]');
    
    internalLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        // Exclude links with target="_blank" or hash links
        if (link.target === "_blank" || link.getAttribute('href').startsWith('#')) return;
        
        e.preventDefault();
        const targetUrl = link.getAttribute('href');
        
        // Fade out
        document.body.classList.remove('loaded');
        
        setTimeout(() => {
          window.location.href = targetUrl;
        }, 500); // Matches the CCS opacity transition
      });
    });
  
    // 5. Intersection Observer for Scroll Animations
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px', // Trigger slightly before element comes into view
      threshold: 0.1
    };
  
    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // For stagger groups, apply delay incrementally to children
            if (entry.target.classList.contains('stagger-group')) {
                const items = entry.target.querySelectorAll('.stagger-item');
                items.forEach((item, index) => {
                    item.style.transitionDelay = `${index * 0.15}s`;
                });
            }
            
            observer.unobserve(entry.target); // Run animation once
        }
      });
    }, observerOptions);
  
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale, .stagger-group');
    revealElements.forEach(el => scrollObserver.observe(el));
  
    // 6. Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
  
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            mobileMenuToggle.innerHTML = navLinks.classList.contains('open') ? '✕' : '☰';
        });
    }

    // 7. Micro-interactions: Magnetic Button Effect
    const magneticBtns = document.querySelectorAll('.btn-reserve');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });
});
