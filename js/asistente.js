
window.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("mensaje");
    const btn = document.getElementById("enviar");
    const box = document.getElementById("chatBox");

    function agregar(texto) {
        box.innerHTML += `<div>${texto}</div>`;
        box.scrollTop = box.scrollHeight;
    }

    function menu() {
        return `
📌 OPCIONES DISPONIBLES:<br><br>
1️⃣ Inicio<br>
2️⃣ Programas<br>
3️⃣ Multimedia<br>
4️⃣ Noticias<br>
5️⃣ Contactanos<br>
6️⃣ login<br>
7️⃣ Registrate<br>

👉 Escribe el número
        `;
    }

    function procesar(texto) {

        texto = texto.toLowerCase().trim();

        if (texto.includes("hola")) {
            agregar("👋 Hola, ¿en qué puedo ayudarte? Escribe 'ayuda'");
            return;
        }

        if (texto.includes("ayuda")) {
            agregar(menu());
            return;
        }

        if (texto === "1" || texto.includes("inicio")) {
            window.location.href = "index.html";
            return;
        }

        if (texto === "2" || texto.includes("programas")) {
            window.location.href = "programas.html";
            return;
        }

        if (texto === "3" || texto.includes("multimedia")) {
            window.location.href = "multimedia.html";
            return;
        }

        if (texto === "4" || texto.includes("noticias")) {
            window.location.href = "noticias.html";
            return;
        }
        
        if(texto === "5" || texto.includes("contactanos")){
            window.location.href = "contactanos.html";
            return;
        }

        if (texto === "6" || texto.includes("login")) {
            window.location.href = "login.html";
            return;
        }

         if (texto === "7" || texto.includes("Registrate")) {
            window.location.href = "registro.html";
            return;
        }




        agregar("❌ Escribe 'hola' o 'ayuda' para ver opciones.");
    }

    function ejecutar() {
        const texto = input.value;

        if (!texto) return;

        agregar(texto);
        procesar(texto);

        input.value = "";
    }

    btn.addEventListener("click", ejecutar);

    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            ejecutar();
        }
    });

});