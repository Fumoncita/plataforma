document.addEventListener("DOMContentLoaded", function () {

    const btnCerrar = document.getElementById("cerrarSesion");

    if (!btnCerrar) return;

    btnCerrar.addEventListener("click", function () {

        // 🧹 limpiar sesión
        sessionStorage.removeItem("usuario");
        sessionStorage.removeItem("rol");

        // opcional: limpiar datos del flujo
        localStorage.removeItem("programa");

        // 🔔 mensaje opcional
        alert("Sesión cerrada correctamente");

        // 🚀 redirigir al inicio
        window.location.href = "index.html";
    });

});