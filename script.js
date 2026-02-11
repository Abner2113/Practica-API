const API_URL = "https://rickandmortyapi.com/api/character";

const cargarPersonajes = () => {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const contenedor = document.getElementById("personajes");
      if (!contenedor) return;

      contenedor.innerHTML = "";

      data.results.forEach(personaje => {
        contenedor.innerHTML += `
          <div class="card">
            <h3>${personaje.name}</h3>
            <img src="${personaje.image}">
            <br>
            <a href="detalle.html?id=${personaje.id}">
              Ver detalles
            </a>
          </div>
        `;
      });
    });
};

const cargarDetalle = () => {
  const contenedor = document.getElementById("detalle");
  if (!contenedor) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  fetch(`${API_URL}/${id}`)
    .then(res => res.json())
    .then(data => {
      contenedor.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${data.image}">
        <p>Status: ${data.status}</p>
        <p>Especie: ${data.species}</p>
        <p>Género: ${data.gender}</p>
        <p>Origen: ${data.origin.name}</p>
        <p>Ubicación: ${data.location.name}</p>
      `;
    });
};

const iniciarApp = () => {
  cargarPersonajes();
  cargarDetalle();
};

iniciarApp();
