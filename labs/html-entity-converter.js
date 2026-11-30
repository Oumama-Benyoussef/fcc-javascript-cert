function convertHTML(str){
  let res=[];
for(let x of str){
  switch(x){
    case '&' : res.push("&amp;");break;
    case '<' : res.push("&lt;");break;
    case '>' : res.push("&gt;");break;
    case '\"' : res.push("&quot;");break;
    case '\'' : res.push("&apos;");break;
    default  : res.push(x);
  }
}
const finalstr=res.join("");
return finalstr;
}
console.log(convertHTML('Stuff in "quotation marks"')) //Stuff in &quot;quotation marks&quot;
