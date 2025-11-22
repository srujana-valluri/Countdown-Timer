const readline = require('readline-sync'); // <-- import readline-sync

// Ask user for countdown seconds
let seconds = parseInt(readline.question("Enter number of seconds to countdown: "));

if (isNaN(seconds) || seconds <= 0) {
    console.log("Please enter a valid number greater than 0.");
} else {
    // Start countdown
    let countdown = setInterval(() => {
        console.log(`Time left: ${seconds} seconds`);
        seconds--;

        if (seconds < 0) {
            clearInterval(countdown);
            console.log("Countdown Complete!");
        }
    }, 1000);

    // Check for 's' key to stop countdown
    function checkStopKey() {
        setTimeout(() => {
            let stop = readline.question("Press 's' to stop the countdown: ");
            if (stop.toLowerCase() === 's') {
                clearInterval(countdown);
                console.log("Countdown Stopped by User!");
            } else {
                checkStopKey(); // keep checking
            }
        }, 1000);
    }

    checkStopKey();
}
