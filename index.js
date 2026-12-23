
const namepokemon = document.getElementById("name__pokemon");

const imgPokemon = document.getElementById("img__pokemon");

const peticionApi = async () => {

    const peticionGet = await fetch("https://pokeapi.co/api/v2/pokemon/bulbasaur");

    const data = await peticionGet.json();

    console.log(data);

    // Mostrar nombre del Pokemon
    namepokemon.textContent = data.name;

    // Obtener imagen del Pokemon
    const imagenPokemon = data.sprites.other.dream_world.front_default;

    // Mostrar imagen en HTML
    imgPokemon.src = imagenPokemon;

};

peticionApi();
