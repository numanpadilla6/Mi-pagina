// Función para desplazarse suavemente a una sección
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Función para mostrar información de equipos
function showEquipmentInfo(category) {
    const infoDiv = document.getElementById('equipment-info');
    let content = '';
    
    switch(category) {
        case 'cameras':
            content = `
                <h3>Cámaras Recomendadas</h3>
                <p><strong>Para Principiantes:</strong> Las cámaras DSLR como la Canon EOS 2000D ofrecen excelente calidad de imagen y facilidad de uso. Son perfectas para aprender los fundamentos de la fotografía.</p>
                <p><strong>Para Nivel Intermedio:</strong> Las cámaras mirrorless como la Sony Alpha a6000 combinan portabilidad con características avanzadas, ideales para fotógrafos que buscan versatilidad.</p>
                <p><strong>Características importantes:</strong> Resolución, rango ISO, sistema de enfoque automático, y compatibilidad con objetivos.</p>
            `;
            break;
        case 'lenses':
            content = `
                <h3>Objetivos Esenciales</h3>
                <p><strong>50mm f/1.8:</strong> Conocido como "nifty fifty", es perfecto para retratos y fotografía general. Su amplia apertura permite excelente rendimiento en poca luz.</p>
                <p><strong>18-55mm:</strong> Objetivo zoom estándar, ideal para principiantes. Cubre desde gran angular hasta teleobjetivo corto.</p>
                <p><strong>85mm f/1.4:</strong> Excelente para retratos profesionales con hermoso bokeh.</p>
                <p><strong>Consejos:</strong> La calidad del objetivo es tan importante como la cámara. Invierte en buenos cristales.</p>
            `;
            break;
        case 'accessories':
            content = `
                <h3>Accesorios Indispensables</h3>
                <p><strong>Trípode:</strong> Esencial para fotografías de larga exposición, autorretratos y estabilidad en general. Busca uno que sea ligero pero resistente.</p>
                <p><strong>Flash Externo:</strong> Proporciona mejor iluminación que el flash integrado. Permite rebote y difusión para luz más natural.</p>
                <p><strong>Filtros:</strong> UV para protección, polarizadores para reducir reflejos, y ND para controlar la exposición.</p>
                <p><strong>Tarjetas de memoria:</strong> Siempre lleva tarjetas de repuesto de alta velocidad y capacidad.</p>
            `;
            break;
        default:
            content = '<p>Selecciona una categoría para ver más información.</p>';
    }
    
    infoDiv.innerHTML = content;
    infoDiv.style.display = 'block';
    
    // Animación suave
    infoDiv.style.opacity = '0';
    setTimeout(() => {
        infoDiv.style.opacity = '1';
    }, 100);
}

// Función para manejar el envío del formulario
function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simulación de envío (en un proyecto real, aquí enviarías los datos a un servidor)
    alert(`¡Gracias ${name}! Tu mensaje ha sido enviado correctamente. Te responderemos a ${email} pronto.`);
    
    // Limpiar el formulario
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
}

// Efecto de parallax suave en el scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('header');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Animación de aparición de elementos al hacer scroll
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

// Observar todas las secciones para animaciones
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Efecto de escritura en el título
    const title = document.querySelector('header h1');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        let i = 0;
        
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 500);
    }
});

// Función para cambiar el color de la navegación al hacer scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
        nav.style.backdropFilter = 'blur(10px)';
    } else {
        nav.style.backgroundColor = '#2c3e50';
        nav.style.backdropFilter = 'none';
    }
});

// Función para mostrar/ocultar el botón de volver arriba
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '↑';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 20px;
    cursor: pointer;
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
`;

document.body.appendChild(backToTopButton);

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.transform = 'translateY(0)';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.transform = 'translateY(10px)';
    }
});

// Efecto hover en las imágenes de la galería
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Validación en tiempo real del formulario
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearError);
    });
});

function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // Remover mensajes de error previos
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    let isValid = true;
    let errorMessage = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo es obligatorio';
    } else if (field.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Por favor, introduce un email válido';
    }
    
    if (!isValid) {
        field.style.borderColor = '#e74c3c';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'color: #e74c3c; font-size: 0.9rem; margin-top: 0.25rem;';
        errorDiv.textContent = errorMessage;
        field.parentNode.appendChild(errorDiv);
    } else {
        field.style.borderColor = '#27ae60';
    }
}

function clearError(event) {
    const field = event.target;
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
    field.style.borderColor = '#ddd';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
