// Crée une fonction qui retourne une autre fonction
function redundant(str) {
  // La fonction retournée renvoie la chaîne str
  return function() {
    return str;
  };
}

// Appelle redundant avec "salut" et stocke la fonction retournée
const maFonction = redundant("salut");
