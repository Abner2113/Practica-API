const url = "https://rickandmortyapi.com/api/character";

fetch(url)
  .then(res => res.json())
  .then(data => {
    const contenedor = document.getElementById("personajes");

    data.results.forEach(personaje => {
      contenedor.innerHTML += `
        <div class="card">
          <h3>${personaje.name}</h3>
          <img src="${personaje.image}">
          <a href="detalle.html?id=${personaje.id}"> Ver detalles </a>
        </div>
      `;
    });
  });
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(`https://rickandmortyapi.com/api/character/${id}`)
  .then(res => res.json())
  .then(data => {
    document.getElementById("detalle").innerHTML = `
      <h2>${data.name}</h2>
      <img src="${data.image}">
      <p>Status: ${data.status}</p>
      <p>Specie: ${data.species}</p>
      <p>Genero: ${data.gender}</p>
      <p>Origen: ${data.origin.name}</p>
      <p>Ubicación: ${data.location.name}</p>`;
  });