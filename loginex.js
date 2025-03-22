const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});







function validation_signup() {
    var name = document.getElementById("signup-name").value;
    var email = document.getElementById("signup-email").value;
    var password = document.getElementById("signup-password").value;

    var nameErrorElement = document.getElementById("signup-name-error");
    var emailErrorElement = document.getElementById("signup-email-error");
    var passwordErrorElement = document.getElementById("signup-password-error");

    var isValid = true;

    nameErrorElement.innerHTML = "";
    emailErrorElement.innerHTML = "";
    passwordErrorElement.innerHTML = "";

    if (name === "") {
        nameErrorElement.innerHTML = "Veuillez entrer votre nom.";
        isValid = false;
    }

    var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (email === "") {
        emailErrorElement.innerHTML = "Veuillez entrer votre adresse e-mail.";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailErrorElement.innerHTML = "L'adresse e-mail n'est pas valide.";
        isValid = false;
    }

    if (password === "") {
        passwordErrorElement.innerHTML = "Veuillez entrer votre mot de passe.";
        isValid = false;
    } else if (password.length < 6) {
        passwordErrorElement.innerHTML = "Doit contenir au moins 6 caractères.";
        isValid = false;
    }

    return isValid;
}

function validation_login() {
    var email = document.getElementById("signin-email").value;
    var password = document.getElementById("signin-password").value;

    var emailErrorElement = document.getElementById("signin-email-error");
    var passwordErrorElement = document.getElementById("signin-password-error");

    var isValid = true;

    emailErrorElement.innerHTML = "";
    passwordErrorElement.innerHTML = "";

    if (email === "") {
        emailErrorElement.innerHTML = "Veuillez entrer votre adresse e-mail.";
        isValid = false;
    }

    if (password === "") {
        passwordErrorElement.innerHTML = "Veuillez entrer votre mot de passe.";
        isValid = false;
    }

    return isValid;
}


