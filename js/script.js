const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
    } else {
        alert("Form submitted successfully!");
        form.reset();
        form.classList.remove("was-validated");
    }
});