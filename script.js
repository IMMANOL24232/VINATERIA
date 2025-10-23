// Scroll suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simulación de envío de formulario (puedes conectar a un backend real si quieres)
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Mensaje enviado con éxito! Gracias por contactarnos. (Esto es una simulación; en un sitio real, se enviaría por email.)');
    this.reset(); // Limpia el formulario
});