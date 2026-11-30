function pairElement(str){
const arr=str.split("");
const res=[];
for(let base of arr){
  switch(base){
  case "A":
      res.push([base,"T"]);break;
  case "T":
      res.push([base,"A"]);break;
  case "C":
      res.push([base,"G"]);break;
  case "G":
      res.push([base,"C"]);break;
  default:
    console.log("Unknown base");
  }
  
}
return res;
}
//Test:
console.log(pairElement("ATCGA"))// [["A","T"],["T","A"],["C","G"],["G","C"],["A","T"]]
