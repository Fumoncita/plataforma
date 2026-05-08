document.getElementById("registrar").addEventListener("click", function () {

    const nombre = document.getElementById("nombre").value.trim();
    const cedula = document.getElementById("cedula").value.trim();
    const nacimiento = document.getElementById("nacimiento").value;
    const expedicion = document.getElementById("expedicion").value;
    const correo = document.getElementById("correo").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const edad = parseInt(document.getElementById("edad").value);
    const genero = document.getElementById("genero").value;

    const mensaje = document.getElementById("mensajeRegistro");

    // 🔍 VALIDACIONES BÁSICAS
    if (!nombre || !cedula || !nacimiento || !expedicion || !correo || !telefono || !edad || !genero) {
        mostrar("❌ Completa todos los campos", "error");
        return;
    }

    // 🧠 VALIDACIONES AVANZADAS

    // nombre solo letras
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/.test(nombre)) {
        mostrar("❌ El nombre solo debe contener letras", "error");
        return;
    }

    // cédula numérica
    if (!/^[0-9]{6,15}$/.test(cedula)) {
        mostrar("❌ Cédula inválida (solo números, mínimo 6)", "error");
        return;
    }

    // edad realista
    if (edad < 12 || edad > 100) {
        mostrar("❌ Edad no válida", "error");
        return;
    }

    // correo válido
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        mostrar("❌ Correo inválido", "error");
        return;
    }

    // teléfono colombiano
    if (!/^3[0-9]{9}$/.test(telefono)) {
        mostrar("❌ Teléfono inválido (debe iniciar en 3 y tener 10 dígitos)", "error");
        return;
    }

    // fechas lógicas
    if (new Date(nacimiento) >= new Date(expedicion)) {
        mostrar("❌ Fecha de nacimiento debe ser menor a expedición", "error");
        return;
    }

    // 🔑 contraseña (usas cédula)
    const clave = cedula;

    // 📦 usuario
    const usuario = {
        nombre,
        cedula,
        nacimiento,
        expedicion,
        correo,
        telefono,
        edad,
        genero,
        clave
    };

    // 💾 guardar
    localStorage.setItem("usuario", nombre);
    localStorage.setItem("clave", clave);
    localStorage.setItem("usuarioData", JSON.stringify(usuario));
    localStorage.setItem("rol", "usuario");

    // 📩 mensaje de envío
    mostrar("📨 Enviando credenciales a: " + correo, "info");

    setTimeout(() => {

        mostrar("✔ Registro exitoso. Revisa tu correo: " + correo, "success");

        setTimeout(() => {
            window.location.href = "login.html";
        }, 2500);

    }, 1500);


    // 🔧 función de mensajes
    function mostrar(texto, tipo) {

        mensaje.style.display = "block";
        mensaje.textContent = texto;

        if (tipo === "error") {
            mensaje.style.background = "#f8d7da";
            mensaje.style.color = "#721c24";
        }

        if (tipo === "success") {
            mensaje.style.background = "#d4edda";
            mensaje.style.color = "#155724";
        }

        if (tipo === "info") {
            mensaje.style.background = "#cce5ff";
            mensaje.style.color = "#004085";
        }
    }
});