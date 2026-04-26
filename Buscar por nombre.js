const boton = document.getElementById("botonBuscar");

boton.addEventListener("click", function () {

    const input = document.getElementById("inputPokemon").value.toLowerCase();

    if (input === "") {
        alert("Escribe un nombre de Pokémon");
        return;
    }

    fetch("https://pokeapi.co/api/v2/pokemon/" + input)
        .then(response => {

            if (!response.ok) {
                throw new Error("Pokémon no encontrado");
            }

            return response.json();
        })
        .then(data => {

            const nombre = data.name.charAt(0).toUpperCase() + data.name.slice(1);
            document.getElementById("nombre").textContent = nombre;

            document.getElementById("imagen").src = data.sprites.front_default;

            const tipo = data.types.map(t => t.type.name).join(", ");
            document.getElementById("tipo").textContent = "Tipo: " + tipo;

        })
        .catch(error => {
            document.getElementById("nombre").textContent = "No encontrado";
            document.getElementById("imagen").src = "";
            document.getElementById("tipo").textContent = "";
        });
});

document.getElementById("inputPokemon").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        boton.click();
    }
});