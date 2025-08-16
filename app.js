let numerosecreto = 0;
let intentos = 0;
let numerosortedo = [];
let numeromaximo = 10;


console.log(numerosecreto);


function asignartextoelemento(elemento, texto){
    let elementoHTML= document.querySelector(elemento);
    elementoHTML.innerHTML= texto ;
    return;
}
function verificarintento(){
    let numerodeusuario = parseInt(document.getElementById('valorUsuario').value);
    
    console.log(numerodeusuario===numerosecreto);
    if (numerodeusuario===numerosecreto){
        asignartextoelemento('p',`Acertaste el numero en ${intentos} ${(intentos===1) ? 'vez':'Veces'} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        /// el usuario no acerto
        if(numerodeusuario > numerosecreto){
            asignartextoelemento('p','El numero secreto es menor');
        } else {
            asignartextoelemento('p','El numero secreto es mayor'); 
        }
        intentos++;
        limpiarcaja();
    }

    return;
}

function limpiarcaja(){
    document.querySelector('#valorUsuario').value = '';
   
}
function mensajeiniciales(){
    asignartextoelemento('h1','Juego del Numero Secreto');
asignartextoelemento('p',`Indica un numero del 1 al ${numeromaximo} `);
 numerosecreto = generarnumerosecreto();
  intentos=1;
}

function generarnumerosecreto() {
    let numerogenerado = Math.floor(Math.random()*numeromaximo)+1;
    
    
    console.log(numerogenerado);
    console.log(numerosortedo);
    
   if(numerosortedo.length == numeromaximo){

asignartextoelemento('p', 'Ya termino el juego');
   } else {
    
   if (numerosortedo.includes(numerogenerado)) {
        return generarnumerosecreto();
    } else {
        numerosortedo.push(numerogenerado);
        return numerogenerado;
    }
   }


}
function reiniciarjuego() {
    ///limpiar caja
    limpiarcaja();
    ///indicar mensaje de numero
    mensajeiniciales();
    /// generara numero aletorio
   mensajeiniciales();
    /// dejar el boton
    mensajeiniciales();
   /// desabilitar el boton
   document.querySelector('#reiniciar').setAttribute('disabled','true');
 }

mensajeiniciales();