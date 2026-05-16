// ===== Portfolio Website JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initThemeToggle();
    initMobileMenu();
    initSmoothScroll();
    initNavbarScroll();
    initActiveNavLink();
    initScrollAnimations();
    initSkillBars();
});

// ===== Theme Toggle (Dark/Light Mode) =====
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add transition effect
        html.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    });
}

// ===== Mobile Menu Toggle =====
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== Smooth Scrolling =====
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== Navbar Scroll Effect =====
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class for styling
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ===== Active Navigation Link =====
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveLink() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink(); // Initial call
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.animate-fade-in, .animate-slide-up, .animate-slide-left, .animate-slide-right, .animate-scale-in'
    );
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add delay based on data attribute or class
                const element = entry.target;
                const delayClass = Array.from(element.classList).find(cls => cls.startsWith('delay-'));
                
                if (delayClass) {
                    const delay = parseInt(delayClass.replace('delay-', '')) * 100;
                    setTimeout(() => {
                        element.classList.add('visible');
                    }, delay);
                } else {
                    element.classList.add('visible');
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ===== Skill Bars Animation =====
function initSkillBars() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.skill-progress');
                if (progressBar) {
                    const progress = progressBar.getAttribute('data-progress');
                    setTimeout(() => {
                        progressBar.style.width = `${progress}%`;
                    }, 300);
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    skillCards.forEach(card => {
        observer.observe(card);
    });
}

// ===== Language Support (Prepared for future i18n) =====
const i18n = {
    currentLang: 'en',
    
    // Default language is English
    translations: {
        en: {
            // Navigation
            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.experience': 'Experience',
            'nav.skills': 'Skills',
            'nav.contact': 'Contact',
            
            // Hero
            'hero.name': 'Ahmed Mustafa Badawi',
            'hero.title': 'IT Support Specialist',
            'hero.tagline': 'Passionate IT Support Specialist focused on delivering reliable technical solutions and excellent user experience',
            'hero.contact': 'Get In Touch',
            'hero.viewWork': 'View My Work',
            'hero.scroll': 'Scroll Down',
            
            // About
            'about.subtitle': 'Get To Know Me',
            'about.title': 'About Me',
            'about.description': 'Ambitious and motivated IT Support Specialist with strong passion for technology and continuous learning. Skilled in troubleshooting, networking basics, and IT services. Always seeking to expand knowledge in systems, networking, and technical support to deliver the best possible solutions and improve user experience.',
            'about.specialization': 'Specialization',
            'about.specializationDesc': 'IT Support & Technical Solutions',
            'about.location': 'Location',
            'about.locationDesc': 'Baghdad, Iraq',
            'about.languages': 'Languages',
            'about.arabic': 'Arabic',
            'about.native': '(Native)',
            'about.english': 'English',
            'about.proficient': '(Proficient)',
            
            // Experience
            'experience.subtitle': 'My Journey',
            'experience.title': 'Work Experience',
            'experience.current': 'Current',
            
            // Skills
            'skills.subtitle': 'What I Do',
            'skills.title': 'My Skills',
            'skills.office': 'Microsoft Office',
            'skills.graphic': 'Graphic Design Software',
            'skills.problem': 'Problem Solving',
            'skills.website': 'Website Creation',
            'skills.networking': 'Networking Fundamentals',
            'skills.hardware': 'Computer & Phone Hardware/Software',
            'skills.social': 'Social Media Page Management',
            
            // Contact
            'contact.subtitle': 'Get In Touch',
            'contact.title': 'Contact Me',
            'contact.description': 'Feel free to reach out to me for any inquiries or opportunities. I\'m always open to discussing new projects and ideas.',
            'contact.phone': 'Phone',
            'contact.email': 'Email',
            'contact.location': 'Location',
            'contact.address': 'Baghdad – Hay Aljehad',
            
            // Footer
            'footer.copyright': '© 2025 Ahmed Mustafa Badawi. All rights reserved.'
        }
        // Additional languages can be added here in the future
        // ar: { ... }
    },
    
    // Get translation for a key
    t(key) {
        return this.translations[this.currentLang]?.[key] || key;
    },
    
    // Set language (for future use)
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('language', lang);
            this.updatePageTranslations();
        }
    },
    
    // Update all elements with data-i18n attribute
    updatePageTranslations() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);
            if (translation) {
                element.textContent = translation;
            }
        });
    },
    
    // Initialize language from localStorage or default to English
    init() {
        const savedLang = localStorage.getItem('language') || 'en';
        this.currentLang = savedLang;
        // Language is already English by default in HTML, no need to update on init
    }
};

// Initialize i18n
i18n.init();

// Expose i18n globally for potential future use
window.i18n = i18n;
