document.addEventListener("DOMContentLoaded", function () {

    // 🔐 VALIDACIÓN DE SESIÓN
    const usuario = localStorage.getItem("usuario");
    const rol = localStorage.getItem("rol");

    if (!usuario || rol !== "admin" || usuario !== "administrador") {
        window.location.href = "login.html";
        return;
    }

    // 👤 USUARIO ACTIVO
    const usuarioActivo = document.getElementById("usuarioActivo");
    const cerrarSesion = document.getElementById("cerrarSesion");

    if (usuarioActivo) {
        usuarioActivo.textContent = "👤 Bienvenido: " + usuario;
    }

    // 🚪 CERRAR SESIÓN
    if (cerrarSesion) {
        cerrarSesion.addEventListener("click", function () {
            localStorage.clear();
            window.location.href = "login.html";
        });
    }

    // 📌 ELEMENTOS
    const btnAgregar = document.getElementById("btnAgregar");
    const tabla = document.getElementById("tablaEstudiantes");
    const mensaje = document.getElementById("mensaje");
    const btnPDF = document.getElementById("btnPDF");

    // 📦 DATOS
    let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

    // 🔄 RENDER
    function render() {

        tabla.innerHTML = "";

        estudiantes.forEach((est, index) => {

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${est.nombre}</td>
                <td>${est.cedula}</td>
                <td>${est.ficha}</td>
                <td>${est.programa}</td>
                <td>
                    <button onclick="validar(${index})">
                        ${est.asistencia ? "✔ Presente" : "❌ Ausente"}
                    </button>
                </td>
                <td>
                    <button onclick="editar(${index})">✏</button>
                    <button onclick="eliminar(${index})">🗑</button>
                </td>
            `;

            tabla.appendChild(fila);
        });

        localStorage.setItem("estudiantes", JSON.stringify(estudiantes));

        const total = document.getElementById("totalEstudiantes");
        if (total) {
            total.textContent = "Total de estudiantes: " + estudiantes.length;
        }
    }

    // ➕ AGREGAR
    if (btnAgregar) {
        btnAgregar.addEventListener("click", function () {

            const nombre = document.getElementById("nombre").value.trim();
            const cedula = document.getElementById("cedula").value.trim();
            const ficha = document.getElementById("ficha").value.trim();
            const programa = document.getElementById("programa").value;

            if (!nombre || !cedula || !ficha || !programa) {
                mensaje.textContent = "❌ Debes llenar todos los campos";
                mensaje.style.color = "red";
                return;
            }

            estudiantes.push({
                nombre,
                cedula,
                ficha,
                programa,
                asistencia: false
            });

            mensaje.textContent = "✔ Estudiante agregado correctamente";
            mensaje.style.color = "green";

            render();
        });
    }

    // ✔ ASISTENCIA
    window.validar = function (i) {
        estudiantes[i].asistencia = !estudiantes[i].asistencia;
        render();
    };

    // 🗑 ELIMINAR
    window.eliminar = function (i) {
        estudiantes.splice(i, 1);
        render();
    };

    // ✏ EDITAR
    window.editar = function (i) {

        const est = estudiantes[i];

        const nombre = prompt("Nombre:", est.nombre);
        const cedula = prompt("Cédula:", est.cedula);
        const ficha = prompt("Ficha:", est.ficha);

        if (nombre && cedula && ficha) {
            estudiantes[i] = {
                nombre,
                cedula,
                ficha,
                programa: est.programa,
                asistencia: est.asistencia
            };

            render();
        }
    };

    // 📄 PDF
    if (btnPDF) {
        btnPDF.addEventListener("click", function () {

            const tabla = document.getElementById("reportePDF");

            const ventana = window.open("", "_blank");

            ventana.document.write(`
                <html>
                <head>
                    <title>Reporte de Asistencia</title>
                    <style>
                        body { font-family: Arial; padding: 20px; }
                        table { width: 100%; border-collapse: collapse; }
                        th, td { border: 1px solid #000; padding: 8px; text-align: center; }
                        button { display: none; }
                    </style>
                </head>
                <body>
                    <h2>Centro de Formación CIGEC</h2>
                    ${tabla.innerHTML}
                </body>
                </html>
            `);

            ventana.document.close();
            ventana.print();
        });
    }

    render();
});