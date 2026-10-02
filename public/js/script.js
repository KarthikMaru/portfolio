const typingText = document.querySelector("#typing-text");

const roles = [
    "Aspiring Software Engineer",
    "Full-Stack Developer",
    "Problem Solver"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;
        }

    }

    const speed = deleting ? 50 : 100;

    setTimeout(typeEffect, speed);
}

typeEffect();


// CONTACT FORM

const contactForm =
    document.querySelector("#contact-form");

const formMessage =
    document.querySelector("#form-message");


if (contactForm) contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const formData =
        new FormData(contactForm);

    const data = Object.fromEntries(
        formData.entries()
    );

    try {

        formMessage.textContent =
            "Sending message...";

        const response = await fetch("/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        const result =
            await response.json();

        if (result.success) {

            formMessage.textContent =
                "Message sent successfully!";

            contactForm.reset();

        } else {

            formMessage.textContent =
                result.message;
        }

    } catch (error) {

        formMessage.textContent =
            "Unable to send message. Please try again.";

        console.log(error);
    }

});