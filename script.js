const boton = document.getElementById("botonPokemon");

boton.addEventListener("click", function () {
let id = Math.floor(Math.random() * 1024) + 1;


fetch("https://pokeapi.co/api/v2/pokemon/" + id) 

        .then(response => response.json())
        .then(data => {
         document.getElementById("nombre").textContent = data.name;
         document.getElementById("imagen").src = data.sprites.front_default;
        });
});