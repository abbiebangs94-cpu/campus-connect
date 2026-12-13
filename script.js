const detailsButton = document.querySelector("#details-button");
const details = document.querySelector("#details");

// J1: Select the form, name input, email input, event dropdown,
// and message paragraph. Use meaningful variable names.
const interestForm = document.querySelector("#interest-form");
const nameInput = document.querySelector("#student-name");
const emailInput = document.querySelector("#email");
const eventSelect = document.querySelector("#event");
const message = document.querySelector("#message");

// J2: The button responds to a click.
detailsButton.addEventListener("click", function() {
    // J3: Toggle the additional event information.
    if (details.hidden) {
        details.hidden = false;
        detailsButton.textContent = "Hide event details";
    } else {
        details.hidden = true;
        detailsButton.textContent = "Show event details";
    }
});

// J4: Handle form submission.
interestForm.addEventListener("submit", function(event) {
    // J5: Prevent the default form submission.
    event.preventDefault();

    // J6: Retrieve and trim the submitted values.
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const selectedEvent = eventSelect.value;

    // J7: Check for missing information.
    if (name === "" || email === "" || selectedEvent === "") {
        message.textContent = "Please enter your name, email, and select an event.";
    }
    // J8: Check whether the email format is valid.
    else if (!emailInput.validity.valid) {
        message.textContent = "Please enter a valid email address.";
    }
    // J9: Display a personalized confirmation.
    else {
        message.textContent = `Thanks, ${name}! You expressed interest in ${selectedEvent}.`;
    }
});
