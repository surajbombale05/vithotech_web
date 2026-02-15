// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        this.classList.toggle('active');
    });
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value,
            timestamp: new Date().toLocaleString()
        };

        // Display in console (for testing)
        console.log('Form submitted:', formData);

        // Show success message
        formSuccess.classList.add('active');

        // Reset form
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.classList.remove('active');
        }, 5000);

        /* ========================================
           HOW TO RECEIVE FORM SUBMISSIONS:
           ========================================
           
           OPTION 1: Send to Your Email (Recommended for Small Business)
           -------------------------------------------------------------
           Use a service like Formspree, EmailJS, or Web3Forms:
           
           // Example with Formspree (https://formspree.io):
           fetch('https://formspree.io/f/YOUR_FORM_ID', {
               method: 'POST',
               body: JSON.stringify(formData),
               headers: {
                   'Content-Type': 'application/json'
               }
           }).then(response => {
               if (response.ok) {
                   formSuccess.classList.add('active');
                   contactForm.reset();
               }
           });
           
           
           OPTION 2: Google Sheets Integration (Free & Easy)
           --------------------------------------------------
           Use Google Apps Script to send form data to Google Sheets:
           
           1. Create a Google Sheet
           2. Go to Extensions > Apps Script
           3. Paste this code:
           
           function doPost(e) {
               var sheet = SpreadsheetApp.getActiveSheet();
               var data = JSON.parse(e.postData.contents);
               sheet.appendRow([
                   new Date(),
                   data.name,
                   data.email,
                   data.phone,
                   data.service,
                   data.message
               ]);
               return ContentService.createTextOutput(JSON.stringify({result: 'success'}))
                   .setMimeType(ContentService.MimeType.JSON);
           }
           
           4. Deploy as Web App and copy the URL
           5. Replace the fetch URL below:
           
           fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
               method: 'POST',
               body: JSON.stringify(formData)
           });
           
           
           OPTION 3: EmailJS (No Backend Required)
           ----------------------------------------
           1. Sign up at https://www.emailjs.com/
           2. Create email template
           3. Add this before </head> in HTML:
              <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
           4. Initialize EmailJS:
           
           emailjs.init('YOUR_PUBLIC_KEY');
           emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
               .then(function(response) {
                   console.log('SUCCESS!', response);
                   formSuccess.classList.add('active');
               });
           
           
           OPTION 4: WhatsApp Integration (Instant Notification)
           ------------------------------------------------------
           Send form data directly to your WhatsApp:
           
           const whatsappNumber = '919876543210'; // Your number with country code
           const message = `New Form Submission!
           
           Name: ${formData.name}
           Email: ${formData.email}
           Phone: ${formData.phone}
           Service: ${formData.service}
           Message: ${formData.message}`;
           
           window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
           
           
           OPTION 5: Your Own Backend (Most Professional)
           ----------------------------------------------
           If you have your own server (Node.js/PHP/Python):
           
           fetch('https://yourwebsite.com/api/contact', {
               method: 'POST',
               headers: {
                   'Content-Type': 'application/json',
               },
               body: JSON.stringify(formData),
           })
           .then(response => response.json())
           .then(data => {
               formSuccess.classList.add('active');
               contactForm.reset();
           })
           .catch((error) => {
               console.error('Error:', error);
               alert('Failed to send message. Please try again.');
           });
           
           ========================================
           RECOMMENDATION:
           ========================================
           For quick setup: Use EmailJS or Formspree
           For free solution: Use Google Sheets integration
           For instant alerts: Use WhatsApp integration
           
        */
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .portfolio-item, .about-feature');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Set initial state for animated elements
document.querySelectorAll('.service-card, .portfolio-item, .about-feature').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Run animation on scroll
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Particle effect for hero section (optional enhancement)
function createParticles() {
    const hero = document.querySelector('.hero');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(99, 102, 241, 0.3);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${5 + Math.random() * 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
        `;
        hero.appendChild(particle);
    }
}

// Uncomment to enable particles
// createParticles();

// Add cursor effect (optional)
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid #6366f1;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.2s ease;
    display: none;
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
});

// Show cursor on desktop
if (window.innerWidth > 968) {
    cursor.style.display = 'block';
}

// Scale cursor on hover over clickable elements
document.querySelectorAll('a, button, .service-card, .portfolio-item').forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursor.style.borderColor = '#ec4899';
    });
    
    element.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.borderColor = '#6366f1';
    });
});

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    counters.forEach(counter => {
        const target = counter.innerText;
        let count = 0;
        const isPercentage = target.includes('%');
        const isPlusSign = target.includes('+');
        const numericTarget = parseInt(target.replace(/[^0-9]/g, ''));
        
        const updateCount = () => {
            const increment = numericTarget / speed;
            
            if (count < numericTarget) {
                count += increment;
                if (isPercentage) {
                    counter.innerText = Math.ceil(count) + '%';
                } else if (isPlusSign) {
                    counter.innerText = Math.ceil(count) + '+';
                } else {
                    counter.innerText = Math.ceil(count);
                }
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target;
            }
        };
        
        // Only animate when the element is in view
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCount();
                observer.disconnect();
            }
        });
        
        observer.observe(counter);
    });
}

// Run counter animation on load
window.addEventListener('load', animateCounters);

// Log message for developers
console.log('%c🚀 VithoTech Website', 'color: #6366f1; font-size: 24px; font-weight: bold;');
console.log('%cBuilt with modern web technologies', 'color: #6b7280; font-size: 14px;');
console.log('%cInterested in working with us? Visit #contact section!', 'color: #ec4899; font-size: 14px;');