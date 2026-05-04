var nombre = 0 ;
var nombreSaisi = document.createElement('input'); 
const bouton = document.createElement("button") ;


document.body.appendChild(nombreSaisi) ;
document.body.appendChild(bouton) ;
bouton.textContent = "impaire ?";

bouton.addEventListener("click", function() {

nombre = parseInt(nombreSaisi.value) ;

if (nombre % 2 == 0) {
    console.log("Le nombre " + nombre + " est pair.") ;
} else {
    console.log("Le nombre " + nombre + " est impair.") ;
}

}) ;
// document.body.innerHTML=""