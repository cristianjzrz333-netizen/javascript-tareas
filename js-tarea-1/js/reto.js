
// JUEGO DE ADIVINAR EL NÚMERO

const entrada = document.getElementById("numero");
const resultado = document.getElementById("resultado");
const comprobar = document.getElementById("comprobar");

comprobar.addEventListener("click", function() {

    let numero = Number(entrada.value);
    let correcto = 19;

    if (entrada.value === "" || numero < 1 || numero > 100) {
        resultado.textContent = "Ingresa un número del 1 al 100";
    } else if (numero > correcto) {
        resultado.textContent = "¡Muy arriba!";
    } else if (numero < correcto) {
        resultado.textContent = "¡Muy abajo!";
    } else {
        resultado.textContent = "¡Correcto! Adivinaste el número.";
    }

});


// CAMBIAR IMAGEN SEGÚN EL HOBBY

const hobby = document.getElementById("tipoHobby");
const imagen = document.getElementById("imagen");

hobby.addEventListener("change", function() {

    if (hobby.value === "programacion") {
        imagen.src = "imgs/programacion.jpg";
    } else if (hobby.value === "futbol") {
        imagen.src = "imgs/futbol.jpg";
    } else if (hobby.value === "baloncesto") {
        imagen.src = "imgs/baloncesto.jpg";
    } else {
        imagen.src = "imgs/paisaje.jpg";
    }

});


// BOTÓN DEL MENSAJE

const boton = document.getElementById("boton");

boton.addEventListener("click", function() {

    alert("Nunca dejes de aprender y luchar por lo que quieres. ¡Todo esfuerzo tiene su recompensa!");

});
