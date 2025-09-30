window.addEventListener("load", () => {
    const validUsername = 'user';
    const validPassword = 'password123';

    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener("submit", () => {
        event.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('error-message');

        if (username === validUsername && password === validPassword) {
            alert('¡Inicio de sesión exitoso!');
            localStorage.setItem("login", "OK")
            window.location.href = 'index.html';
        } else {
            errorMessage.textContent = 'Usuario o contraseña incorrectos. Inténtalo de nuevo.';
        }
    });
});
