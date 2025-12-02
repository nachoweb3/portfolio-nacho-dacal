/* ========================================
   PORTFOLIO NACHO - INTERACTIVE SCRIPTS
   ======================================== */

// ========== LOADER ==========
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);
});

// ========== THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
    body.classList.add('light-mode');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const theme = body.classList.contains('light-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
});

// ========== NAVBAR SCROLL ==========
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ========== MOBILE MENU ==========
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========== ACTIVE NAV LINK ==========
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ========== PORTFOLIO DATA ==========
const portfolioData = [
    {
        id: 1,
        title: "Video Comercial Tech Startup",
        category: "video",
        description: "Video promocional con motion graphics y color grading profesional",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop"
    },
    {
        id: 2,
        title: "Logo & Branding CryptoVerse",
        category: "design",
        description: "Identidad visual completa para proyecto blockchain",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop"
    },
    {
        id: 3,
        title: "Web3 DApp Interface",
        category: "web",
        description: "Aplicación descentralizada con conexión a wallets",
        image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&h=600&fit=crop"
    },
    {
        id: 4,
        title: "NFT Collection Design",
        category: "crypto",
        description: "Colección de 10K NFTs generativos únicos",
        image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=800&h=600&fit=crop"
    },
    {
        id: 5,
        title: "Bot de Trading Automático",
        category: "bots",
        description: "Bot IA para trading en múltiples exchanges",
        image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=600&fit=crop"
    },
    {
        id: 6,
        title: "Edición Video Musical",
        category: "video",
        description: "Videoclip con efectos visuales sincronizados",
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop"
    },
    {
        id: 7,
        title: "Logo Premium FashionBrand",
        category: "design",
        description: "Diseño de logo minimalista y elegante",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop"
    },
    {
        id: 8,
        title: "E-commerce Moderno",
        category: "web",
        description: "Tienda online con pasarela de pago integrada",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop"
    },
    {
        id: 9,
        title: "Smart Contract ERC-721",
        category: "crypto",
        description: "Contrato inteligente para marketplace NFT",
        image: "https://images.unsplash.com/photo-1644088379091-d574269d422f?w=800&h=600&fit=crop"
    },
    {
        id: 10,
        title: "Bot Instagram Automation",
        category: "bots",
        description: "Automatización de engagement y DMs",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop"
    },
    {
        id: 11,
        title: "Video Corporativo",
        category: "video",
        description: "Video institucional para empresa tech",
        image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&h=600&fit=crop"
    },
    {
        id: 12,
        title: "Landing Page Premium",
        category: "web",
        description: "Landing page optimizada para conversión",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop"
    }
];

// ========== PORTFOLIO FILTERING ==========
const portfolioGrid = document.getElementById('portfolioGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderPortfolio(filter = 'all') {
    const filteredItems = filter === 'all'
        ? portfolioData
        : portfolioData.filter(item => item.category === filter);

    portfolioGrid.innerHTML = filteredItems.map(item => `
        <div class="portfolio-item" data-category="${item.category}">
            <img src="${item.image}" alt="${item.title}" class="portfolio-image" loading="lazy">
            <div class="portfolio-overlay">
                <div class="portfolio-category">${item.category}</div>
                <h3 class="portfolio-title">${item.title}</h3>
                <p class="portfolio-description">${item.description}</p>
            </div>
        </div>
    `).join('');

    // Trigger GSAP animation
    if (typeof gsap !== 'undefined') {
        gsap.from('.portfolio-item', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
        });
    }
}

// Initial render
renderPortfolio();

// Filter buttons event listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        renderPortfolio(filter);
    });
});

// ========== SHOP DATA ==========
const shopData = [
    {
        id: 1,
        title: "Paquete Video Express",
        price: "$199",
        description: "Edición profesional de video hasta 3 minutos",
        icon: "fas fa-video",
        badge: "Popular",
        features: [
            "Edición hasta 3 minutos",
            "Color grading básico",
            "1 revisión incluida",
            "Entrega en 48h",
            "Archivos HD 1080p"
        ]
    },
    {
        id: 2,
        title: "Logo + Branding Kit",
        price: "$299",
        description: "Logo profesional con identidad visual completa",
        icon: "fas fa-palette",
        badge: "Bestseller",
        features: [
            "Logo + 3 variaciones",
            "Manual de marca",
            "Archivos vectoriales",
            "Revisiones ilimitadas",
            "Mockups incluidos"
        ]
    },
    {
        id: 3,
        title: "Landing Page Pro",
        price: "$499",
        description: "Página web profesional lista para lanzar",
        icon: "fas fa-laptop-code",
        badge: "Nuevo",
        features: [
            "Diseño responsive",
            "SEO optimizado",
            "Formulario contacto",
            "Hosting gratis 1 año",
            "Soporte 30 días"
        ]
    },
    {
        id: 4,
        title: "NFT Collection Starter",
        price: "$799",
        description: "Diseño y deploy de tu colección NFT",
        icon: "fas fa-image",
        badge: "Hot",
        features: [
            "Diseño 10 piezas base",
            "Smart contract ERC-721",
            "Deploy en blockchain",
            "Arte generativo",
            "Metadata JSON"
        ]
    },
    {
        id: 5,
        title: "Bot IA Personalizado",
        price: "$599",
        description: "Bot automático con inteligencia artificial",
        icon: "fas fa-robot",
        badge: "Premium",
        features: [
            "Bot 100% personalizado",
            "IA integrada (GPT)",
            "Automatización completa",
            "Dashboard analytics",
            "Soporte 60 días"
        ]
    },
    {
        id: 6,
        title: "Diseño Tatuaje Custom",
        price: "$149",
        description: "Diseño único personalizado para ti",
        icon: "fas fa-pen-nib",
        badge: "Trending",
        features: [
            "Diseño 100% original",
            "Bocetos detallados",
            "2 revisiones",
            "Archivos imprimibles",
            "Entrega en 5 días"
        ]
    }
];

