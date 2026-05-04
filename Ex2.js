var nombre = 0 ;
var somme = 0 ;
var nombreSaisi = document.createElement('input'); 
const bouton = document.createElement("button") ;


document.body.appendChild(nombreSaisi) ;
document.body.appendChild(bouton) ;
bouton.textContent = "Calculer la somme des nombres de 1 à N ?";

bouton.addEventListener("click", function() {

nombre = parseInt(nombreSaisi.value) ;

for (let i = 1; i <= nombre; i++) {
    somme = somme + i ;
}
console.log("La somme est :", somme) ;
});
// document.body.innerHTML=""