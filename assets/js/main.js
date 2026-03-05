const inputs = document.querySelectorAll(".register_section form .form-control");
const errorMessage = Array.from(document.querySelectorAll(".register_section .error_message"));
const submitBtn = document.querySelector(".register_section .btn");

const validateUsername = () => {
    const username = inputs[0].value.trim();
    const usernameRegex = /^[\p{L} ]{2,30}$/u;

    if (username === "") {
        inputs[0].classList.remove("is-valid", "is-invalid");
        errorMessage[0].textContent = "";
        return false;
    }

    const valid = usernameRegex.test(username);

    if (valid) {
        inputs[0].classList.add("is-valid");
        inputs[0].classList.remove("is-invalid");
        errorMessage[0].textContent = "";
    } else {
        inputs[0].classList.add("is-invalid");
        inputs[0].classList.remove("is-valid");
        errorMessage[0].innerHTML =
            '<i class="fa-solid fa-triangle-exclamation" style="color: #b8a04c;"></i> Name must contain only letters and spaces, and be 2–30 characters long.';
    }

    return valid;
};

const validateUserPassword = () => {
    const password = inputs[2].value.trim();
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (password === "") {
        inputs[2].classList.remove("is-valid", "is-invalid");
        errorMessage[1].textContent = "";
        return false;
    }

    const valid = passwordRegex.test(password);

    if (valid) {
        inputs[2].classList.add("is-valid");
        inputs[2].classList.remove("is-invalid");
        errorMessage[1].textContent = "";
    } else {
        inputs[2].classList.add("is-invalid");
        inputs[2].classList.remove("is-valid");
        errorMessage[1].innerHTML =
            '<i class="fa-solid fa-triangle-exclamation" style="color: #b8a04c;"></i> Password must be at least 8<br/>characters and include an uppercase<br/>letter, lowercase letter, number, and symbol.';
    }

    return valid;
};

const toggleSubmitButton = () => {
    const nameValid = validateUsername();
    const passValid = validateUserPassword();
    if (nameValid && passValid) {
        submitBtn.classList.remove("disabled");
    } else {
        submitBtn.classList.add("disabled");
    }
};

inputs[0].addEventListener("input", toggleSubmitButton);
inputs[2].addEventListener("input", toggleSubmitButton);

toggleSubmitButton();
