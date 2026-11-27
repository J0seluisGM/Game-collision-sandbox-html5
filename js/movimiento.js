
const jugador = document.getElementById("jugador");

let x = 10;
let y = 10;
const velocidad = 10;

document.addEventListener("keydown", (e) => {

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

    // Colisión con paredes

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
    
         if(x>170 && x<300 && y>120 && y<250){
          const xc=170;
          const yc=120;

                switch (true) {
                case xc >= 170 && xc<300:
                    x=170
                    break;
                case yc >= 120 && yc < 250:
                     y=120;
                    break;
                default:
                    console.log("x es cero");
                }
        }
    
    jugador.style.left = x + "px";
    jugador.style.top = y + "px";




});
