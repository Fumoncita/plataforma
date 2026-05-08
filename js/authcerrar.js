document.addEventListener("DOMContentLoaded", function () {

    const usuario = localStorage.getItem("usuario");

    const btnCerrar = document.getElementById("cerrarSesion");
    const usuarioActivo = document.getElementById("usuarioActivo");

    // 👤 Mostrar usuario
    if (usuario) {
        if (usuarioActivo) usuarioActivo.textContent = "👤 " + usuario;
        if (btnCerrar) btnCerrar.style.display = "inline-block";
    } else {
        if (usuarioActivo) usuarioActivo.style.display = "none";
        if (btnCerrar) btnCerrar.style.display = "none";
    }

    // 🚪 Cerrar sesión (global)
    if (btnCerrar) {
        btnCerrar.addEventListener("click", function () {
            localStorage.removeItem("usuario");
            localStorage.removeItem("rol");

            window.location.href = "login.html";
        });
    }

});