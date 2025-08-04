let numeroSecreto = 0;
let intentos = 0;
let listaDeNumeros = [];
let numeroMaximo = 5;

function asignarElemento(elemento, texto) {
let elementoHTML = document.querySelector(elemento) ;
elementoHTML.innerHTML= texto;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;


    console.log(`lista de numeros: ${listaDeNumeros}`);

    if(listaDeNumeros.length == numeroMaximo){
        asignarElemento('p', 'Haz TERMINADO EL JUEGO, vuelve a recargar');
        document.getElementById('Intentar').setAttribute('disabled', true)
    } else {
        if (listaDeNumeros.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaDeNumeros.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroUsuario === numeroSecreto){
        asignarElemento('p', `Correcto!! haz acertado al numero secreto. lo hiciste en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroUsuario > numeroSecreto){
            asignarElemento('p', 'El numero secreto es MENOR');
        } else{
            asignarElemento('p', 'El numero secreto es MAYOR');
        }
        intentos++;
        limpiarInput();
    }
    return;
}

function limpiarInput() {
    document.querySelector('#valorUsuario').value = '';
    return;
}

function condicionesIniciales() {
    asignarElemento('h1','Juego del número secreto');
    asignarElemento('p',`Dime un número del 1 al ${numeroMaximo}`);
    intentos = 1;
    numeroSecreto =  generarNumeroSecreto();
}

function reiniciarJuego () {
    //borrar cualquier resultado
    limpiarInput();
    //poner los mensaje ininicales
    //volver a generar el numeroSecreto
    //reiniciar intetos
    condicionesIniciales();
    //desactivar el boton de reinicio de juego
    document.getElementById('reiniciar').setAttribute('disabled', true)
}

condicionesIniciales();