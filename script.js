// Efecto de desplazamiento suave para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100, // Ajuste para el menú fijo
                behavior: 'smooth'
            });
            
            // Actualizar la URL sin recargar la página
            history.pushState(null, null, targetId);
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('footer p:first-child');
    if (yearElement) {
        yearElement.textContent = `© ${currentYear} ${yearElement.textContent}`;
    }
});

const animateOnScroll = () => {
    const elements = document.querySelectorAll('.card, .solution, img');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
};


document.addEventListener('DOMContentLoaded', () => {
   
    animateOnScroll();
    
    document.body.classList.add('loaded');
    
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', showTooltip);
        el.addEventListener('mouseleave', hideTooltip);
    });
});

function showTooltip(e) {
    const tooltipText = this.getAttribute('data-tooltip');
    if (!tooltipText) return;
    
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = tooltipText;
    document.body.appendChild(tooltip);
    
    const rect = this.getBoundingClientRect();
    tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
    tooltip.style.left = `${rect.left + (this.offsetWidth - tooltip.offsetWidth) / 2}px`;
    
    this._tooltip = tooltip;
}

function hideTooltip() {
    if (this._tooltip) {
        document.body.removeChild(this._tooltip);
        this._tooltip = null;
    }
}


function toggleContent(button) {
    const content = button.nextElementSibling;
    const isHidden = content.style.maxHeight === '0px' || !content.style.maxHeight;
    
    content.style.maxHeight = isHidden ? `${content.scrollHeight}px` : '0';
    content.style.padding = isHidden ? '1rem' : '0 1rem';
    content.style.overflow = 'hidden';
    content.style.transition = 'max-height 0.3s ease, padding 0.3s ease';
    
    button.setAttribute('aria-expanded', isHidden);
    button.querySelector('.toggle-icon').textContent = isHidden ? '−' : '+';
}


const initImpactStats = () => {
 
    const stats = [
        { id: 'stat-energy', target: 20, suffix: '%', description: 'del consumo energético mundial proviene de las TIC' },
        { id: 'stat-co2', target: 3.7, suffix: '%', description: 'de las emisiones globales de CO₂ son generadas por la tecnología digital' },
        { id: 'stat-growth', target: 9, suffix: '%', description: 'es el crecimiento anual del consumo energético de los centros de datos' },
        { id: 'stat-waste', target: 53.6, suffix: ' Mt', description: 'de residuos electrónicos se generaron en 2019 a nivel mundial' }
    ];

    const animateCounter = (element, target, suffix = '') => {
        const duration = 2000; 
        const stepTime = 20; 
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, stepTime);
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                stats.forEach(stat => {
                    const element = document.getElementById(stat.id);
                    if (element) {
                        animateCounter(element, stat.target, stat.suffix);
                        element.setAttribute('title', stat.description);
                        element.style.cursor = 'help';
                        element.style.borderBottom = '1px dashed #999';
                    }
                });
                observer.disconnect(); 
            }
        });
    }, { threshold: 0.5 });
    const statsSection = document.querySelector('#estadisticas');
    if (statsSection) {
        observer.observe(statsSection);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initImpactStats();
    
    document.querySelectorAll('.btn-saber-mas').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                
                targetElement.style.animation = 'highlight 2s';
                targetElement.addEventListener('animationend', () => {
                    targetElement.style.animation = '';
                }, { once: true });
            }
        });
    });
     
    tippy('[data-tippy-content]', {
        placement: 'top',
        animation: 'scale',
        arrow: true,
        theme: 'light'
    });
});

const style = document.createElement('style');
style.textContent = `
    @keyframes highlight {
        0% { background-color: rgba(255, 213, 0, 0.3); }
        100% { background-color: transparent; }
    }
`;
document.head.appendChild(style);
