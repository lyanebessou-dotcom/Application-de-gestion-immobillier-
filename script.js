// Navigation Active State
class Navigation {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.navbar = document.querySelector('.navbar');
        this.init();
    }
    
    init() {
        // Smooth scrolling for navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.slice(1);
                    const targetSection = document.getElementById(targetId);
                    
                    if (targetSection) {
                        const offsetTop = targetSection.offsetTop - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                    
                    // Update active state
                    this.navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            });
        });
        
        // Update active state on scroll
        window.addEventListener('scroll', () => this.updateActiveState());
        
        // Navbar background on scroll
        window.addEventListener('scroll', () => this.updateNavbarBackground());
    }
    
    updateActiveState() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    updateNavbarBackground() {
        if (window.scrollY > 50) {
            this.navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            this.navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            this.navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            this.navbar.style.boxShadow = 'none';
        }
    }
}

// Mobile Menu
class MobileMenu {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.isOpen = false;
        this.init();
    }
    
    init() {
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => this.toggleMenu());
        }
        
        // Close menu when clicking on a link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.hamburger.contains(e.target) && !this.navMenu.contains(e.target)) {
                this.closeMenu();
            }
        });
    }
    
    toggleMenu() {
        this.isOpen = !this.isOpen;
        this.updateMenuState();
    }
    
    closeMenu() {
        this.isOpen = false;
        this.updateMenuState();
    }
    
    updateMenuState() {
        if (this.isOpen) {
            this.navMenu.classList.add('active');
            this.hamburger.classList.add('active');
        } else {
            this.navMenu.classList.remove('active');
            this.hamburger.classList.remove('active');
        }
    }
}

// Activities Tabs
class ActivitiesTabs {
    constructor() {
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.tabPanes = document.querySelectorAll('.tab-pane');
        this.init();
    }
    
    init() {
        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;
                this.switchTab(targetTab);
            });
        });
    }
    
    switchTab(targetTab) {
        // Update buttons
        this.tabBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === targetTab) {
                btn.classList.add('active');
            }
        });
        
        // Update panes
        this.tabPanes.forEach(pane => {
            pane.classList.remove('active');
            setTimeout(() => {
                if (pane.id === targetTab) {
                    pane.classList.add('active');
                }
            }, 100);
        });
    }
}

// Form Handling
class FormHandler {
    constructor() {
        this.bookingForm = document.querySelector('.booking-form');
        this.contactForm = document.querySelector('.contact-form');
        this.init();
    }
    
    init() {
        if (this.bookingForm) {
            this.bookingForm.addEventListener('submit', (e) => this.handleBooking(e));
        }
        
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => this.handleContact(e));
        }
    }
    
    handleBooking(e) {
        e.preventDefault();
        
        const formData = new FormData(this.bookingForm);
        const bookingData = {
            typeLogement: this.bookingForm.querySelector('select').value,
            duree: this.bookingForm.querySelectorAll('select')[1].value,
            dateDebut: this.bookingForm.querySelector('input[type="date"]').value,
            budget: this.bookingForm.querySelector('input[type="number"]').value,
            nom: this.bookingForm.querySelectorAll('input[type="text"]')[0].value,
            email: this.bookingForm.querySelector('input[type="email"]').value,
            telephone: this.bookingForm.querySelector('input[type="tel"]').value,
            zone: this.bookingForm.querySelectorAll('select')[2].value,
            message: this.bookingForm.querySelector('textarea').value,
            newsletter: this.bookingForm.querySelector('input[type="checkbox"]').checked
        };
        
        console.log('Demande de réservation:', bookingData);
        
        // Show loading state
        const submitBtn = this.bookingForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Reset form
            this.bookingForm.reset();
            
            // Show success message
            this.showNotification('Votre demande de réservation a été envoyée avec succès! Nous vous contacterons sous 24h.', 'success');
            
            // Track lead generation
            this.trackLeadGeneration(bookingData);
        }, 2000);
    }
    
    handleContact(e) {
        e.preventDefault();
        
        const contactData = {
            nom: this.contactForm.querySelector('input[type="text"]').value,
            email: this.contactForm.querySelector('input[type="email"]').value,
            type: this.contactForm.querySelector('select').value,
            telephone: this.contactForm.querySelector('input[type="tel"]').value,
            message: this.contactForm.querySelector('textarea').value
        };
        
        console.log('Formulaire de contact:', contactData);
        
        // Show loading state
        const submitBtn = this.contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Reset form
            this.contactForm.reset();
            
            // Show success message
            this.showNotification('Message envoyé avec succès! Nous vous répondrons dans les plus brefs délais.', 'success');
        }, 1500);
    }
    
    trackLeadGeneration(data) {
        // Simulate lead tracking
        const lead = {
            timestamp: new Date().toISOString(),
            type: 'reservation',
            data: data,
            source: 'website'
        };
        
        // Store in localStorage for demo purposes
        const leads = JSON.parse(localStorage.getItem('logilock_leads') || '[]');
        leads.push(lead);
        localStorage.setItem('logilock_leads', JSON.stringify(leads));
        
        console.log('Lead généré:', lead);
    }
    
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            transform: translateX(400px);
            transition: all 0.3s ease;
            max-width: 400px;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    getNotificationIcon(type) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle',
            warning: 'fa-exclamation-triangle'
        };
        return icons[type] || icons.info;
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);
        
        // Observe elements
        const animatedElements = document.querySelectorAll('.service-card, .activity-card, .info-card, .section-header');
        animatedElements.forEach(el => {
            el.classList.add('scroll-reveal');
            observer.observe(el);
        });
    }
}

