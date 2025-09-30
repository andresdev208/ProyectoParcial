# ProyectoParcial
Actividad: Construcción de una Aplicación Web Modularizada
# Proyecto: Aplicación Web Modularizada - [Tech Zone]

Este proyecto es una aplicación web desarrollada como parte de la actividad académica de Desarrollo Web. La aplicación simula una tienda online para tienda de tecnologia, implementando conceptos clave de modularización y componentización con HTML, CSS y JavaScript puro.

## Formulario de Inicio de Sesión

La aplicación cuenta con una página de inicio de sesión (`login.html`) que valida las credenciales del usuario.

### Implementación

El formulario captura el nombre de usuario y la contraseña. La validación se realiza en el archivo `js/login.js`, donde las credenciales correctas están predefinidas (quemadas) directamente en el código fuente

* **Usuario:** `user`
* **Contraseña:** `password123`

Si los datos ingresados coinciden con los predefinidos, el usuario es redirigido a la página principal (`index.html`)En caso contrario, se muestra un mensaje de error en la pantalla

### ⚠️ Aclaración de Seguridad

**Este mecanismo de inicio de sesión se ha implementado únicamente con fines educativos y de demostración. No es un método seguro y no debe ser utilizado en aplicaciones reales.** Almacenar credenciales directamente en el código del frontend (cliente) es una práctica insegura, ya que cualquier persona puede verlas inspeccionando el código fuente de la página.
