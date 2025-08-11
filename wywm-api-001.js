// import API-URL
const rayquazaAPI = "https://pokeapi.co/api/v2/pokemon/rayquaza";
const groudonAPI = "https://pokeapi.co/api/v2/pokemon/groudon";
const kyogreAPI = "https://pokeapi.co/api/v2/pokemon/kyogre";

// Event Trigger
const triggerRapi = document.querySelector("#but-ray");
const triggerGapi = document.querySelector("#but-groud");
const triggerKapi = document.querySelector("#but-kyo");

// Event Target
const targetName = document.querySelector("#name");
const targetType = document.querySelector("#typing");
const targetAbility = document.querySelector("#ability");


// window.addEventListener("load", updatePokemon);

triggerRapi.addEventListener('click', () => {
    fetch(rayquazaAPI).then(response => response.json()).then(data => {
        // console.log(data.types[0].type.name);
        const type1 = data.types[0].type.name;
        const type2 = data.types[1].type.name;
        targetType.innerText = `${type1.toUpperCase()}, ${type2.toUpperCase()}`;

        // console.log(data.abilities[0].ability.name)
        const ability1 = data.abilities[0].ability.name;
        targetAbility.innerText = ability1.toUpperCase();

        // console.log(data.forms[0].name)
        const name1 = data.forms[0].name;
        targetName.innerText = name1.toUpperCase();
    });
});

triggerGapi.addEventListener('click', () => {
    fetch(groudonAPI).then(response => response.json()).then(data => {
        // console.log(data.types[0].type.name);
        const type1 = data.types[0].type.name;
        targetType.innerText = type1.toUpperCase();

        // console.log(data.abilities[0].ability.name)
        const ability1 = data.abilities[0].ability.name;
        targetAbility.innerText = ability1.toUpperCase();

        // console.log(data.forms[0].name)
        const name1 = data.forms[0].name;
        targetName.innerText = name1.toUpperCase();
    });
});

triggerKapi.addEventListener('click', () => {
    fetch(kyogreAPI).then(response => response.json()).then(data => {
        // console.log(data.types[0].type.name);
        const type1 = data.types[0].type.name;
        targetType.innerText = type1.toUpperCase();

        // console.log(data.abilities[0].ability.name)
        const ability1 = data.abilities[0].ability.name;
        targetAbility.innerText = ability1.toUpperCase();

        // console.log(data.forms[0].name)
        const name1 = data.forms[0].name;
        targetName.innerText = name1.toUpperCase();
    });
});