// Counter Animation
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        this.init();
    }
    
    init() {
        const observerOptions = {
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);
        
        this.counters.forEach(counter => observer.observe(counter));
    }
    
    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '%');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + (element.textContent.includes('+') ? '+' : '%');
            }
        };
        
        updateCounter();
    }
}

// Service Cards Interaction
class ServiceCards {
    constructor() {
        this.serviceCards = document.querySelectorAll('.service-card');
        this.init();
    }
    
    init() {
        this.serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                this.showServiceDetails(card);
            });
        });
    }
    
    showServiceDetails(card) {
        const serviceName = card.querySelector('h3').textContent;
        const serviceDescription = card.querySelector('p').textContent;
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'service-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${serviceName}</h3>
                    <button class="modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <p>${serviceDescription}</p>
                    <div class="modal-features">
                        ${card.querySelector('.service-features').innerHTML}
                    </div>
                    <div class="modal-actions">
                        <button class="btn btn-primary">
                            <i class="fas fa-phone"></i>
                            Contacter un expert
                        </button>
                        <button class="btn btn-outline">
                            <i class="fas fa-info-circle"></i>
                            En savoir plus
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 100);
        
        // Close handlers
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        const closeModal = () => {
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        };
        
        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', closeModal);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('LogiLock Imo - Site institutionnel initialisé');
    
    // Initialize components
    new Navigation();
    new MobileMenu();
    new ActivitiesTabs();
    new FormHandler();
    new ScrollAnimations();
    new CounterAnimation();
    new ServiceCards();
    
    // Add entrance animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Add parallax effect to hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Initialize tooltips
    initializeTooltips();
    
    // Initialize lazy loading for images
    initializeLazyLoading();
});

// Tooltips
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = element.dataset.tooltip;
            
            document.body.appendChild(tooltip);
            
            const rect = element.getBoundingClientRect();
            tooltip.style.cssText = `
                position: absolute;
                top: ${rect.top - 40}px;
                left: ${rect.left + rect.width / 2 - 50}px;
                background: #1f2937;
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 14px;
                z-index: 10000;
                opacity: 0;
                transform: translateY(10px);
                transition: all 0.3s ease;
                pointer-events: none;
            `;
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateY(0)';
            }, 100);
            
            element.addEventListener('mouseleave', () => {
                tooltip.style.opacity = '0';
                setTimeout(() => tooltip.remove(), 300);
            });
        });
    });
}

