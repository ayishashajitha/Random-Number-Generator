let button = document.getElementById("generateBtn");

let result = document.getElementById("result");

button.addEventListener("click", function() {

    // Generate a random number between 1 and 50
    let number = Math.floor(Math.random() * 50) + 1;

    // Display the number
    result.textContent = number;

    // Change text and background colours
    result.style.color = "green";
    result.style.backgroundColor = "lightblue";

});