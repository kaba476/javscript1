function sommeDesCubes(tableau) {
  let somme = 0; // On commence avec une somme à 0

  for (let i = 0; i < tableau.length; i++) {
    let nombre = tableau[i];
    somme += nombre ** 3; // On ajoute le cube du nombre à la somme
  }

  return somme; // On retourne la somme totale
}
//console.log(sommeDesCubes([1, 2, 3])); 