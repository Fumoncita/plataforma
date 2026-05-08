document.addEventListener("DOMContentLoaded", function () {

    const loginBtn = document.getElementById("aceptar");
    const registroBtn = document.getElementById("registrate");
    const mensaje = document.getElementById("mensajeLogin");

    if (!loginBtn || !registroBtn || !mensaje) return;

    loginBtn.addEventListener("click", function () {

        const usuario = document.getElementById("usuario").value.trim();
        const clave = document.getElementById("clave").value.trim();

        if (!usuario || !clave) {
            mostrar("❌ Por favor complete todos los campos", "#f8d7da", "#721c24");
            return;
        }

        // 🔐 ADMINISTRADOR -> interactivo
        if (usuario === "administrador" && clave === "123") {

            localStorage.setItem("usuario", usuario);
            localStorage.setItem("rol", "admin");

            mostrar("🔐 Bienvenido Instructor...", "#cce5ff", "#004085");

            setTimeout(() => {
                window.location.href = "interactivo.html";
            }, 1200);

            return;
        }

        // 🔐 ADMIN -> index (CORREGIDO)
        if (usuario === "admin" && clave === "123") {

            localStorage.setItem("usuario", usuario);
            localStorage.setItem("rol", "admin");

            mostrar("🔐 Bienvenido Aprendiz", "#cce5ff", "#004085");

            setTimeout(() => {
                window.location.href = "../index.html";
            }, 1200);

            return;
        }

        // 👤 USUARIO REGISTRADO
        const usuarioGuardado = localStorage.getItem("usuario");
        const claveGuardada = localStorage.getItem("clave");

        if (usuario === usuarioGuardado && clave === claveGuardada) {

            localStorage.setItem("rol", "usuario");

            mostrar("✔ Bienvenido " + usuario, "#d4edda", "#155724");

            setTimeout(() => {
                window.location.href = "programas.html";
            }, 1200);

            return;
        }

        // ❌ ERROR
        mostrar("❌ Usuario o contraseña incorrectos", "#f8d7da", "#721c24");
    });

    // 🔁 REGISTRO
    registroBtn.addEventListener("click", function () {
        window.location.href = "registro.html";
    });

    // 🎨 MENSAJES
    function mostrar(texto, bg, color) {
        mensaje.style.display = "block";
        mensaje.style.background = bg;
        mensaje.style.color = color;
        mensaje.textContent = texto;
    }

});