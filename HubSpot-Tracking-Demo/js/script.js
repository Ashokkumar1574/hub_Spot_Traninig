
// Demo website JavaScript

console.log("TechNova website loaded successfully.");

// Contact form demo
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const result = document.getElementById("formMessage");

        if (!name || !email || !message) {
            result.textContent = "Please complete all fields.";
            return;
        }

        result.textContent =
            "Thank you, " + name + "! This is a demo form submission.";

        contactForm.reset();

        console.log("Demo form submitted.");
    });
}
