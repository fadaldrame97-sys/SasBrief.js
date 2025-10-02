const prompt = require("prompt-sync")();

let livres = [ 

]; 


let abonnes = [      ]; 

let emprunts = [
]; 


let abonné=prompt("")


function PrMenu() {

    console.clear();

  console.log("===  MUNI BIB ===");

  console.log("1. Gestion livres");
   console.log("2. Gestion abonnés");
  console.log("3. Emprunter un livre");

    console.log("4. Retourner un livre");
  console.log("5. Voir les emprunts");
    console.log("0. Quitter");
}





 
const choice = prompt("Choisissez une option : ");
switch(PrMenE){
   
    case "1" :{
   
    Livrs()
}
    break

    case "2":{
    
    Gestionabonés()()

    }
    break

    case "3":{
    emprunterlivres()

 }
    break
    case"4":{
retournerLivre()
}
    
    break


    case"5":{
 voirlesemprunter()
        }
   break

   case"0":{
        
       quitter()
        }
    

    function MenuLivre() {
    
  console.log("===  liseLivres===");
  console.log("1. ajoutez un livre");
  console.log("2. triez un livre");
    console.log("3. Retourner un livre");
    console.log("4. recherchez un livre");
    console.log("5. Quitter");


    switch(MenuLivre){
   
    case "1" :{
   
    ajouterlivre()
    let aj=prompt("ajoutez un livre");
    livres.push ({ id: livres.length + 1, titre, auteur }); 

    console.log(listeTaches); 
}

    break

    case "2":{
    
    triezunlivre()()

    }
    break

    case "3":{
    retournezlivre()

 }
    break
    case"4":{
recherchezLivre()
 for (let livre of MenuLivre){
        console.log(livres); 
}

 }   
    break

   case"5":{
        
       quitter()
        }

        return PrMenu;
    
}
}    
}
  function ajouterlivre() {
  const titre = prompt("Entrez le titre du livre : ");
  const auteur = prompt("Entrez l'auteur du livre : ");

  books.push({ titre, auteur });
  console.log(`Livre ajouté : "${titre}" de ${auteur}`);

  return PrMenu;

}

function ajouterabonné() {
  const name = prompt("Entrez le nom de l’abonné : ");
  abonnes.push({ name });
  console.log(`Abonné ajouté : ${name}`);
}


function returnBook() {
  if (borrowings.length === 0) {
    console.log("Il n'y a pas de livres empruntés.");
    waitForEnter(showMenu);
    return PrMenu;
  }

  }