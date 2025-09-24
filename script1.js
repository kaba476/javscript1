function minMax(arr) {
  // Vérifie si le tableau est vide
  if (arr.length === 0) {
    return null; // Retourne null si le tableau est vide
  }

  // On suppose que le premier élément est a la fois le minimum et le maximum
  let min = arr[0];
  let max = arr[0];

  // On commence à parcourir le tableau a partir du 2e element
  for (let i = 1; i < arr.length; i++) {
    let valeur = arr[i]; // On prend la valeur actuelle

    // Si cette valeur est plus petite que minon met a jour min
    if (valeur < min) {
      min = valeur;
    }

    // Si cette valeur est plus grande que max on met a jour max
    if (valeur > max) {
      max = valeur;
    }
  }

  // On retourne un tableau avec minmax
  return [min, max];
}
//console.log(minMax([3, 1, 4, 1, 5, 9, 2, 6, 5]));