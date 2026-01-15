function saludar() {
    let nombre = document.getElementById("nombre").value;
    let mensaje = document.getElementById("mensaje");
    let contenedor = document.getElementById("bienvenida");

    if (nombre !== "") {
        mensaje.innerHTML = "¡Bienvenido/a " + nombre + "!";
        
        // Oculta todo después de 3 segundos
        setTimeout(function () {
            contenedor.style.display = "none";
        }, 3000);
    } else {
        mensaje.innerHTML = "Por favor, escriba su nombre.";
    }
}
// script.js
// JavaScript básico para el sitio web de Técnicas Ofimáticas

// Mensaje al cargar la página
document.addEventListener("DOMContentLoaded", function () {
    console.log("Sitio web de Técnicas Ofimáticas cargado correctamente");
});

// Validación simple del formulario de contacto
function validarFormulario() {
    const nombre = document.querySelector("input[type='text']").value;
    const correo = document.querySelector("input[type='email']").value;
    const mensaje = document.querySelector("textarea").value;

    if (nombre === "" || correo === "" || mensaje === "") {
        alert("Por favor, complete todos los campos del formulario.");
        return false;
    }

    alert("Mensaje enviado correctamente. Gracias por contactarnos.");
    return true;
}

// Efecto simple al hacer clic en los enlaces del menú
const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(function(enlace) {
    enlace.addEventListener("click", function() {
        console.log("Navegando a: " + enlace.textContent);
    });
});