# ProyectoParcial
Actividad: Construcción de una Aplicación Web Modularizada
# Proyecto: Aplicación Web Modularizada - [Nombre del Negocio]

Este proyecto es una aplicación web desarrollada como parte de la actividad académica de Desarrollo Web. La aplicación simula una tienda online para [Nombre del Negocio], implementando conceptos clave de modularización y componentización con HTML, CSS y JavaScript puro.

## Formulario de Inicio de Sesión

La aplicación cuenta con una página de inicio de sesión (`login.html`) que valida las credenciales del usuario.

### Implementación

El formulario captura el nombre de usuario y la contraseña. [cite_start]La validación se realiza en el archivo `js/login.js`, donde las credenciales correctas están predefinidas (quemadas) directamente en el código fuente[cite: 36].

* **Usuario:** `user`
* **Contraseña:** `password123`

[cite_start]Si los datos ingresados coinciden con los predefinidos, el usuario es redirigido a la página principal (`index.html`)[cite: 37]. [cite_start]En caso contrario, se muestra un mensaje de error en la pantalla[cite: 38].

### ⚠️ Aclaración de Seguridad

**Este mecanismo de inicio de sesión se ha implementado únicamente con fines educativos y de demostración. [cite_start]No es un método seguro y no debe ser utilizado en aplicaciones reales.** Almacenar credenciales directamente en el código del frontend (cliente) es una práctica insegura, ya que cualquier persona puede verlas inspeccionando el código fuente de la página.