// Lazy Loading
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.classList.add('lazy');
        imageObserver.observe(img);
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add CSS for dynamic elements
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    .hamburger.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
    }
    
    .notification-content i {
        font-size: 20px;
        color: #1e3a8a;
    }
    
    .notification-content span {
        flex: 1;
        font-size: 16px;
        color: #1f2937;
    }
    
    .notification-close {
        background: none;
        border: none;
        cursor: pointer;
        color: #6b7280;
        font-size: 16px;
        padding: 4px;
    }
    
    .notification-close:hover {
        color: #374151;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        cursor: pointer;
    }
    
    .modal-content {
        background: white;
        border-radius: 16px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24px;
        border-bottom: 1px solid #e2e8f0;
    }
    
    .modal-header h3 {
        margin: 0;
        color: #1f2937;
        font-size: 24px;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #6b7280;
        padding: 4px;
    }
    
    .modal-close:hover {
        color: #374151;
    }
    
    .modal-body {
        padding: 24px;
    }
    
    .modal-features {
        margin: 20px 0;
    }
    
    .modal-features ul {
        list-style: none;
    }
    
    .modal-features li {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 12px;
        color: #6b7280;
    }
    
    .modal-features li i {
        color: #1e3a8a;
    }
    
    .modal-actions {
        display: flex;
        gap: 16px;
        margin-top: 24px;
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(dynamicStyles);

// Hero Carousel - Random Slide Transition
class HeroCarousel {
    constructor() {
        this.carousel = document.querySelector('.hero-carousel');
        this.slides = document.querySelectorAll('.carousel-slide');
        this.currentIndex = 0;
        this.interval = null;
        this.init();
    }
    
    init() {
        if (this.slides.length === 0) return;
        
        // Set first slide as active
        this.slides[0].classList.add('active');
        
        // Start random carousel
        this.startRandomCarousel();
    }
    
    startRandomCarousel() {
        // Change slide every 5 seconds
        this.interval = setInterval(() => {
            this.showRandomSlide();
        }, 5000);
    }
    
    showRandomSlide() {
        // Remove active class from current slide
        this.slides[this.currentIndex].classList.remove('active');
        
        // Get a random index different from current
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * this.slides.length);
        } while (newIndex === this.currentIndex);
        
        // Set new slide as active
        this.currentIndex = newIndex;
        this.slides[this.currentIndex].classList.add('active');
    }
    
    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
}

// Initialize Hero Carousel
document.addEventListener('DOMContentLoaded', () => {
    new Navigation();
    new MobileMenu();
    new HeroCarousel();
    new BiensManager();
    new ServicesManager();
    new APIManager();
    new ThemeManager();
});

