const quotes = [
    "Success is not final, failure is not fatal.",
    "Dream big and dare to fail.",
    "Stay hungry, stay foolish.",
    "Do something today your future self will thank you for.",
    "Consistency beats motivation."
];

const button =
document.getElementById("btn");

button.addEventListener("click", function(){

    let randomIndex =
    Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").textContent =
    quotes[randomIndex];
});