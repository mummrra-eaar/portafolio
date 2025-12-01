document.addEventListener('DOMContentLoaded', function() {
    // Animación de barras de habilidades
    const niveles = document.querySelectorAll('.nivel');
    niveles.forEach(nivel => {
        const valor = nivel.getAttribute('data-nivel');
        setTimeout(() => {
            nivel.style.width = valor + '%';
        }, 200);
    });

    // Botones de proyectos
    document.getElementById('btn-desarrollo')?.addEventListener('click', function() {
        document.getElementById('proyectos').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('btn-ecommerce')?.addEventListener('click', function() {
        document.getElementById('proyectos').scrollIntoView({ behavior: 'smooth' });
    });

    // Botones de contacto ORIGINALES
    document.getElementById('btn-whatsapp')?.addEventListener('click', function() {
        window.open('https://wa.me/573xxxxxxxxx', '_blank');
    });

    document.getElementById('btn-email')?.addEventListener('click', function() {
        window.location.href = 'mailto:tuemail@ejemplo.com';
    });

    // NUEVO: Formulario de contacto
    const formulario = document.getElementById('contacto-form');
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(formulario);
            const datos = Object.fromEntries(formData);
            
            const btnEnviar = formulario.querySelector('.btn-enviar');
            const textoOriginal = btnEnviar.textContent;
            
            btnEnviar.textContent = 'Enviando...';
            btnEnviar.disabled = true;

            // Simulación de envío exitoso
            setTimeout(() => {
                alert(`¡Mensaje enviado correctamente!\n\nNombre: ${datos.nombre}\nEmail: ${datos.email}\n\n¡Gracias por contactarnos! Te responderemos pronto.`);
                formulario.reset();
                btnEnviar.textContent = textoOriginal;
                btnEnviar.disabled = false;
            }, 1500);
        });
    }

    // Smooth scroll para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
