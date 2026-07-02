document.addEventListener('DOMContentLoaded', () => {
    
    // --- REFERENCIAS ELEMENTOS HTML ---
    const tabOffers = document.getElementById('tab-offers');
    const tabRequests = document.getElementById('tab-requests');
    const sectionOffers = document.getElementById('section-offers');
    const sectionRequests = document.getElementById('section-requests');
    const searchInput = document.getElementById('searchInput');
    
    const btnOfferService = document.getElementById('btn-offer-service');
    const btnPostDesire = document.getElementById('btn-post-desire');
    const cardActionBtns = document.querySelectorAll('.card-action-btn');

    // --- LOGICA DE CAMBIO DE PESTAÑAS ---
    function switchTab(type) {
        if (type === 'offers') {
            tabOffers.classList.add('active');
            tabRequests.classList.remove('active');
            sectionOffers.classList.remove('hidden');
            sectionRequests.classList.add('hidden');
        } else {
            tabRequests.classList.add('active');
            tabOffers.classList.remove('active');
            sectionRequests.classList.remove('hidden');
            sectionOffers.classList.add('hidden');
        }
        
        // Limpiar el buscador y reiniciar la vista de tarjetas con animación suave
        searchInput.value = '';
        filterCards();
    }

    // --- LÓGICA DEL BUSCADOR EN TIEMPO REAL ---
    function filterCards() {
        const query = searchInput.value.toLowerCase();
        const activeSection = document.querySelector('.grid-container:not(.hidden)');
        const cards = activeSection.getElementsByClassName('card');

        for (let card of cards) {
            const keywords = card.getAttribute('data-title');
            if (keywords.includes(query)) {
                card.style.display = "flex";
                // Pequeño efecto visual al filtrar
                card.style.animation = "fadeIn 0.3s ease-in-out"; 
            } else {
                card.style.display = "none";
            }
        }
    }

    // --- ASIGNACIÓN DE EVENTOS ---
    tabOffers.addEventListener('click', () => switchTab('offers'));
    tabRequests.addEventListener('click', () => switchTab('requests'));
    searchInput.addEventListener('keyup', filterCards);

    // --- ACCIONES (MOCKUPS PARA PRESENTACIÓN) ---
    btnOfferService.addEventListener('click', () => {
        alert('✨ Redirigiendo al Dashboard del Profesional para crear nueva oferta...');
    });

    btnPostDesire.addEventListener('click', () => {
        alert('📝 Abriendo modal para redactar requerimiento de trabajo...');
    });

    cardActionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const cardTitle = e.target.closest('.card').querySelector('.card-title').innerText;
            alert(`🚀 Iniciando proceso para:\n"${cardTitle}"`);
        });
    });
});