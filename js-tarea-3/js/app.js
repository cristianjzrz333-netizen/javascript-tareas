
const formulario = document.getElementById("formulario");
const registro = document.getElementById("registro");

const entradaNombre = document.getElementById("nombre");
const vista = document.getElementById("vista");
const cantidad = document.getElementById("cantidad");

const entradaEdad = document.getElementById("edad");
const validar = document.getElementById("validar");

const tipoModalidad = document.getElementById("modalidad");
const mensaje = document.getElementById("mensaje");

const tipoExperiencia = document.getElementById("experiencia");
const recomendar = document.getElementById("recomendar");

const entradaEmail = document.getElementById("correo");
const ayuda = document.getElementById("ayuda");


entradaNombre.addEventListener("input", function () {
    vista.textContent = entradaNombre.value;
})

entradaNombre.addEventListener("input", function () {
    let total = entradaNombre.value.length;
    cantidad.textContent = "Cantidad de caracteres: " + total;
})

entradaEdad.addEventListener("input", function () {
    let edad = Number(entradaEdad.value);

    if (edad >= 18) {
        validar.textContent = "Edad permitida";
    } else {
        validar.textContent = "Debe ser mayor de edad";
    }
});

tipoModalidad.addEventListener("change", function () {
    let opcion = tipoModalidad.value;

    if (opcion === "presencial") {
        mensaje.textContent = "Debe asistir al CTMA a las 10 a.m"
    }else if (opcion === "virtual") {
        mensaje.textContent = "Al no asistir a la actividad, deberá reunirse a un taller virtual. Hora: 10 a.m";
    }else {
        mensaje.textContent = "Eliga una opción válida";
    }
});


tipoExperiencia.addEventListener("change", function () {
    let opcion = tipoExperiencia.value;

    if (opcion === "principiante") {
        recomendar.textContent = "Te invitamos a participar en las 5 actividades básicas dle evento";
    }else if (opcion === "intermedio") {
        recomendar.textContent = "Te invitamos a participar en las 7 actividades intermedias del evento";
    }else if (opcion === "avanzado") {
        recomendar.textContent = "Te invitamos a participar en nuestros 3 retos desafiantes del evento";
    }
})


entradaEmail.addEventListener("focus", function () {
    ayuda.textContent = "Formato esperado: micorreo123@gmail.com"
})

entradaEmail.addEventListener("blur", function() {
    
    let codigo = entradaEmail.value;

    if (codigo === "") {
        ayuda.textContent = "El correo es obligatorio";
    }

});

formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    
    let valorEdad = Number(entradaEdad.value);

    let nombreValido = entradaNombre.value !== "";
    let edadValida = valorEdad >= 18 && valorEdad <= 100;

    let modalidadValida = tipoModalidad.value !== "";
    let experienciaValida = tipoExperiencia.value !== "";
    let correoValido = correo.value !== "";
});
