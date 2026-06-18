document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Highlight.js para los bloques de código
    hljs.highlightAll();

    // Sistema de Slides
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    function updateSlides() {
        slides.forEach((slide, index) => {
            if (index === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Actualizar botones
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;

        // Actualizar progreso
        const progress = (currentSlide / (totalSlides - 1)) * 100;
        progressBar.style.width = `${progress}%`;
        
        // Disparar animaciones específicas de la slide si existen
        animateSlide(currentSlide);
    }

    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateSlides();
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlides();
        }
    }

    // Event Listeners para botones
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Event Listener para teclado (Flechas)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'Space') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });

    // Inicializar estado
    updateSlides();

    // Lógica para la animación interactiva del flujo en la Slide 7
    function animateSlide(index) {
        // La slide 7 es el index 6
        if (index === 6) {
            const nodes = document.querySelectorAll('.node');
            let i = 0;
            
            // Limpiar activos
            nodes.forEach(n => n.classList.remove('active'));
            
            const interval = setInterval(() => {
                nodes.forEach(n => n.classList.remove('active'));
                nodes[i].classList.add('active');
                
                i++;
                if (i >= nodes.length) {
                    i = 0; // Loop
                }
            }, 1500);
            
            // Guardar el intervalo en el elemento para limpiarlo después si es necesario
            slides[6].dataset.interval = interval;
        } else {
            // Limpiar intervalos de otras slides
            const oldInterval = slides[6].dataset.interval;
            if (oldInterval) {
                clearInterval(parseInt(oldInterval));
            }
        }
    }
});
