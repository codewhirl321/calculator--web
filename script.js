const display = document.getElementById("display");

const buttons = document.querySelectorAll(".buttons button");

let expression = "";

/* Calculator Logic */

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        if(value === "C"){

            expression = "";

            display.value = "";
        }

        else if(value === "="){

            try{

                expression = eval(expression).toString();

                display.value = expression;

            }catch{

                display.value = "Error";

                expression = "";
            }

        }

        else{

            expression += value;

            display.value = expression;
        }

    });

});

/* Theme Toggle */

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("sunrise");

    if(document.body.classList.contains("sunrise")){

        themeToggle.textContent = "🌌 Space Mode";

    }
    else{

        themeToggle.textContent = "🌅 Sunrise Mode";

    }

});const quotes = [

    "Math is hard. Let's make it easier. ✨",

    "Need to calculate your bills? I've got you. 💸",

    "Your brain deserves a coffee break. ☕",

    "Numbers don't have to be scary. 😌",

    "Calculating happiness is still impossible. ❤️",

    "Trust me, even calculators make mistakes sometimes. 🤭",

    "Let's turn confusion into answers. 🚀",

    "One calculation away from success. 🌟"

];

const quoteElement = document.getElementById("quote");

let quoteIndex = 0;

setInterval(() => {

    quoteIndex++;

    if(quoteIndex >= quotes.length){

        quoteIndex = 0;
    }

    quoteElement.textContent = quotes[quoteIndex];

}, 3000);