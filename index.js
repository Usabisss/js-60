console.log("HEllo world")
console.log("second line")

// document.write("HEllo from document.write") //single line comment
/**
 multi line
  comment
*/

// variables and constants
// let
// var
// data which can be changed in runtime of a program
// can be accessed using reference, value
let fullName = "Utsab Maharjan"
console.log(fullName) //output: Utsab Maharjan

fullName = "Maharjan Utsab"
console.log(fullName) //output: Maharjan Utsab

let emailAddress = "" //camelCase => variable name, function name
let EmailAddress = "" //PascalCase,StudlyCaps => class name, constructor name, File or folder name
let email_address = "" //snake_case => Database properties /fields
let EMAIL_ADDRESS = "" //SCREAMING_SNAKE_CASE => constants

//hoisting
console.log(address)
var address = "Kathmandu"
console.log(address) //output: Kathmandu

//block =>block , functional scope
let a = 20; //global scope
{
    //block scope
     let a = 10;
    console.log("output inside the block:", a) //output: 10
} //block scope ends here
console.log("output outside the block:", a) //output: 20

//constant 
const ROLE = "ADMIN"
console.log(ROLE) //output: ADMIN

//Data types
/*
1.Primitive => immutable
  -String ,number , boolean, null, undefined ,symbol
2.Derived/ user defined => mutable
  - array, objects ,json, function
*/