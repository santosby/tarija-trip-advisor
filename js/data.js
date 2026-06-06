// js/data.js

// Base de datos
export const lugaresTarija = [
    {
        id: 1,
        nombre: "Bodega Campos de Solana",
        categoria: "bodegas",
        descripcion: "Una de las bodegas más galardonadas de Bolivia, famosa por su vino de altura y tours de cata.",
        ubicacion: "El Valle de la Concepción",
        calificacion: 4.8,
        totalResenas: 124,
        precio: "$$$",
        imagen: "assets/images/solana.jpg",
        coordenadas: { lat: -21.6543, lng: -64.7123 },
        destacado: true
    },
    {
        id: 2,
        nombre: "La Casa Dorada",
        categoria: "cultura",
        descripcion: "Majestuosa obra arquitectónica de finales del siglo XIX, actual Casa de la Cultura de Tarija.",
        ubicacion: "Centro Histórico, Calle Ingavi",
        calificacion: 4.6,
        totalResenas: 89,
        precio: "$",
        imagen: "assets/images/dorada.jpg",
        coordenadas: { lat: -21.5354, lng: -64.7294 },
        destacado: true
    },
    {
        id: 3,
        nombre: "El Saice de la Doña",
        categoria: "restaurantes",
        descripcion: "El rincón gastronómico más icónico para probar el auténtico saice tarijeño con su ranga y chuño.",
        ubicacion: "Mercado Central",
        calificacion: 4.9,
        totalResenas: 210,
        precio: "$",
        imagen: "assets/images/saice.jpg",
        coordenadas: { lat: -21.5340, lng: -64.7301 },
        destacado: false
    },
    {
        id: 4,
        nombre: "Hotel Los Parrales",
        categoria: "hoteles",
        descripcion: "Exclusivo hotel de 5 estrellas ubicado a orillas del río Guadalquivir, ideal para relajarse con vistas de  y alta gastronomía.",
        ubicacion: "Urb. El Elbion, Zona El Portillo",
        calificacion: 4.9,
        totalResenas: 142,
        precio: "$$$",
        imagen: "assets/images/parrales.jpg",
        coordenadas: { lat: -21.5542, lng: -64.7011 },
        destacado: true
    },
    {
        id: 5,
        nombre: "Hostal Casa Blanca",
        categoria: "hoteles",
        descripcion: "Un ambiente acogedor y residencial en pleno centro tarijeño, con espacios coloniales hermosos y excelente atención familiar.",
        ubicacion: "Calle General Trigo",
        calificacion: 4.5,
        totalResenas: 64,
        precio: "$",
        imagen: "assets/images/blanca.jpg",
        coordenadas: { lat: -21.5362, lng: -64.7288 },
        destacado: false
    },
    {
        id: 6,
        nombre: "Reserva Cordillera de Sama y Lagunas de Tajzara",
        categoria: "aventura",
        descripcion: "Un ecosistema impresionante que combina lagunas altoandinas repletas de flamencos rosa, dunas de arena fina y los milenarios Caminos del Inca. Ideal para amantes del trekking de altura y la fotografía.",
        ubicacion: "Cordillera de Sama",
        calificacion: 4.8,
        totalResenas: 53,
        precio: "$",
        imagen: "assets/images/reserva.jpg",
        coordenadas: { lat: -21.4694, lng: -65.0111 },
        destacado: true
    },
    {
        id: 7,
        nombre: "Pozas y Cascadas de Coimata",
        categoria: "aventura",
        descripcion: "Un rincón natural paradisíaco famoso por sus caídas de agua cristalina y pozas naturales profundas. Es el lugar perfecto para realizar caminatas de media montaña y refrescarse bajo el sol tarijeño.",
        ubicacion: "San Lorenzo",
        calificacion: 4.6,
        totalResenas: 42,
        precio: "$",
        imagen: "assets/images/coimata.jpg",
        coordenadas: { lat: -21.4112, lng: -64.7934 },
        destacado: false
    },
    {
        id: 8,
        nombre: "Chorrillos de San Pedro de Sola",
        categoria: "aventura",
        descripcion: "Ruta de turismo ecológico comunitario. Una caminata hermosa siguiendo el curso del río que te lleva a imponentes caídas de agua escondidas entre los cerros, ideal para avistamiento de cóndores y camping.",
        ubicacion: "Comunidad de San Pedro de Sola",
        calificacion: 4.7,
        totalResenas: 29,
        precio: "$",
        imagen: "assets/images/chorrillos.jpg",
        coordenadas: { lat: -21.5714, lng: -64.8251 },
        destacado: false
    }
];

export const resenasLugares = [
    {
        id: 101,
        lugarId: 1,
        usuario: "Carlos Mendoza",
        avatar: "assets/icons/user1.png",
        estrellas: 5,
        fecha: "2026-05-15",
        comentario: "Excelente atención. El vino de altura es de otro planeta. El recorrido por los viñedos vale totalmente la pena.",
        respuestaPropietario: "¡Muchas gracias Carlos! Te esperamos en la época de vendimia para que conozcas los nuevos cultivos."
    }
    
];