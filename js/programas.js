document.addEventListener("DOMContentLoaded", function () {

    const btn = document.getElementById("btnPrograma");

    btn.addEventListener("click", function () {

        const seleccionado = document.querySelector('input[name="programa"]:checked');

        if (!seleccionado) {
            alert("Selecciona un programa");
            return;
        }

        localStorage.setItem("programa", seleccionado.value);

        window.location.href = "inscripcion.html";
    });

});