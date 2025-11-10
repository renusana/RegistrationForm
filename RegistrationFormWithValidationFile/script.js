// Validate form fields with try...catch error handling
document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page reload
    clearErrors();
    document.getElementById("successMessage").textContent = "";

    try {
        // Get input values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // Validate inputs
        if (!name) throw new Error("Name is required");
        if (!email) throw new Error("Email is required");
        if (!isValidEmail(email)) throw new Error("Invalid email format");
        if (!password) throw new Error("Password is required");

        // Success
        document.getElementById("successMessage").textContent = "Registration Successful 🎉";
        document.getElementById("registrationForm").reset();
    } catch (error) {
        handleValidationError(error.message);
    }
});

// Check if email is valid using regex
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Handle validation errors
function handleValidationError(message) {
    if (message.includes("Name")) document.getElementById("nameError").textContent = message;
    if (message.includes("Email")) document.getElementById("emailError").textContent = message;
    if (message.includes("Password")) document.getElementById("passwordError").textContent = message;
}

// Clear all error messages
function clearErrors() {
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
}
