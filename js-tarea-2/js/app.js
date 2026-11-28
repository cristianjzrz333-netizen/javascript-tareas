const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const opcionOperacion= document.getElementById("operacion");
const btnCalcular = document.getElementById("calcular");
const resultadoOperacion = document.getElementById("resultado")
const imagen = document.getElementById("imagen")


btnCalcular.addEventListener("click", function() {
    let num1 = Number(numero1.value);
    let num2 = Number(numero2.value);

    switch (opcionOperacion.value) {
        case "suma":
        resultadoOperacion.textContent = `El resultado de la ${opcionOperacion.value} es: ${num1 + num2}`;
        break;

        case "resta":
        resultadoOperacion.textContent = `El resultado de la ${opcionOperacion.value} es: ${num1 - num2}`;
        break;
    
        case "multiplicacion":
        resultadoOperacion.textContent = `El resultado de la ${opcionOperacion.value} es: ${num1 * num2}`;
        break;
    
        case "division":
        resultadoOperacion.textContent = `El resultado de la ${opcionOperacion.value} es: ${num1 / num2}`;
        break;
    
        

    }
})

opcionOperacion.addEventListener("change", function() {
    switch (opcionOperacion.value) {
        case "suma":
            imagen.src = "img/suma.png"
            break;
        
        case "resta":
            imagen.src = "img/resta.png"
            break;

        case "multiplicacion":
            imagen.src = "img/multiplicacion.png"
            break;

        case "division":
            imagen.src = "img/division.png"
            break;
    }
})