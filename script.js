const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener ('click', () => {
    container.classList.remove('active');
});



// registerBtn.addEventListener('click', () => {
//     console.log("Register button clicked"); // Debug
//     container.classList.add('active');
// });

// loginBtn.addEventListener('click', () => {
//     console.log("Login button clicked"); // Debug
//     container.classList.remove('active');
// });
