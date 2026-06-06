// Simulación de control de accesos y roles (SaaS Ready)
export function checkSession() {
    const container = document.getElementById('auth-nav-container');
    if (!container) return;

    const user = JSON.parse(localStorage.getItem('trip_user'));

    if (user) {
        container.innerHTML = `
            <div class="user-profile-nav">
                <span class="user-badge ${user.rol}"><i class="fa-solid fa-shield"></i> ${user.rol.toUpperCase()}</span>
                <strong>Hola, ${user.nombre}</strong>
                <button id="btn-logout" class="btn-logout"><i class="fa-solid fa-arrow-right-from-bracket"></i></button>
            </div>
        `;
        document.getElementById('btn-logout').addEventListener('click', logout);
    } else {
        container.innerHTML = `
            <button id="btn-login-demo" class="btn-secondary">Demo Login</button>
            <button id="btn-register-biz" class="btn-primary">Registrar mi Negocio</button>
        `;
        document.getElementById('btn-login-demo').addEventListener('click', loginDemo);
        
        // CORRECCIÓN: Evento para redireccionar a la página de registro de negocios
        document.getElementById('btn-register-biz').addEventListener('click', () => {
            window.location.href = 'registrar-negocio.html';
        });
    }

    // Ejecutar la renderización y corrección automática de enlaces en el menú superior
    corregirEnlacesNavegacion();
}

function loginDemo() {
    // Simulamos que un usuario ingresa al sistema comercial
    const mockUser = {
        nombre: "Esteban Rocha",
        rol: "proveedor", // Opciones: 'turista', 'proveedor', 'admin'
        id: 99
    };
    localStorage.setItem('trip_user', JSON.stringify(mockUser));
    checkSession();
    window.location.reload();
}

function logout() {
    localStorage.removeItem('trip_user');
    window.location.reload();
}

// CORRECCIÓN AUTOMÁTICA COMPLETA: Genera e inyecta las pestañas fijas, el menú desplegable reducido y activa la actual de manera dinámica
function corregirEnlacesNavegacion() {
    const navContainer = document.querySelector('.nav-links');
    if (!navContainer) return;

    // Obtener el nombre del archivo html actual en el que está parado el usuario
    const paginaActual = window.location.pathname.split("/").pop() || 'index.html';

    // Páginas hijas del dropdown actualizado (Apuntando exactamente a tus archivos físicos)
    const paginasTarija = ['geografia-tarija.html', 'gastronomia-tarija.html', 'historia-tarija.html', 'areas-protegidas.html'];
    const esPaginaTarija = paginasTarija.includes(paginaActual);

    // Inyectar la estructura maestra incluyendo solo las opciones requeridas (Contacto REMOVIDO)
    navContainer.innerHTML = `
        <a href="index.html" class="${paginaActual === 'index.html' || paginaActual === '' ? 'active' : ''}">Inicio</a>
        
        <div class="dropdown" id="tarija-dropdown-item">
            <span class="dropdown-trigger ${esPaginaTarija ? 'active' : ''}">
                Acerca de Tarija <i class="fa-solid fa-chevron-down"></i>
            </span>
            <div class="dropdown-menu">
                <a href="geografia-tarija.html">Geografía de Tarija</a>
                <a href="gastronomia-tarija.html">Gastronomía Tarijeña</a>
                <a href="historia-tarija.html">Historia de Tarija</a>
                <a href="areas-protegidas.html">Áreas Protegidas</a>
            </div>
        </div>

        <a href="explorar.html" class="${paginaActual === 'explorar.html' ? 'active' : ''}">Explorar</a>
        <a href="hoteles.html" class="${paginaActual === 'hoteles.html' ? 'active' : ''}">Hoteles</a>
        <a href="ruta-vino.html" class="${paginaActual === 'ruta-vino.html' ? 'active' : ''}">Ruta del Vino</a>
    `;
}