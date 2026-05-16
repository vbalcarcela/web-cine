// URL de tu API de cartelera
const API_URL = 'http://52.171.58.51:8080/api/cartelera';

// Elementos del DOM
const contenedor = document.getElementById('contenedor-peliculas');
const cargando = document.getElementById('cargando');

// Función asíncrona para obtener los datos de la API
async function obtenerCartelera() {
    try {
        const respuesta = await fetch(API_URL);
        
        // Verificamos si la respuesta del servidor es correcta
        if (!respuesta.ok) {
            throw new Error('No se pudo conectar con la API de Cine Guate');
        }

        const peliculas = await respuesta.json();
        
        // Ocultamos el mensaje de carga
        cargando.style.display = 'none';

        // Renderizamos las películas en pantalla
        renderizarPeliculas(peliculas);

    } catch (error) {
        console.error('Error:', error);
        cargando.innerText = '⚠️ Error al cargar la cartelera. Inténtalo más tarde.';
    }
}

// Función para construir el HTML de cada película de manera dinámica
function renderizarPeliculas(listaPeliculas) {
    // Si la API viene vacía
    if (listaPeliculas.length === 0) {
        contenedor.innerHTML = '<p class="mensaje-alerta">Por el momento no hay películas programadas.</p>';
        return;
    }

    // Recorremos el JSON recibido
    listaPeliculas.forEach(pelicula => {
        // Creamos el elemento div de la tarjeta
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta-pelicula');

        // Estructuramos el contenido usando los campos exactos de tu JSON
        tarjeta.innerHTML = `
            <div class="poster-container">
                <img src="${pelicula.Poster}" alt="Poster de ${pelicula.Title}" class="poster" onerror="this.src='https://placehold.co/300x450?text=Sin+Poster'">
            </div>
            <div class="info-pelicula">
                <h3>${pelicula.Title} (${pelicula.Year})</h3>
                
                <div class="meta-info">
                    <span class="tag-genero">${pelicula.Type || 'General'}</span>
                    <span class="tag-ubicacion">📍 ${pelicula.Ubication || 'Sede Central'}</span>
                </div>

                <p class="descripcion">${pelicula.description || 'Sin descripción disponible.'}</p>
                
                <button class="btn-boletos">Comprar Boletos</button>
            </div>
        `;

        // Añadimos la tarjeta al contenedor principal
        contenedor.appendChild(tarjeta);
    });
}

// Ejecutamos la función al cargar la página
obtenerCartelera();