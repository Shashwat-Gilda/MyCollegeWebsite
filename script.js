
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const message = document.getElementById("form-message");

        message.textContent =
            "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();

    });

}