// Theme Manager - Gestion du mode sombre/clair
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.body = document.body;
        this.init();
    }
    
    init() {
        // Check for saved theme preference or default to light
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            this.body.classList.add('dark-mode');
            this.updateIcon(true);
        }
        
        // Add event listener to toggle button
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }
    
    toggleTheme() {
        const isDark = this.body.classList.toggle('dark-mode');
        this.updateIcon(isDark);
        
        // Save preference to localStorage
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }
    
    updateIcon(isDark) {
        if (this.themeToggle) {
            const icon = this.themeToggle.querySelector('i');
            if (icon) {
                icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    }
}

// API Manager - Préparation pour l'intégration avec plateformes externes
class APIManager {
    constructor() {
        this.apiConfig = {
            baseUrl: 'https://api.logiloc-immobilier.com', // URL de base de l'API (à configurer)
            endpoints: {
                biens: '/api/biens',
                disponibilites: '/api/disponibilites',
                reservations: '/api/reservations',
                prix: '/api/prix',
                services: '/api/services'
            },
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_API_KEY' // Clé API à configurer
            }
        };
        
        this.init();
    }
    
    init() {
        console.log('API Manager initialisé - Prêt pour l\'intégration avec plateformes externes');
        // Les méthodes ci-dessous sont des templates pour l'intégration API future
    }
    
    // Récupérer les biens depuis une API externe
    async fetchBiens(filters = {}) {
        try {
            const queryParams = new URLSearchParams(filters).toString();
            const response = await fetch(`${this.apiConfig.baseUrl}${this.apiConfig.endpoints.biens}?${queryParams}`, {
                headers: this.apiConfig.headers
            });
            
            if (!response.ok) throw new Error('Erreur lors de la récupération des biens');
            
            return await response.json();
        } catch (error) {
            console.error('Erreur API fetchBiens:', error);
            // Fallback vers les données locales en cas d'erreur
            return this.getLocalBiens();
        }
    }
    
    // Vérifier la disponibilité d'un bien
    async checkDisponibilite(bienId, dateDebut, dateFin) {
        try {
            const response = await fetch(`${this.apiConfig.baseUrl}${this.apiConfig.endpoints.disponibilites}/${bienId}`, {
                method: 'POST',
                headers: this.apiConfig.headers,
                body: JSON.stringify({
                    date_debut: dateDebut,
                    date_fin: dateFin
                })
            });
            
            if (!response.ok) throw new Error('Erreur lors de la vérification de disponibilité');
            
            return await response.json();
        } catch (error) {
            console.error('Erreur API checkDisponibilite:', error);
            return { available: true, message: 'Disponibilité non vérifiée (mode démo)' };
        }
    }
    
    // Envoyer une demande de réservation
    async submitReservation(reservationData) {
        try {
            const response = await fetch(`${this.apiConfig.baseUrl}${this.apiConfig.endpoints.reservations}`, {
                method: 'POST',
                headers: this.apiConfig.headers,
                body: JSON.stringify(reservationData)
            });
            
            if (!response.ok) throw new Error('Erreur lors de l\'envoi de la réservation');
            
            return await response.json();
        } catch (error) {
            console.error('Erreur API submitReservation:', error);
            // Simulation d'une réponse réussie en mode démo
            return { success: true, message: 'Demande de réservation envoyée (mode démo)' };
        }
    }
    
    // Récupérer les prix mis à jour depuis une API externe
    async fetchPrix(bienId) {
        try {
            const response = await fetch(`${this.apiConfig.baseUrl}${this.apiConfig.endpoints.prix}/${bienId}`, {
                headers: this.apiConfig.headers
            });
            
            if (!response.ok) throw new Error('Erreur lors de la récupération des prix');
            
            return await response.json();
        } catch (error) {
            console.error('Erreur API fetchPrix:', error);
            return null;
        }
    }
    
    // Synchroniser les disponibilités avec une plateforme externe
    async syncDisponibilites() {
        try {
            const response = await fetch(`${this.apiConfig.baseUrl}${this.apiConfig.endpoints.disponibilites}/sync`, {
                method: 'POST',
                headers: this.apiConfig.headers
            });
            
            if (!response.ok) throw new Error('Erreur lors de la synchronisation');
            
            return await response.json();
        } catch (error) {
            console.error('Erreur API syncDisponibilites:', error);
            return { success: false, message: 'Synchronisation échouée (mode démo)' };
        }
    }
    
    // Méthode de fallback pour les données locales
    getLocalBiens() {
        // Cette méthode retourne les données locales si l'API n'est pas disponible
        const biensManager = new BiensManager();
        return biensManager.getBiensData();
    }
    
    // Configurer l'API avec des credentials personnalisés
    configureApi(config) {
        this.apiConfig = { ...this.apiConfig, ...config };
        console.log('Configuration API mise à jour');
    }
}

// Services Manager - Gestion des demandes de services
class ServicesManager {
    constructor() {
        this.servicesSection = document.getElementById('services');
        this.init();
    }
    
    init() {
        if (this.servicesSection) {
            this.servicesSection.addEventListener('click', (e) => {
                const button = e.target.closest('.service-btn');
                if (button && button.dataset.action === 'demande') {
                    const service = button.dataset.service;
                    this.handleServiceDemand(service);
                }
            });
        }
    }
    
