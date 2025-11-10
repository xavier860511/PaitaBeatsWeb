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
                    // Cierra el menú en 300ms para permitir la navegación suave a anclas internas
                    setTimeout(() => {
                         navLinks.classList.remove('active');
                    }, 300);
                }
            });
        });
    }

    // 2. Efecto para oscurecer la barra de navegación al hacer scroll
    const header = document.querySelector('.main-nav');
    
    // Solo aplica el fondo transparente si estamos en la página principal con el video de fondo
    if (document.querySelector('.hero-section')) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'rgba(18, 18, 18, 0.9)'; 
                header.style.borderBottom = '1px solid #333';
            } else {
                header.style.backgroundColor = 'transparent';
                header.style.borderBottom = 'none';
            }
        });
    } else {
        // En páginas secundarias, la barra de navegación debe tener un fondo sólido siempre
        if (header) {
            header.style.backgroundColor = 'rgba(18, 18, 18, 0.9)'; 
            header.style.position = 'fixed'; // Asegura que se quede arriba
            header.style.borderBottom = '1px solid #333';
        }
    }
    
    // 3. Lógica para el Reproductor de Música (Específico para music.html)
    const musicTable = document.querySelector('.music-table');

    if (musicTable) {
        let currentAudio = null;
        let currentIcon = null;

        musicTable.addEventListener('click', (e) => {
            const row = e.target.closest('.track-row');
            // Ignorar clic si no es fila o es el botón de descarga
            if (!row || e.target.closest('.btn-download-cta')) return; 

            const icon = row.querySelector('.icon-play-pause');
            // El ID del audio es el data-track-id del tr
            const trackId = row.dataset.trackId;
            const audio = document.getElementById('audio-' + trackId);

            if (audio) {
                if (currentAudio && currentAudio !== audio) {
                    // Si otro audio está sonando, pausarlo
                    currentAudio.pause();
                    currentIcon.textContent = '▶';
                    currentAudio.currentTime = 0; // Reiniciar
                }

                if (audio.paused) {
                    // Reproducir el audio actual
                    audio.play();
                    icon.textContent = '⏸';
                    currentAudio = audio;
                    currentIcon = icon;
                } else {
                    // Pausar el audio actual
                    audio.pause();
                    icon.textContent = '▶';
                    currentAudio = null;
                    currentIcon = null;
                }
            }
        });
    }
});