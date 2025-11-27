// --- SCRIPT DE BIENVENIDA DINÁMICA ---
document.addEventListener('DOMContentLoaded', function() {
    const elementoTitulo = document.querySelector('.hero h1');
    const nombreUsuario = nombreUsuario; // Puedes cambiar esto o cargarlo dinámicamente
    const hora = new Date().getHours();
    let saludo;

    if (hora >= 5 && hora < 12) {
        saludo = "Buenos días";
    } else if (hora >= 12 && hora < 19) {
        saludo = "Buenas tardes";
    } else {
        saludo = "Buenas noches";
    }

    // Cambia el título h1 por el saludo personalizado
    if (elementoTitulo) {
        elementoTitulo.textContent = `${saludo}, ${nombreUsuario}`;
    }
});

// --- FUNCIONALIDAD PARA MENÚ MÓVIL (Necesaria para que los submenús funcionen) ---
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

function toggleSubMenu(id) {
    const subMenu = document.getElementById(id);
    subMenu.classList.toggle('active');
}
document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. FUNCIÓN PRINCIPAL DE GESTIÓN DE LIKES ---
    function setupLikeButton(card) {
        // Obtenemos los elementos clave dentro de la tarjeta
        const likeBtn = card.querySelector('.like-btn');
        const likeCountSpan = card.querySelector('.like-count');
        
        // El ID único de la tarjeta para guardar en localStorage (ej: c1, n2)
        const contentId = card.getAttribute('data-id'); 
        
        if (!contentId || !likeBtn || !likeCountSpan) {
            console.error("Falta el atributo data-id, el botón de like o el contador en la tarjeta.");
            return;
        }

        // 2. Cargar el contador guardado (o iniciar en 0)
        let currentLikes = parseInt(localStorage.getItem('likeCount_' + contentId)) || 0;
        likeCountSpan.textContent = currentLikes;

        // 3. Añadir el evento de clic
        likeBtn.addEventListener('click', function() {
            // Incrementar el contador
            currentLikes += 1;
            
            // Actualizar la visualización en la página
            likeCountSpan.textContent = currentLikes;
            
            // 4. Guardar el nuevo contador en el navegador (localStorage)
            localStorage.setItem('likeCount_' + contentId, currentLikes);

            // Opcional: Agregar una pequeña animación/feedback visual
            likeBtn.classList.add('liked-animation');
            setTimeout(() => {
                likeBtn.classList.remove('liked-animation');
            }, 300);
        });
    }

    // --- 5. ENCONTRAR TODAS LAS TARJETAS Y APLICAR LA LÓGICA ---
    
    // Seleccionar todas las tarjetas que tienen un sistema de likes
    const allCards = document.querySelectorAll('.comment-card, .news-card, .media-card');

    allCards.forEach(card => {
        setupLikeButton(card);
    });
});

// Nota: Asegúrate de que tus funciones toggleMobileMenu y toggleSubMenu también estén en este archivo o en el <script> del index.