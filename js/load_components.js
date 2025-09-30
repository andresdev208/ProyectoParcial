document.addEventListener("DOMContentLoaded", () => {
    const login = localStorage.getItem("login")

    if (login == "OK") {
        const loadComponent = (url, elementId) => {
            fetch(url)
                .then(response => response.text())
                .then(html => document.getElementById(elementId).innerHTML = html)
                .catch(error => console.error(`Error al cargar ${elementId}:`, error));
        };
    
        loadComponent('/components/header.html', 'header-container');
        loadComponent('/components/footer.html', 'footer-container');
        loadComponent('/components/sidebar.html', 'sidebar-container');
    } else {
        window.location.href = "/login.html";
    }

    setTimeout(() => {
        const btnLogout = document.getElementById("btn-logout");
            btnLogout.addEventListener("click", () => {
                localStorage.clear("login")
        });
    }, 5000);
});
