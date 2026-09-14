
console.log("Saisir les notes des élèves (saisir -1 pour terminer) :") ;
var note = [] ;
var i = 0, somme=0, moyen ;
var j;
var nombreSaisi = document.createElement('input');

do {
    document.body.appendChild(nombreSaisi) ;
    note[i] = nombreSaisi;
    i++;
} while (note[i] != -1);

for (j=0; j<=i ; j++)
{
    somme =somme+note[j];
}

moyen = somme/i;
Console.log("La moyen est :"+somme);