    handleServiceDemand(service) {
        const serviceNames = {
            'location': 'Location d\'Appartements Meublés',
            'transaction': 'Transaction Immobilière',
            'syndic': 'Syndic de Copropriété',
            'evaluation': 'Évaluation Immobilière',
            'promotion': 'Aménagement & Promotion',
            'conciergerie': 'Conciergerie & Services'
        };
        
        const serviceName = serviceNames[service] || 'Service';
        
        // Scroll to contact section
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            const offsetTop = contactSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Pre-fill contact form with service information
            setTimeout(() => {
                const messageTextarea = document.querySelector('.contact-form textarea');
                if (messageTextarea) {
                    messageTextarea.value = `Bonjour, je suis intéressé par votre service : ${serviceName}. Pourriez-vous me contacter pour plus d'informations ?`;
                }
            }, 500);
        }
    }
}

// Biens Manager - Gestion des biens immobiliers
class BiensManager {
    constructor() {
        this.biensGrid = document.getElementById('biens-grid');
        this.biensEmpty = document.getElementById('biens-empty');
        this.filterType = document.getElementById('filter-type');
        this.filterBudget = document.getElementById('filter-budget');
        this.filterZone = document.getElementById('filter-zone');
        this.biens = this.getBiensData();
        this.init();
    }
    
    // Données des biens immobiliers (peut être remplacé par un appel API)
    getBiensData() {
        return [
            {
                id: 1,
                type: 'studio',
                title: 'Studio Moderne Centre-ville',
                location: 'Centre-ville Lomé',
                zone: 'centre-ville',
                price: 85000,
                period: 'mois',
                availability: 'available',
                features: ['35 m²', '1 chambre', '1 SDB'],
                image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
                badge: 'Disponible'
            },
            {
                id: 2,
                type: 'f1',
                title: 'T1 Lumineux Quartier Affaires',
                location: 'Quartier des Affaires',
                zone: 'quartier-affaires',
                price: 120000,
                period: 'mois',
                availability: 'available',
                features: ['45 m²', '1 chambre', '1 SDB', 'Balcon'],
                image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
                badge: 'Disponible'
            },
            {
                id: 3,
                type: 'f2',
                title: 'T2 Spacieux Zone Résidentielle',
                location: 'Zone résidentielle',
                zone: 'residentiel',
                price: 180000,
                period: 'mois',
                availability: 'limited',
                features: ['65 m²', '2 chambres', '1 SDB', 'Terrasse'],
                image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80',
                badge: 'Dernière chance'
            },
            {
                id: 4,
                type: 'f3',
                title: 'T3 Familial Banlieue',
                location: 'Banlieue de Lomé',
                zone: 'banlieue',
                price: 250000,
                period: 'mois',
                availability: 'available',
                features: ['90 m²', '3 chambres', '2 SDB', 'Jardin'],
                image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
                badge: 'Disponible'
            },
            {
                id: 5,
                type: 'f2',
                title: 'T2 Premium Centre-ville',
                location: 'Centre-ville Lomé',
                zone: 'centre-ville',
                price: 220000,
                period: 'mois',
                availability: 'available',
                features: ['70 m²', '2 chambres', '2 SDB', 'Vue mer'],
                image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80',
                badge: 'Premium'
            },
            {
                id: 6,
                type: 'f4+',
                title: 'T4 Luxe Quartier Affaires',
                location: 'Quartier des Affaires',
                zone: 'quartier-affaires',
                price: 450000,
                period: 'mois',
                availability: 'limited',
                features: ['120 m²', '4 chambres', '3 SDB', 'Piscine'],
                image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
                badge: 'Dernière chance'
            }
        ];
    }
    
    init() {
        this.renderBiens(this.biens);
        this.setupFilters();
        this.setupButtons();
    }
    
    renderBiens(biens) {
        if (biens.length === 0) {
            this.biensGrid.style.display = 'none';
            this.biensEmpty.style.display = 'block';
            return;
        }
        
        this.biensGrid.style.display = 'grid';
        this.biensEmpty.style.display = 'none';
        
        this.biensGrid.innerHTML = biens.map(bien => this.createBienCard(bien)).join('');
    }
    
