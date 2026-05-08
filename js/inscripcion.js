document.addEventListener("DOMContentLoaded", function () {

    // VALIDAR SESIÓN
    const usuario = localStorage.getItem("usuario");

    if (!usuario) {
        alert("🔒 Debes iniciar sesión primero");
        window.location.href = "login.html";
        return;
    }

    // VALIDAR PROGRAMA (solo al entrar)
    const programa = localStorage.getItem("programa");

    if (!programa) {
        alert("Debes seleccionar un programa primero");
        window.location.href = "programas.html";
        return;
    }

    //  MOSTRAR PROGRAMA
    const mostrar = document.getElementById("programaSeleccionado");

    if (mostrar) {
        mostrar.textContent = "Programa seleccionado: " + programa;
    }

    // BOTÓN INSCRIBIR
    const btn = document.getElementById("inscribir");

    btn.addEventListener("click", function () {

        const modalidad = document.getElementById("modalidad").value;
        const jornada = document.getElementById("jornada").value;
        const departamento = document.getElementById("departamento").value;
        const ciudad = document.getElementById("ciudad").value;

        // VALIDAR CAMPOS
        if (!modalidad || !jornada || !departamento || !ciudad) {
            alert("Completa todos los campos");
            return;
        }

        // GUARDAR INSCRIPCIÓN
        const inscripcion = {
            usuario,
            programa,
            modalidad,
            jornada,
            departamento,
            ciudad
        };

        localStorage.setItem("inscripcion", JSON.stringify(inscripcion));

        // MENSAJE CORRECTO
        const mensaje = document.getElementById("mensajeExito");

        mensaje.style.display = "block";
        mensaje.textContent = "✔ Inscripción exitosa al programa: " + programa;

        // limpiar formulario
        document.getElementById("modalidad").value = "";
        document.getElementById("jornada").value = "";
        document.getElementById("departamento").value = "";
        document.getElementById("ciudad").value = "";

        // limpiar programa si quieres evitar reuso
        localStorage.removeItem("programa");

        // 🔴 AQUÍ ESTÁ LA CORRECCIÓN
        setTimeout(() => {
            window.location.href = "/index.html";
        }, 3000);
    });

});