const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const form = document.getElementById("registerForm");

let passwordIsStrong = false;

passwordInput.addEventListener("input", checkStrength);

function togglePassword(id) {
    const field = document.getElementById(id);
    field.type = field.type === "password" ? "text" : "password";
}

function checkStrength() {
    const password = passwordInput.value;
    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) {
        strengthBar.style.width = "30%";
        strengthBar.style.background = "#ff4b4b";
        strengthText.textContent = "Weak password";
        passwordIsStrong = false;
    } 
    else if (strength <= 4) {
        strengthBar.style.width = "65%";
        strengthBar.style.background = "#ffd24b";
        strengthText.textContent = "Medium strength";
        passwordIsStrong = false;
    } 
    else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "#4bff88";
        strengthText.textContent = "Strong password";
        passwordIsStrong = true;
    }
}

form.addEventListener("submit", function (e) {
    if (!passwordIsStrong) {
        alert("Password must be strong before registering.");
        e.preventDefault();
        return;
    }

    if (passwordInput.value !== confirmPasswordInput.value) {
        alert("Passwords do not match.");
        e.preventDefault();
        return;
    }

    alert("Registration Successful!");
});
