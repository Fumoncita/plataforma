document.addEventListener("DOMContentLoaded", function () {

    const usuario = localStorage.getItem("usuario");

    // ACCEDER
    const acceder = document.getElementById("acceder");

    if (acceder) {
        acceder.addEventListener("click", function () {
            window.location.href = usuario ? "html/programas.html" : "html/login.html";
        });
    }

    // REGISTRAR
    const registrar = document.getElementById("registrate");

    if (registrar) {
        registrar.addEventListener("click", function () {
            window.location.href = "html/registro.html";
        });
    }

    // LOGIN
    const loginBtn = document.getElementById("aceptar");

    if (loginBtn) {
        loginBtn.addEventListener("click", function () {

            const userInput = document.getElementById("usuario");
            const passInput = document.getElementById("clave");

            if (!userInput || !passInput) return;

            const user = userInput.value;
            const pass = passInput.value;

            if (!user || !pass) return;

            if (user === "admin" && pass === "123") {
                localStorage.setItem("usuario", user);
                window.location.href = "html/programas.html";
            }
        });
    }

    // USUARIO ACTIVO
    const usuarioActivo = document.getElementById("usuarioActivo");
    const btnCerrar = document.getElementById("cerrarSesion");

    if (usuario) {
        if (usuarioActivo) usuarioActivo.textContent = "👤 " + usuario;
        if (acceder) acceder.style.display = "none";
        if (registrar) registrar.style.display = "none";
        if (btnCerrar) btnCerrar.style.display = "inline-block";
    } else {
        if (usuarioActivo) usuarioActivo.style.display = "none";
        if (btnCerrar) btnCerrar.style.display = "none";
    }

    // BIENVENIDA
    const bienvenida = document.getElementById("bienvenida");

    if (bienvenida && usuario) {
        bienvenida.textContent = "Bienvenido: " + usuario;
    }

    // PROGRAMA
    const btnPrograma = document.getElementById("btnPrograma");

    if (btnPrograma) {
        btnPrograma.addEventListener("click", function () {

            const seleccionado = document.querySelector('input[name="programa"]:checked');

            if (!seleccionado) return;

            localStorage.setItem("programa", seleccionado.value);
            window.location.href = "html/inscripcion.html";
        });
    }

    // INSCRIPCIÓN
    const inscripcionBtn = document.getElementById("inscribir");

    if (inscripcionBtn && document.getElementById("modalidad")) {

        inscripcionBtn.addEventListener("click", function () {

            const programa = localStorage.getItem("programa");

            const modalidad = document.getElementById("modalidad").value;
            const jornada = document.getElementById("jornada").value;
            const departamento = document.getElementById("departamento").value;
            const ciudad = document.getElementById("ciudad").value;

            if (!modalidad || !jornada || !departamento || !ciudad) return;

            const data = {
                programa,
                modalidad,
                jornada,
                departamento,
                ciudad
            };

            localStorage.setItem("inscripcion", JSON.stringify(data));

            window.location.href = "html/programas.html";
        });
    }

    // CERRAR SESIÓN
    if (btnCerrar) {
        btnCerrar.addEventListener("click", function () {
            localStorage.removeItem("usuario");
            window.location.href = "html/login.html";
        });
    }

});