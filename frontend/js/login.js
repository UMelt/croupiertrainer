import { post } from './api.js';

const username = document.getElementById("username");
const password = document.getElementById("password");
const invalid = document.getElementById("invalid");
const submitButton = document.getElementById("submitButton");


async function login() {
    submitButton.disabled = true;

    const result = await post('/login', { employee_id: username.value, password: password.value });

    if (result.token) {
        sessionStorage.setItem('token', result.token);
        sessionStorage.setItem('employee_id', username.value)
        window.location.href = 'home.html';
    } else {
        invalid.textContent = "Invalid Credentials.";
        username.value = "";
        password.value = "";
        submitButton.disabled = false;
    }
}

submitButton.addEventListener("click", login);

