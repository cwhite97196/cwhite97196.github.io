
// =====================================
// PALINDROME CHECKER CODE
// =====================================

// Get button element
const startBtn = document.getElementById("startBtn");

// Get results div
const resultsDiv = document.getElementById("palResults");

// When button clicked
startBtn.onclick = function () {

    // Loop control variable
    let keepGoing = true;

    // Loop until user quits
    while (keepGoing) {

        // Ask user for a string
        let userInput = prompt("Enter a word or phrase:");

        // If cancel pressed
        if (userInput === null) {
            break;
        }

        // Remove spaces + lowercase
        let cleaned = userInput.replace(/\s+/g, "").toLowerCase();

        // Reverse string
        let reversed = cleaned.split("").reverse().join("");

        // Check palindrome
        let isPalindrome = cleaned === reversed;

        // Display result
        if (isPalindrome) {
            resultsDiv.innerHTML += `<p class="success">"${userInput}" is a palindrome!</p>`;
            alert(userInput + " IS a palindrome!");
        } else {
            resultsDiv.innerHTML += `<p class="warning">"${userInput}" is NOT a palindrome.</p>`;
            alert(userInput + " is NOT a palindrome.");
        }

        // Ask user if they want another word
        let again = confirm("Enter another word?");

        if (!again) {
            keepGoing = false;
        }
    }

    alert("Palindrome checker finished.");
};
