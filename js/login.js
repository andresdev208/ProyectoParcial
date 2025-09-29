document.addEventListener('DOMContentLoaded', function() {
    const validUsername = 'user';
    const validPassword = 'password123';

    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('error-message');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const username = usernameInput.value;
        const password = passwordInput.value;

        if (username === validUsername && password === validPassword) {
            alert('¡Inicio de sesión exitoso!');
            window.location.href = 'index.html';
        } else {
            errorMessage.textContent = 'Usuario o contraseña incorrectos. Inténtalo de nuevo.';
        }
    });
});