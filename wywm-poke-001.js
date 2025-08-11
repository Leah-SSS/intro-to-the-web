//define Event Trigger & targets
const triggerR = document.querySelector("#but-ray")
const targetR = document.querySelector("#img-r");

const triggerG = document.querySelector("#but-groud");
const targetG = document.querySelector("#img-g");

const triggerK = document.querySelector("#but-kyo");
const targetK = document.querySelector("#img-k");

//define Event 
triggerR.addEventListener("click",() => {
    pokeSwitch(targetR, targetG, targetK);
    // if (targetR.style.display == "none") {
    //     targetR.style.removeProperty("display");
    // } else {
    //     targetR.style.display = "none";
    // };
    onlyOne(targetR, targetG, targetK);
});


triggerG.addEventListener("click",() => {
    pokeSwitch(targetG, targetR, targetK);
    onlyOne(targetG, targetR, targetK);
});

triggerK.addEventListener("click",() => {
    pokeSwitch(targetK, targetG, targetR);
    onlyOne(targetK, targetG, targetR);
});

//define Action
function pokeSwitch(img1, img2, img3) {
    //if display=on, and other 2 are none, do NOT turn off
    //if display=on, switch display => nothing
    //if display=off,switch display => on
    if (img1.style.display !== "none" && img2.style.display == "none" && img3.style.display == "none") {
        img2.style.display = "none";
        img3.style.display = "none";
    } else if (img1.style.display !== "none") {
        img1.style.display = "none";
    } else { img1.style.removeProperty("display");
    };
};

function onlyOne(img1, img2, img3) {
    if (img1 !== "none") {
        img2.style.display = "none";
        img3.style.display = "none";
    };
};


