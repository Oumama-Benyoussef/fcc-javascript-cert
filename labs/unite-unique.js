function uniteUnique(...args){
  const res=[];
for(let x of args){
  for(let j of x){
    if (!res.includes(j)){res.push(j);}
  }
}
return res;
}
console.log([1, 2, 4], [2, 3, 5]);
console.log(uniteUnique([1, 2, 4], [2, 3, 5]));
