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
