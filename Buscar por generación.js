const boton = document.getElementById("botonPokemon");

boton.addEventListener("click", function () {

    const gen = document.getElementById("generacion").value;

    const generaciones = {
        1: [1, 151],
        2: [152, 251],
        3: [252, 386],
        4: [387, 493],
        5: [494, 649],
        6: [650, 721],
        7: [722, 809],
        8: [810, 905],
        9: [906, 1025]
    };

    const [min, max] = generaciones[gen];
    const id = Math.floor(Math.random() * (max - min + 1)) + min;

    fetch("https://pokeapi.co/api/v2/pokemon/" + id)
        .then(response => response.json())
        .then(data => {

            const nombre = data.name.charAt(0).toUpperCase() + data.name.slice(1);

            document.getElementById("nombre").textContent = "#" + id + " - " + nombre;
            document.getElementById("imagen").src = data.sprites.front_default;

        })
        .catch(() => {
            document.getElementById("nombre").textContent = "Error al cargar";
        });
});