    createBienCard(bien) {
        const availabilityClass = bien.availability;
        const availabilityText = bien.availability === 'available' ? 'Disponible' : 
                                  bien.availability === 'limited' ? 'Places limitées' : 'Indisponible';
        const availabilityIcon = bien.availability === 'available' ? 'fa-check-circle' : 
                                   bien.availability === 'limited' ? 'fa-exclamation-circle' : 'fa-times-circle';
        
        return `
            <div class="bien-card" data-id="${bien.id}">
                <div class="bien-image">
                    <img src="${bien.image}" alt="${bien.title}">
                    <span class="bien-badge">${bien.badge}</span>
                </div>
                <div class="bien-content">
                    <span class="bien-type">${bien.type.toUpperCase()}</span>
                    <h3 class="bien-title">${bien.title}</h3>
                    <div class="bien-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${bien.location}</span>
                    </div>
                    <div class="bien-features">
                        ${bien.features.map(feature => `
                            <span class="bien-feature">
                                <i class="fas fa-check"></i>
                                ${feature}
                            </span>
                        `).join('')}
                    </div>
                    <div class="bien-price">
                        <span class="bien-price-amount">${bien.price.toLocaleString('fr-FR')} CFA</span>
                        <span class="bien-price-period">/${bien.period}</span>
                    </div>
                    <div class="bien-availability ${availabilityClass}">
                        <i class="fas ${availabilityIcon}"></i>
                        <span>${availabilityText}</span>
                    </div>
                    <div class="bien-actions">
                        <button class="bien-btn bien-btn-primary" data-action="reserve" data-id="${bien.id}">
                            Réserver
                        </button>
                        <button class="bien-btn bien-btn-secondary" data-action="details" data-id="${bien.id}">
                            Détails
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    setupFilters() {
        this.filterType.addEventListener('change', () => this.filterBiens());
        this.filterBudget.addEventListener('change', () => this.filterBiens());
        this.filterZone.addEventListener('change', () => this.filterBiens());
    }
    
    setupButtons() {
        this.biensGrid.addEventListener('click', (e) => {
            const button = e.target.closest('.bien-btn');
            if (button) {
                const action = button.dataset.action;
                const id = parseInt(button.dataset.id);
                
                if (action === 'reserve') {
                    this.reserveBien(id);
                } else if (action === 'details') {
                    this.viewDetails(id);
                }
            }
        });
    }
    
    filterBiens() {
        const typeValue = this.filterType.value;
        const budgetValue = this.filterBudget.value;
        const zoneValue = this.filterZone.value;
        
        const filteredBiens = this.biens.filter(bien => {
            const typeMatch = typeValue === 'all' || bien.type === typeValue;
            const budgetMatch = budgetValue === 'all' || bien.price <= parseInt(budgetValue);
            const zoneMatch = zoneValue === 'all' || bien.zone === zoneValue;
            
            return typeMatch && budgetMatch && zoneMatch;
        });
        
        this.renderBiens(filteredBiens);
    }
    
    reserveBien(id) {
        const bien = this.biens.find(b => b.id === id);
        if (bien) {
            // Scroll to reservation section and pre-fill form
            const reservationSection = document.getElementById('reservation');
            if (reservationSection) {
                const offsetTop = reservationSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Pre-fill the form with bien information
                setTimeout(() => {
                    const bienSelectionGroup = document.getElementById('bien-selection-group');
                    const selectedBien = document.getElementById('selected-bien');
                    const selectedBienId = document.getElementById('selected-bien-id');
                    const typeSelect = document.getElementById('type-logement');
                    
                    if (bienSelectionGroup && selectedBien && selectedBienId && typeSelect) {
                        bienSelectionGroup.style.display = 'block';
                        selectedBien.value = `${bien.title} - ${bien.price.toLocaleString('fr-FR')} CFA/mois`;
                        selectedBienId.value = bien.id;
                        typeSelect.value = bien.type;
                    }
                }, 500);
            }
        }
    }
    
    viewDetails(id) {
        const bien = this.biens.find(b => b.id === id);
        if (bien) {
            alert(`Détails du bien:\n\n${bien.title}\n${bien.location}\nPrix: ${bien.price.toLocaleString('fr-FR')} CFA/mois\n\nCaractéristiques:\n${bien.features.join('\n')}`);
        }
    }
}
