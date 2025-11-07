document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica para el Menú Hamburguesa en Móviles
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace interno
        const allNavLinks = document.querySelectorAll('.nav-links a');
        allNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            });
        });
    }

    // 2. Efecto para oscurecer la barra de navegación al hacer scroll
    const header = document.querySelector('.main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(18, 18, 18, 0.9)'; 
            header.style.borderBottom = '1px solid #333';
        } else {
            header.style.backgroundColor = 'transparent';
            header.style.borderBottom = 'none';
        }
    });
});