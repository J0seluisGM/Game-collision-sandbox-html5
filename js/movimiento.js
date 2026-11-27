const jugador = document.getElementById("jugador");
const mesa = document.getElementById("mesa");

let x = 10;
let y = 10;
const velocidad = 10;



document.addEventListener("keydown", (e) => {
    let xanterior=x;
    let yanterior=y;
    if (e.key === "a") {
        x -= velocidad;
    }

    if (e.key === "f") {
        x += velocidad;
    }

    if (e.key === "w") {
        y -= velocidad;
    }

    if (e.key === "s") {
        y += velocidad;
    }

    if (x < 0) {
        x = 0;
    }

    if (x > 470) {
        x = 470;    
    }
    
    if (y < 0) {
        y = 0;
    }

    if (y > 470) {
        y = 470;   
    }

    jugador.style.left = x + "px";
    jugador.style.top = y + "px";


    const posicionJugador = jugador.getBoundingClientRect();
    const posicionMesa = mesa.getBoundingClientRect();
    
        if (!(posicionJugador.right <= posicionMesa.left || posicionJugador.left >= posicionMesa.right || posicionJugador.bottom <= posicionMesa.top || posicionJugador.top >= posicionMesa.bottom)) {
            x=xanterior;
            y=yanterior;
            
        }else{
            document.getElementById("mesa").style.background = "brown";
        }
        
   
    

});
