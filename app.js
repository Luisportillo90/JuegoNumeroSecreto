
//declarar variables
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

//establacer al funcion junto a sus parametros
function asignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
//verificar el numero del usuario con el secreto al hacer clic
function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
     
     if (numeroDeUsuario === numeroSecreto) { //si acierta
        asignarTextoElemento ("p", `Acertaste el numero secreto en ${intentos} ${(intentos == 1) ? "vez" : "veces" }`); 
            document.getElementById("reiniciar").removeAttribute("disabled");

     } else {
        //al no acertar el numero
        if (numeroDeUsuario < numeroSecreto) {
            asignarTextoElemento("p","El número secreto es mayor");
        } else {
            asignarTextoElemento("p","El numero secreto es menor");
        }
        intentos ++; //suma los intentos realizados
        limpiarCaja();
     } 
    return;  
}

function limpiarCaja(){
document.getElementById("valorUsuario").value = "";
}

function generarNumeroSecreto(){
    
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
     
    if (listaNumerosSorteados.includes(numeroGenerado)) {
       return generarNumeroSecreto();
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
    }
}

function condicionesIniciales() {
    asignarTextoElemento("h1","Adivina el numero Secreto");
    asignarTextoElemento("p",`Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos=1;
    console.log(numeroSecreto);
}

function reinciarJuego(){
    //limpiar caja
    limpiarCaja();
    //mensaje de ingresar el numero
    //generar numero secreto 
    condicionesIniciales();
    //deshabilitar boton
    document.getElementById("reiniciar").setAttribute("disabled","true");
    //inicializar intentos
    
}

condicionesIniciales();
    