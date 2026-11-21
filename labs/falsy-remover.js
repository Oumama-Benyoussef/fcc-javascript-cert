function bouncer(arr){
const res=[];
for(let x of arr){
  if(x != false && x!=null && x!=0 && x!="" && x!=undefined && !Number.isNaN(x)){res.push(x);} 
  //the condition could be just if(x) it filters all falsy values
}
return res;
}
//Test : 
console.log(bouncer([7, "ate", "", false, 9]));
