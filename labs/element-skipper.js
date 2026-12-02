function dropElements(arr, func) {
  let index = -1;
  for (let i = 0; i < arr.length; i++) {
    if (func(arr[i])) { index = i; break; }
  }
  if (index === -1) return [];
  return arr.slice(index);
}
//Tests:
console.log(dropElements([1, 2, 3, 4], function(n) {return n > 5;})); //[]

console.log(dropElements([1, 2, 3, 7, 4], function(n) {return n > 3;}) ); //[ 7 , 4 ]