// ========== SHOP RENDERING ==========
const shopGrid = document.getElementById('shopGrid');

function renderShop() {
    shopGrid.innerHTML = shopData.map(item => `
        <div class="shop-item">
            ${item.badge ? `<div class="shop-badge">${item.badge}</div>` : ''}
            <div class="shop-icon">
                <i class="${item.icon}"></i>
            </div>
            <h3 class="shop-title">${item.title}</h3>
            <p class="shop-description">${item.description}</p>
            <div class="shop-price">${item.price}</div>
            <ul class="shop-features">
                ${item.features.map(feature => `
                    <li><i class="fas fa-check"></i> ${feature}</li>
                `).join('')}
            </ul>
            <a href="#contacto" class="btn-primary" style="width: 100%; justify-content: center; text-decoration: none;">
                Comprar Ahora
                <i class="fas fa-shopping-cart"></i>
            </a>
        </div>
    `).join('');
}

// Initial render
renderShop();

// ========== FAQ ACCORDION ==========
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all items
        faqItems.forEach(faq => faq.classList.remove('active'));

        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// ========== CONTACT FORM ==========
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    // Form will submit to Formspree
    // You can add custom validation or success message here
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
});

// ========== GSAP ANIMATIONS ==========
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero animations
    gsap.from('.hero-badge', {
        opacity: 0,
        y: -30,
        duration: 1,
        ease: 'power2.out'
    });

    gsap.from('.hero-title', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.2,
        ease: 'power2.out'
    });

    gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.4,
        ease: 'power2.out'
    });

    gsap.from('.hero-cta', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.6,
        ease: 'power2.out'
    });

    gsap.from('.stat-card', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Section animations
    const animateSections = document.querySelectorAll('.service-card, .review-card, .pricing-card');

    animateSections.forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power2.out'
        });
    });

    // About section
    gsap.from('.about-image-wrapper', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 60%'
        },
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power2.out'
    });

    gsap.from('.about-content', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 60%'
        },
        opacity: 0,
        x: 50,
        duration: 1,
        ease: 'power2.out'
    });

    // Floating badges
    gsap.to('.floating-badge', {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        stagger: 0.3
    });

    // Stats counter animation
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = stat.textContent;
        const isPercentage = target.includes('%');
        const isPlus = target.includes('+');
        const numericValue = parseInt(target.replace(/[^0-9]/g, ''));

        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            onEnter: () => {
                let current = 0;
                const increment = numericValue / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= numericValue) {
                        current = numericValue;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current) + (isPercentage ? '%' : '') + (isPlus ? '+' : '');
                }, 30);
            }
        });
    });

    // Parallax effect on gradient orbs
    gsap.to('.orb-1', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 200,
        rotation: 360,
        ease: 'none'
    });

    gsap.to('.orb-2', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: -150,
        rotation: -360,
        ease: 'none'
    });
}

// ========== AOS-like Animation on Scroll ==========
function revealOnScroll() {
    const reveals = document.querySelectorAll('[data-aos]');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('aos-animate');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Initial check

// Add CSS for AOS animation
const style = document.createElement('style');
style.textContent = `
    [data-aos] {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }

    [data-aos].aos-animate {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// ========== CURSOR TRAIL EFFECT (Optional) ==========
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;

    requestAnimationFrame(animateCursor);
}

animateCursor();

// ========== PERFORMANCE OPTIMIZATIONS ==========
// Lazy loading images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => imageObserver.observe(img));
}

// ========== CONSOLE MESSAGE ==========
console.log('%c🚀 Portfolio desarrollado por Nacho', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('%c¿Interesado en trabajar conmigo? Contáctame en la sección de contacto!', 'font-size: 14px; color: #8b5cf6;');
