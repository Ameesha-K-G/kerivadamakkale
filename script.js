document.addEventListener("DOMContentLoaded", () => {
    
    
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isValid = true;

            const name = document.getElementById("signupName");
            const email = document.getElementById("signupEmail");
            const pass = document.getElementById("signupPassword");
            const terms = document.getElementById("termsCheckbox");

            const nameError = document.getElementById("nameError");
            const emailError = document.getElementById("signupEmailError");
            const passError = document.getElementById("signupPasswordError");
            const termsError = document.getElementById("termsError");

            // Reset Error States
            resetValidation([name, email, pass], [nameError, emailError, passError]);
            termsError.style.display = "none";

            // Name Validation
            if (name.value.trim().length < 2) {
                showError(name, nameError, "Name must be at least 2 characters long");
                isValid = false;
            }

            // Email Validation
            if (!validateEmail(email.value)) {
                showError(email, emailError, "Please enter a valid email address");
                isValid = false;
            }

            // Password Validation
            if (pass.value.length < 6) {
                showError(pass, passError, "Password must be at least 6 characters");
                isValid = false;
            }

            // Terms Validation
            if (!terms.checked) {
                termsError.textContent = "You must agree to the Terms & Conditions";
                termsError.style.display = "block";
                isValid = false;
            }

            // If form is valid, save to localStorage
            if (isValid) {
                // Get existing users or initialize an empty array if none exist
                const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

                // Check if the email is already registered
                const emailExists = existingUsers.some(user => user.email.toLowerCase() === email.value.toLowerCase());

                if (emailExists) {
                    showError(email, emailError, "This email is already registered!");
                    return;
                }

                // Create new user object
                const newUser = {
                    name: name.value.trim(),
                    email: email.value.trim().toLowerCase(),
                    password: pass.value // Note: Production apps always hash passwords on a server!
                };

                // Add to array and save back to localStorage
                existingUsers.push(newUser);
                localStorage.setItem("users", JSON.stringify(existingUsers));

                alert("Registration successful! Redirecting to ...");
                window.location.href = "index.html";
            }
        });
    }

    
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isValid = true;

            const email = document.getElementById("loginEmail");
            const pass = document.getElementById("loginPassword");
            const emailError = document.getElementById("emailError");
            const passError = document.getElementById("passwordError");

            // Reset Error States
            resetValidation([email, pass], [emailError, passError]);

            // Basic Field Presence Checks
            if (!validateEmail(email.value)) {
                showError(email, emailError, "Please enter a valid email address");
                isValid = false;
            }
            if (pass.value.trim() === "") {
                showError(pass, passError, "Password cannot be empty");
                isValid = false;
            }

            if (isValid) {
                // Fetch saved users from localStorage
                const users = JSON.parse(localStorage.getItem("users")) || [];

                // Find matching user credentials
                const matchedUser = users.find(user => 
                    user.email === email.value.trim().toLowerCase() && 
                    user.password === pass.value
                );

                if (matchedUser) {
                    // Success! Redirect to welcome dashboard
                    window.location.href = "dashboard.html";
                } else {
                    // Authentication Failure
                    showError(email, emailError, "Invalid email or password");
                    showError(pass, passError, "Invalid email or password");
                }
            }
        });
    }

    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function showError(inputElement, errorElement, message) {
        inputElement.classList.add("invalid");
        errorElement.textContent = message;
        errorElement.style.display = "block";
    }

    function resetValidation(inputs, errors) {
        inputs.forEach(input => input.classList.remove("invalid"));
        errors.forEach(error => error.style.display = "none");
    }
});