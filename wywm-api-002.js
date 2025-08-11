// import API-URL
const pokemonAPI = "https://pokeapi.co/api/v2/pokemon/";

// Event Trigger
const triggerSelect = document.querySelector("#start");


// Event Target
const targetOption = document.querySelector("#poke-search");
const targetOption1 = document.querySelector("poke-sprite");


// Event Define
triggerSelect.addEventListener('click', () => {
    fetch(pokemonAPI).then(response => response.json()).then(data => {
        // console.log(data.results);
        const pokemonArray = data.results;
        var tagVersion = 1;

        pokemonArray.forEach(pokemon => {
            // create Option Tag
            // console.log(tagVersion);
            const option = document.createElement("option");
            option.innerText = pokemon.name;
            option.setAttribute("id", `pokemon ${tagVersion}`);
            option.setAttribute("value", tagVersion)
            tagVersion = tagVersion + 1;

            // append Options Tag
            targetOption.appendChild(option);
        });
    });
});



// retrieve Sprite event




