// Variable que guarda el primer número
let numero1 = "";

// Variable que guarda el segundo número
let numero2 = "";

// Variable que guarda la operación seleccionada
let operacion = "";

// Variable que indica si ya se seleccionó operación
let operacionSeleccionada = false;

// Función para agregar números a la pantalla
function agregarNumero(numero){

    // Si aún no se ha seleccionado operación
    if(!operacionSeleccionada){
        numero1 += numero; // se agrega al primer número
        document.getElementById("pantalla").value = numero1;
    }
    else{
        numero2 += numero; // se agrega al segundo número
        document.getElementById("pantalla").value = numero2;
    }

}

// Función para seleccionar operación
function seleccionarOperacion(op){

    // Solo se puede seleccionar si hay número1
    if(numero1 !== ""){
        operacion = op; // guardamos la operación
        operacionSeleccionada = true; // activamos bandera
    }

}

// Función para calcular resultado
function calcularResultado(){

    // Convertimos a número
    let n1 = parseFloat(numero1);
    let n2 = parseFloat(numero2);

    let resultado;

    // Evaluamos qué operación usar
    if(operacion === "+"){
        resultado = n1 + n2;
    }
    else if(operacion === "-"){
        resultado = n1 - n2;
    }
    else if(operacion === "*"){
        resultado = n1 * n2;
    }
    else if(operacion === "/"){
        resultado = n1 / n2;
    }

    // Mostramos el resultado
    document.getElementById("pantalla").value = resultado;

    // Reiniciamos variables
    numero1 = resultado.toString();
    numero2 = "";
    operacion = "";
    operacionSeleccionada = false;

}

// Función para limpiar todo
function limpiarPantalla(){
    numero1 = "";
    numero2 = "";
    operacion = "";
    operacionSeleccionada = false;
    document.getElementById("pantalla").value = "";
}