// js/ui.js
import { lugaresTarija, resenasLugares } from './data.js';

// --- GENERADOR DE ESTRELLAS REUTILIZABLE ---
export function generateStars(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) starsHtml += '<i class="fa-solid fa-star"></i>';
        else if (i === fullStars + 1 && hasHalfStar) starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
        else starsHtml += '<i class="fa-regular fa-star"></i>';
    }
    return starsHtml;
}

// --- LÓGICA DE LA PÁGINA EXPLORAR ---
export function initExplorer() {
    const container = document.getElementById('explorer-places-container');
    if (!container) return;

    const searchInput = document.getElementById('explorer-search');
    const categorySelect = document.getElementById('filter-category');
    const priceSelect = document.getElementById('filter-price');
    const btnClean = document.getElementById('btn-clean-filters');

    // Leer parámetros de URL si viene desde la Home (Categorías o Buscador del Hero)
    const urlParams = new URLSearchParams(window.location.search);
    
    if (urlParams.get('cat') && categorySelect) {
        categorySelect.value = urlParams.get('cat');
    }
    
    // MEJORA: Si viene un texto de búsqueda desde el index.html, lo inyecta en el input
    if (urlParams.get('search') && searchInput) {
        searchInput.value = decodeURIComponent(urlParams.get('search'));
    }

    function filtrarYRenderizar() {
        const text = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const cat = categorySelect ? categorySelect.value : 'todos';
        const price = priceSelect ? priceSelect.value : 'todos';

        const filtrados = lugaresTarija.filter(lugar => {
            // Se busca coincidencia tanto en el nombre, ubicación o descripción (si existe)
            const matchText = lugar.nombre.toLowerCase().includes(text) || 
                              lugar.ubicacion.toLowerCase().includes(text) ||
                              (lugar.descripcion && lugar.descripcion.toLowerCase().includes(text));
            const matchCat = (cat === 'todos' || lugar.categoria === cat);
            const matchPrice = (price === 'todos' || lugar.precio === price);
            return matchText && matchCat && matchPrice;
        });

        if (filtrados.length === 0) {
            container.innerHTML = `<div class="no-results"><i class="fa-solid fa-circle-info"></i> No se encontraron atractivos con esos criterios.</div>`;
            return;
        }

        container.innerHTML = filtrados.map(lugar => `
            <div class="place-card">
                <div class="place-image-wrapper">
                    <img src="${lugar.imagen}" alt="${lugar.nombre}" class="place-img" onerror="this.src='https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=500'">
                    <span class="place-badge">${lugar.categoria.toUpperCase()}</span>
                </div>
                <div class="place-info">
                    <p class="place-location"><i class="fa-solid fa-location-dot"></i> ${lugar.ubicacion}</p>
                    <h3 class="place-title">${lugar.nombre}</h3>
                    <div class="place-rating">
                        <div class="stars">${generateStars(lugar.calificacion)}</div>
                        <span class="rating-number">${lugar.calificacion}</span>
                    </div>
                    <div class="place-footer">
                        <span class="place-price">Rango: <strong>${lugar.precio}</strong></span>
                        <button class="btn-view-more" onclick="window.location.href='detalle.html?id=${lugar.id}'">Ver detalles</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Listeners interactivos
    if (searchInput) searchInput.addEventListener('input', filtrarYRenderizar);
    if (categorySelect) categorySelect.addEventListener('change', filtrarYRenderizar);
    if (priceSelect) priceSelect.addEventListener('change', filtrarYRenderizar);
    
    if (btnClean) {
        btnClean.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (categorySelect) categorySelect.value = 'todos';
            if (priceSelect) priceSelect.value = 'todos';
            // Limpia visualmente los parámetros de la URL sin recargar la página
            window.history.replaceState({}, document.title, window.location.pathname);
            filtrarYRenderizar();
        });
    }

    filtrarYRenderizar(); // Carga e inicialización de la grilla
}

// --- LÓGICA DE LA PÁGINA DETALLE ---
export function initDetail() {
    const container = document.getElementById('detail-container');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const lugarId = parseInt(urlParams.get('id')) || 1;

    const lugar = lugaresTarija.find(l => l.id === lugarId);
    if (!lugar) {
        container.innerHTML = `<h2>El atractivo solicitado no existe.</h2>`;
        return;
    }

    // Inicializar almacén local de opiniones para interactividad real sin backend
    if (!localStorage.getItem('resenas_data')) {
        localStorage.setItem('resenas_data', JSON.stringify(resenasLugares));
    }

    renderDetailView(container, lugar);
}

function renderDetailView(container, lugar) {
    const todasLasResenas = JSON.parse(localStorage.getItem('resenas_data')) || [];
    const resenasFiltradas = todasLasResenas.filter(r => r.lugarId === lugar.id);

    // Mapeo flexible por si acaso el objeto tiene 'coordenadas' o 'coordinates'
    const coords = lugar.coordenadas || lugar.coordinates;

    // CORREGIDO: Uso de interpolación estándar de JS ${} en lugar de 1{}
    const mapaUrl = (coords && coords.lat && coords.lng)
        ? `https://www.google.com/maps?q=${coords.lat},${coords.lng}`
        : `https://www.google.com/maps?q=${encodeURIComponent(lugar.nombre + ', Tarija, Bolivia')}`;

    container.innerHTML = `
        <div class="detail-header-block">
            <h1>${lugar.nombre}</h1>
            <div class="place-rating">
                <div class="stars">${generateStars(lugar.calificacion)}</div>
                <strong>${lugar.calificacion}</strong> (${resenasFiltradas.length} opiniones registrada${resenasFiltradas.length === 1 ? '' : 's'})
                <span class="separator">|</span>
                <span><i class="fa-solid fa-location-dot"></i> ${lugar.ubicacion}</span>
                <span class="separator">|</span>
                <span>Precio: <strong>${lugar.precio}</strong></span>
            </div>
        </div>

        <div class="detail-gallery">
            <div class="main-photo">
                <img src="${lugar.imagen}" onerror="this.src='https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800'">
            </div>
        </div>

        <div class="detail-content-layout">
            <div class="info-column">
                <h2>Acerca de este lugar</h2>
                <p class="description-text">${lugar.descripcion || 'Sin descripción disponible actualmente.'}</p>
                
                <hr>
                
                <div class="reviews-section-wrapper">
                    <h2>Opiniones de la Comunidad</h2>
                    
                    <div class="add-review-box" id="review-form-container">
                        <h3>Deja tu calificación profesional</h3>
                        <div class="rating-selector">
                            <label>Puntuación: </label>
                            <select id="new-rating-stars">
                                <option value="5">⭐⭐⭐⭐⭐ (Excelente)</option>
                                <option value="4">⭐⭐⭐⭐ (Muy Bueno)</option>
                                <option value="3">⭐⭐⭐ (Regular)</option>
                                <option value="2">⭐⭐ (Malo)</option>
                                <option value="1">⭐ (Pésimo)</option>
                            </select>
                        </div>
                        <textarea id="new-rating-comment" placeholder="Cuéntale a otros viajeros tu experiencia en este rincón chapaco..."></textarea>
                        <button id="btn-submit-review" class="btn-primary">Publicar reseña</button>
                    </div>

                    <div class="reviews-list-container" id="comments-list">
                        ${resenasFiltradas.map(r => `
                            <div class="review-item-card">
                                <div class="review-user-info">
                                    <div class="avatar-fallback">${r.usuario ? r.usuario.charAt(0).toUpperCase() : 'V'}</div>
                                    <div>
                                        <h4>${r.usuario}</h4>
                                        <div class="stars">${generateStars(r.estrellas)}</div>
                                    </div>
                                </div>
                                <p class="review-comment-body">${r.comentario}</p>
                                ${r.respuestaPropietario ? `
                                    <div class="owner-reply">
                                        <h5><i class="fa-solid fa-reply"></i> Respuesta del establecimiento:</h5>
                                        <p>${r.respuestaPropietario}</p>
                                    </div>
                                ` : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <aside class="booking-sticky-card">
                <h3>¿Listo para agendar?</h3>
                <p>Gestiona cotizaciones o reservas directas de manera inmediata.</p>
                <button id="btn-trigger-booking" class="btn-search" style="width:100%; margin-top:15px; cursor:pointer;"><i class="fa-solid fa-calendar-days"></i> Solicitar Reserva</button>
                
                <a href="${mapaUrl}" target="_blank" class="btn-maps-redirect">
                    <i class="fa-solid fa-map-location-dot" style="color: #ef4444;"></i> Ver ubicación en Google Maps
                </a>
            </aside>
        </div>

        <div id="booking-modal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:9999; justify-content:center; align-items:center;">
            <div style="background:#fff; padding:30px; border-radius:12px; width:90%; max-width:400px; box-shadow:0 5px 15px rgba(0,0,0,0.3); position:relative; color:#2c3e50;">
                <h3 style="margin-bottom:15px; font-size:20px; font-weight:700; color:#000;">Reservar en ${lugar.nombre}</h3>
                
                <label style="display:block; margin-bottom:5px; font-size:14px; font-weight:600;">Fecha de la Reserva:</label>
                <input type="date" id="booking-date" style="width:100%; padding:10px; margin-bottom:15px; border-radius:6px; border:1px solid #ccc; outline:none;">
                
                <label style="display:block; margin-bottom:5px; font-size:14px; font-weight:600;">Cantidad de Personas:</label>
                <input type="number" id="booking-guests" min="1" value="2" style="width:100%; padding:10px; margin-bottom:20px; border-radius:6px; border:1px solid #ccc; outline:none;">
                
                <div style="display:flex; gap:10px; justify-content:flex-end;">
                    <button id="btn-cancel-booking" style="background:#e2e8f0; border:none; padding:10px 15px; border-radius:20px; cursor:pointer; font-weight:600; color:#000;">Cancelar</button>
                    <button id="btn-confirm-booking" style="background:var(--primary-color, #319795); border:none; padding:10px 20px; border-radius:20px; cursor:pointer; font-weight:700; color:#fff;">Confirmar Reserva</button>
                </div>
            </div>
        </div>
    `;

    // --- LÓGICA DE CONTROL DEL MODAL ---
    const bookingModal = document.getElementById('booking-modal');
    const btnTriggerBooking = document.getElementById('btn-trigger-booking');
    const btnCancelBooking = document.getElementById('btn-cancel-booking');
    const btnConfirmBooking = document.getElementById('btn-confirm-booking');

    if (btnTriggerBooking && bookingModal) {
        // Abrir ventana
        btnTriggerBooking.addEventListener('click', () => {
            bookingModal.style.display = 'flex';
            // Autocompletar con la fecha del día siguiente de manera predeterminada
            const hoy = new Date();
            hoy.setDate(hoy.getDate() + 1);
            document.getElementById('booking-date').value = hoy.toISOString().split('T')[0];
        });

        // Cancelar y cerrar ventana
        btnCancelBooking.addEventListener('click', () => {
            bookingModal.style.display = 'none';
        });

        // Guardar/Confirmar simulación
        btnConfirmBooking.addEventListener('click', () => {
            const fechaSeleccionada = document.getElementById('booking-date').value;
            const cantidadPersonas = document.getElementById('booking-guests').value;

            if (!fechaSeleccionada) {
                alert("Por favor, introduce una fecha válida para agendar la reserva.");
                return;
            }

            alert(`¡Reserva Solicitada Exitosamente!\n\nDestino: ${lugar.nombre}\nFecha agendada: ${fechaSeleccionada}\nNº de Personas: ${cantidadPersonas}\n\nEl establecimiento procesará tu solicitud inmediatamente.`);
            bookingModal.style.display = 'none';
        });
    }

    
    const btnSubmit = document.getElementById('btn-submit-review');
    if (btnSubmit) {
        btnSubmit.addEventListener('click', () => {
            const user = JSON.parse(localStorage.getItem('trip_user')) || { nombre: "Viajero Anónimo" };
            const estrellas = parseInt(document.getElementById('new-rating-stars').value);
            const comentario = document.getElementById('new-rating-comment').value;

            if (!comentario.trim()) {
                alert("Por favor escribe una reseña válida.");
                return;
            }

            const nuevaResena = {
                id: Date.now(),
                lugarId: lugar.id,
                usuario: user.nombre,
                estrellas: estrellas,
                comentario: comentario,
                respuestaPropietario: null
            };

            todasLasResenas.unshift(nuevaResena);
            localStorage.setItem('resenas_data', JSON.stringify(todasLasResenas));
            renderDetailView(container, lugar); // Re-renderizado reactivo
        });
    }
}