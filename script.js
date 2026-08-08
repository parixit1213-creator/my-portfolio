console.log("Personal website loaded successfully!");

const button = document.querySelector(".btn");

button.addEventListener("click", function () {
    console.log("Projects section opened!");
});console.log("Personal website loaded successfully!");

const buttons = document.querySelectorAll(".btn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        console.log("Button clicked!");

    });

});/* TYPING ANIMATION */

const words = [
    "BCA Student 💻",
    "C Programmer",
    "Web Developer",
    "Future Software Developer 🚀"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const typing = document.getElementById("typing");

    const word = words[wordIndex];

    if (!deleting) {

        typing.textContent =
            word.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === word.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typing.textContent =
            word.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1) % words.length;
        }
    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );
}

typeEffect();


/* DARK / LIGHT MODE */

const themeBtn =
    document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light");

    if (
        document.body.classList.contains("light")
    ) {
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }

});


/* CONTACT FORM */

const form =
    document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    document.getElementById("formMessage").textContent =
        "Thanks " + name + "! Your message is ready to send. 🚀";

    form.reset();

});


/* SCROLL REVEAL */

const reveals =
    document.querySelectorAll(".reveal");

function revealOnScroll() {

    reveals.forEach(function(element) {

        const windowHeight =
            window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.style.opacity = "1";

            element.style.transform =
                "translateY(0)";
        }

    });
}

reveals.forEach(function(element) {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(40px)";

    element.style.transition =
        "1s ease";

});

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();
