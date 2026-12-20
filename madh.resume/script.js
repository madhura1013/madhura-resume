// Welcome message
function welcome() {
    alert("Welcome to my personal website!");
}

// Contact form submission
function sendMessage(event) {
    event.preventDefault();

    alert("Your message has been submitted successfully!");

    document.querySelector("form").reset();
}

// Display current date
function displayDate() {
    let today = new Date();
    console.log("Today's Date: " + today.toDateString());
}

displayDate();