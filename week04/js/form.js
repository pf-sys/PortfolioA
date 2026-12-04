//!-- task 1
const annualCosts = {
    community: 0,
    pro: 144,
    enterprise: 588
};

const membershipRadios = document.querySelectorAll('input[name="membership"]');
const costMessage = document.getElementById('annual-cost-message');

membershipRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        const cost = annualCosts[radio.value];
        costMessage.textContent = `Annual equivalent cost: \$${cost}/year`;
    });
});

//!-- task 2 
const showPassword = document.getElementById('show-password');
const passwordField = document.getElementById('password');

showPassword.addEventListener("click", () => {
    const type = passwordField.type === "password" ? "text" : "password";
    passwordField.setAttribute("type", type);
});

//!-- task 3
const textEl = document.getElementById("comments");
const totalCounter = document.getElementById("total-counter");
const remainingCounter = document.getElementById("remaining-counter");

textEl.addEventListener("input", () => {
    const total = textEl.value.length;
    const remaining = 100 - total;

    totalCounter.textContent = total;
    remainingCounter.textContent = remaining;
});

//!-- task 4

const registrationForm = document.getElementById("registration-form");
const errorContainer = document.getElementById("error-container");

function handleFormSubmit(event) {

    // clear previous errors
    errorContainer.innerHTML = "";

    // form values
    const fullName = document.getElementById("fname").value.trim();
    const email = document.getElementById("email").value.trim();
    const username = document.getElementById("uname").value.trim();
    const password = document.getElementById("password").value;
    const consent = document.getElementById("consent").checked;

    // store validation errors
    let errors = [];

    // fname
    if (fullName.length < 2) {
        errors.push("Full Legal Name must contain at least 2 characters.");
    }

    // email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        errors.push("Please enter a valid email address (e.g., user@domain.com).");
    }

    // username conditions
    if (username.length < 4 || username.length > 20) {
        errors.push("Preferred Username must be between 4 and 20 characters.");
    }

    // pword
    if (password.length < 8) {
        errors.push("Account Password must contain at least 8 characters.");
    }

    // consent
    if (!consent) {
        errors.push("You must agree to the Terms of Service and Privacy Policy.");
    }

    // error check x2
    if (errors.length > 0) {

        // Prevent form submission
        event.preventDefault();

        // Display errors as a bulleted list
        errorContainer.innerHTML = `
            <div class="error-message">
                <h3>Please correct the following errors:</h3>
                <ul>
                    ${errors.map(error => `<li>${error}</li>`).join("")}
                </ul>
            </div>
        `;

        // move to error container
        errorContainer.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}

// listen for form submission
registrationForm.addEventListener("submit", handleFormSubmit);