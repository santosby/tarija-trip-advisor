// js/mapa.js
import { lugaresTarija } from './data.js';
import { generateStars } from './ui.js'; // Reutilizamos tu generador de estrellas

export function initMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;

    // 1. Inicializar el mapa centrado en Tarija, Bolivia [Latitud, Longitud]
    // El '14' es el nivel de zoom inicial para que se vea el centro urbano perfectamente
    const map = L.map('map').setView([-21.5354, -64.7294], 14);

    // 2. Cargar la capa de diseño del mapa (OpenStreetMap con estilo limpio)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // 3. Recorrer los lugares de data.js e insertarlos como marcadores
    lugaresTarija.forEach(lugar => {
        // CORRECCIÓN: Validación adaptada a la estructura de tu data.js (objeto coordenadas)
        if (!lugar.coordenadas || !lugar.coordenadas.lat || !lugar.coordenadas.lng) return;

        // CORRECCIÓN: Crear el marcador usando la propiedad anidada correcta
        const marker = L.marker([lugar.coordenadas.lat, lugar.coordenadas.lng]).addTo(map);

        // Diseñar el HTML que se verá dentro del globo flotante al hacer clic
        const popupContent = `
            <div style="width: 220px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #2c3e50; line-height: 1.4;">
                <img src="${lugar.imagen}" alt="${lugar.nombre}" style="width:100%; height:110px; object-fit:cover; border-radius:6px; margin-bottom:8px;" onerror="this.src='https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=500'">
                
                <div style="margin-bottom: 4px;">
                    <span style="font-size:10px; background:#800020; color:#fff; padding:2px 6px; border-radius:4px; font-weight:700; text-transform:uppercase;">
                        ${lugar.categoria}
                    </span>
                </div>
                
                <h4 style="margin: 4px 0 2px 0; font-size:14px; font-weight:700; color:#000;">${lugar.nombre}</h4>
                <p style="margin:0 0 6px 0; font-size:11px; color:#7f8c8d;"><i class="fa-solid fa-location-dot" style="color:#ef4444; margin-right:2px;"></i> ${lugar.ubicacion}</p>
                
                <div style="display:flex; align-items:center; gap:5px; margin-bottom:10px; font-size:12px;">
                    <span style="color:#ffb400; display:flex; gap:1px;">${generateStars(lugar.calificacion)}</span>
                    <strong style="color:#000;">${lugar.calificacion}</strong>
                </div>
                
                <button onclick="window.location.href='detalle.html?id=${lugar.id}'" 
                        style="width:100%; background:#34e0a1; color:#000; border:none; padding:8px 0; border-radius:20px; font-size:12px; font-weight:700; cursor:pointer; text-align:center; transition: background 0.2s; font-family:inherit;">
                    Ver detalles
                </button>
            </div>
        `;

        // Vincular el popup al marcador
        marker.bindPopup(popupContent);
    });
}