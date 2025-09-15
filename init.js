
// Import the readline module and create an interface for reading input/output from the console
const readline = require('readline').createInterface({
  input: process.stdin,   // Take input from the standard input (keyboard)
  output: process.stdout  // Output text to the console
});

// Counter to track how many times the question has been asked
let ind = 1;

/**
 * Function that repeatedly asks the user for input
 */
function AskName() {
  readline.question('Once there was a flying monkey', input => {
    
    // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("Thanks for chatting with me, BYE!");
      readline.close(); // Close the input stream
      return;
    }

    // Respond differently based on the number of times the question has been asked
    if (ind === 1) {
      console.log("He was a king:", input);
    } else if (ind === 2) {
      console.log("he ate lots of bananas:", input);
    } else if (ind === 3) {
      console.log("His kingdom had all the bananas he could ever need:", input);
    }

    // Increment the counter for the next round
    ind = ind + 1;

    // Recursively call the function to keep the loop going
    AskName();
  });
}

// Start the input loop
AskName();

