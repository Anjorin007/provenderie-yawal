// Navbar scroll effect
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nom = document.getElementById('nom').value;
            const telephone = document.getElementById('telephone').value;
            const email = document.getElementById('email')?.value || '';
            const service = document.getElementById('service')?.value || '';
            const message = document.getElementById('message').value;

            // Create WhatsApp message
            let whatsappMessage = `Bonjour Provenderie Yawal,\n\n`;
            whatsappMessage += `*Nom:* ${nom}\n`;
            whatsappMessage += `*Téléphone:* ${telephone}\n`;
            if (email) whatsappMessage += `*Email:* ${email}\n`;
            if (service) whatsappMessage += `*Service souhaité:* ${service}\n`;
            whatsappMessage += `\n*Message:*\n${message}`;

            // Encode and redirect to WhatsApp
            const encodedMessage = encodeURIComponent(whatsappMessage);
            window.open(`https://wa.me/22901663153?text=${encodedMessage}`, '_blank');

            // Show success message
            alert('Merci ! Vous allez être redirigé vers WhatsApp pour finaliser votre demande.');

            // Reset form
            contactForm.reset();
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .product-card, .contact-item, .faq-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                // Close other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });

    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
});

// Product order function
function orderProduct(productName) {
    const message = `Bonjour Provenderie Yawal,\n\nJe suis intéressé(e) par le produit suivant :\n*${productName}*\n\nMerci de me fournir plus d'informations (prix, disponibilité, livraison).`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/22901663153?text=${encodedMessage}`, '_blank');
}

// Service inquiry function
function inquireService(serviceName) {
    const message = `Bonjour Provenderie Yawal,\n\nJe souhaite avoir plus d'informations sur le service :\n*${serviceName}*\n\nMerci de me contacter.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/22901663153?text=${encodedMessage}`, '_blank');
}

// Formation registration function
function registerFormation() {
    const message = `Bonjour Provenderie Yawal,\n\nJe souhaite m'inscrire à votre prochaine session de formation en élevage.\n\nMerci de me fournir les informations sur les dates, tarifs et le programme.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/22901663153?text=${encodedMessage}`, '_blank');
}
