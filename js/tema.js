function temaClaro() {
    document.body.classList.remove("oscuro");
    document.body.classList.add("claro");
    localStorage.setItem("tema", "claro");
}

function temaOscuro() {
    document.body.classList.remove("claro");
    document.body.classList.add("oscuro");
    localStorage.setItem("tema", "oscuro");
}

window.onload = function () {
    const tema = localStorage.getItem("tema");

    if (tema === "oscuro") {
        document.body.classList.add("oscuro");
    } else {
        document.body.classList.add("claro");
    }
};