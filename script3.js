function consevenBoom(tableau) {
  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] === 7) {
      return "Boom!";
    }
  }
  return "there is no 7 in the array";
}
//console.log(consevenBoom([1, 2, 3, 4, 5, 6])); 
//console.log(consevenBoom([1, 2, 3, 4, 5, 6, 7])); 