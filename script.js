const button = document.getElementById("projectBtn");

button.addEventListener("click", function () {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
});

function showProject(projectName) {
    alert(projectName + " project details will be available soon!");
}

const contactForm = document.getElementById("contactForm");

async function submitContactForm(event) {

    event.preventDefault();

    const form = document.getElementById("contactForm");

    const formData = new FormData(form);

    try {

        const response = await fetch("/contact", {
            method: "POST",
            body: new URLSearchParams(formData)
        });

        const result = await response.json();

        if (result.success) {
            alert("Message Received Successfully!");
            form.reset();
        } else {
            alert("Something went wrong!");
        }

    } catch (error) {

        console.error(error);
        alert("Unable to send message.");

    }

    return false;
}