// ======================================
// SCRIPT PRINCIPAL - Gabo 3D
// ======================================

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. SMOOTH SCROLL para enlaces internos
    const navLinks = document.querySelectorAll('.nav-links a, .btn[href^="#"]');
    
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // Solo si es un anclaje interno (ej: #inicio) y no es solo "#"
            if (href && href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 2. MANEJO DEL FORMULARIO DE CONTACTO (simulación)
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Obtener valores
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validación simple
            if (!name || !email || !message) {
                showFormMessage('Por favor, completá todos los campos.', 'error');
                return;
            }

            // Simular envío exitoso
            showFormMessage('¡Gracias por contactarme, ' + name + '! A la brevedad te respondo. (Modo demostración)', 'success');
            contactForm.reset(); // opcional: limpiar campos

            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                formMessage.style.display = 'none';
                formMessage.className = 'form-message'; // reset de clases
            }, 5000);
        });
    }

    // Función auxiliar para mostrar mensajes en el formulario
    function showFormMessage(text, type) {
        if (!formMessage) return;
        formMessage.textContent = text;
        formMessage.className = 'form-message ' + type; // success o error
        formMessage.style.display = 'block';
    }

    // (Opcional) Podrías agregar más interacciones aquí en el futuro
});