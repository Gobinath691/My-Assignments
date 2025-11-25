//Scoping in Java Script
//Var Scoping in if block
var CompanyName= "Zoho"//Goble scoping
if (true) {
    var CompanyName= "Freshwork"//redeclaration
    console.log("Accessing Var inside the block=", CompanyName);
}
//console.log("Accessing Var outside the block", CompanyName);//value declared in var is accessible in outside of the block

//let scoping in function block
let City= "chennai"//Goble scoping
if (true) {
    let City= "Banglore"//Block scoping
    console.log("Accessible Let inside the block=", City);
    
}
console.log("Accessible let outside of the block=", City);//value declared in let is not accessible outside of the block


