// js/main.js
import { lugaresTarija } from './data.js';
import { generateStars } from './ui.js'; // Reutilizamos la función de ui.js para no duplicar código

document.addEventListener('DOMContentLoaded', () => {
    initFeaturedPlaces();
    initCategoryFilters();
    initMainSearch(); // Inicializa el buscador principal del Hero
});

// Función para renderizar las tarjetas de TripAdvisor en la Home
function initFeaturedPlaces() {
    const container = document.getElementById('featured-places-container');
    if (!container) return;

    // Filtrar solo los lugares destacados para la Home
    const destacados = lugaresTarija.filter(lugar => lugar.destacado);

    container.innerHTML = destacados.map(lugar => `
        <div class="place-card" data-id="${lugar.id}">
            <div class="place-image-wrapper">
                <img src="${lugar.imagen}" alt="${lugar.nombre}" class="place-img" onerror="this.src='https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=500'">
                <span class="place-badge">${lugar.categoria.toUpperCase()}</span>
            </div>
            <div class="place-info">
                <p class="place-location"><i class="fa-solid fa-location-dot"></i> ${lugar.ubicacion}</p>
                <h3 class="place-title">${lugar.nombre}</h3>
                
                <div class="place-rating">
                    <div class="stars">
                        ${generateStars(lugar.calificacion)}
                    </div>
                    <span class="rating-number">${lugar.calificacion}</span>
                    <span class="rating-reviews">(${lugar.totalResenas} opiniones)</span>
                </div>
                
                <div class="place-footer">
                    <span class="place-price">Rango: <strong>${lugar.precio}</strong></span>
                    <button class="btn-view-more" onclick="window.location.href='detalle.html?id=${lugar.id}'">Ver detalles</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Escuchador de clics en las tarjetas de categorías de la Home
function initCategoryFilters() {
    const categories = document.querySelectorAll('.category-card');
    categories.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            // Redirecciona a explorar pasando el filtro de categoría por la URL
            window.location.href = `explorar.html?cat=${cat}`;
        });
    });
}

// NUEVA: Manejo del buscador principal en el Hero de la Home
function initMainSearch() {
    const btnSearch = document.getElementById('btn-search');
    const mainSearchInput = document.getElementById('main-search');

    if (btnSearch && mainSearchInput) {
        const ejecutarBusqueda = () => {
            const query = mainSearchInput.value.trim();
            if (query !== "") {
                // Redirecciona pasándole el texto de búsqueda codificado en la URL
                window.location.href = `explorar.html?search=${encodeURIComponent(query)}`;
            } else {
                window.location.href = 'explorar.html';
            }
        };

        // Evento al hacer clic en el botón verde "Buscar"
        btnSearch.addEventListener('click', ejecutarBusqueda);

        // Evento al presionar "Enter" dentro del input de texto
        mainSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                ejecutarBusqueda();
            }
        });
    }
}