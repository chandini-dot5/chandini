// Welcome Message
window.onload = function () {
    alert("Welcome to Chandini's Profile!");
};

// Button Click Event
const button = document.querySelector("button");

button.addEventListener("click", function (event) {
    event.preventDefault();

    const firstName = document.querySelector('input[placeholder="name"]').value;
    const lastName = document.querySelector('input[placeholder="last name"]').value;
    const phone = document.querySelector('input[placeholder="phone number"]').value;

    if (firstName === "" || lastName === "" || phone === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (phone.length !== 10 || isNaN(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    alert(
        "Thank you, " +
        firstName +
        " " +
        lastName +
        "! Your details have been submitted successfully."
    );
});