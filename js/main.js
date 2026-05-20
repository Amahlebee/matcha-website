// Strict Frontend Client-Side Form Validation Core
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("matchaForm");
    
    if (form) {
        form.addEventListener("submit", (e) => {
            let isValid = true;
            
            // Elements
            const name = document.getElementById("fullName");
            const email = document.getElementById("email");
            const size = document.getElementById("orderSize");
            const comment = document.getElementById("comments");
            
            // Clean Error Messages
            document.querySelectorAll(".error").forEach(el => el.textContent = "");
            
            // Validation Logic
            if (name.value.trim() === "") {
                document.getElementById("nameError").textContent = "Please enter your name.";
                isValid = false;
            }
            
            const emailTemplate = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailTemplate.test(email.value.trim())) {
                document.getElementById("emailError").textContent = "A valid email structure is required.";
                isValid = false;
            }
            
            if (size.value === "") {
                document.getElementById("sizeError").textContent = "Please select a standard baseline size.";
                isValid = false;
            }
            
            if (comment.value.trim() === "") {
                document.getElementById("commentError").textContent = "Please supply a message statement.";
                isValid = false;
            }
            
            // Intercept Form Submission if Invalid
            if (!isValid) {
                e.preventDefault();
            } else {
                alert("Thank you. Your experience details have been safely recorded.");
            }
        });
    }
});