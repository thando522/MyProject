
    const form = document.getElementById("registrationForm");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const passwordInput = document.getElementById("password");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const passwordError = document.getElementById("passwordError");
    const successMessage = document.getElementById("successMessage");

    // Validation Functions
    function validateName() {
        if (nameInput.value.trim() === "") {
            nameError.textContent = "Full name is required.";
            return false;
        }
        nameError.textContent = "";
        return true;
    }

    function validateEmail() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === "") {
            emailError.textContent = "Email is required.";
            return false;
        } else if (!emailPattern.test(emailInput.value)) {
            emailError.textContent = "Enter a valid email address.";
            return false;
        }
        emailError.textContent = "";
        return true;
    }

    function validatePhone() {
        const phonePattern = /^[0-9]{10}$/;
        if (phoneInput.value.trim() === "") {
            phoneError.textContent = "Phone number is required.";
            return false;
        } else if (!phonePattern.test(phoneInput.value)) {
            phoneError.textContent = "Enter a valid 10-digit phone number.";
            return false;
        }
        phoneError.textContent = "";
        return true;
    }

    function validatePassword() {
        const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (passwordInput.value.trim() === "") {
            passwordError.textContent = "Password is required.";
            return false;
        } else if (!passwordPattern.test(passwordInput.value)) {
            passwordError.textContent = 
            "Password must be at least 8 characters, include 1 uppercase letter and 1 number.";
            return false;
        }
        passwordError.textContent = "";
        return true;
    }

    // Real-time validation (input event)
    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    phoneInput.addEventListener("input", validatePhone);
    passwordInput.addEventListener("input", validatePassword);

    // Focus & Blur UX improvements
    const inputs = document.querySelectorAll("input");
    inputs.forEach(input => {
        input.addEventListener("focus", () => {
            input.style.backgroundColor = "#eef5ff";
        });

        input.addEventListener("blur", () => {
            input.style.backgroundColor = "#ffffff";
        });
    });

    // Submit validation
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isPasswordValid = validatePassword();

        if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid) {
            successMessage.textContent = "Form submitted successfully!";
            form.reset();
        } else {
            successMessage.textContent = "";
        }
    });
