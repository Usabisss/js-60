// function
    // function name should be unique
    // should be alphanumeric and must start with alphabet
    // can use only _underscore as a special character in the function
    // always use relevant function name

    // function name should be always relevant
    // function might or might not receive parameters/arguments => the scope of parameter is always block(functional)
    // a function might have return statement

    // A fucntion can accept anything as an input(parameter) and can return anything as an output(response)

console.log(addTwoNumbers(30,20))  // hoisting
function addTwoNumbers(a,b) // parameters
{
    // body
    return a + b
}

console.log(addTwoNumbers(91,29)) // argument

function abc(a,b)
{
    console.log(a + b)
}
let result = abc(2,3)
console.log(result)  // undefined

// arrow functions => cannot be hoisted
// console.log(addTwoNums(3,2))  //error
const addTwoNums = (a,b) => {
    return a + b
}
console.log(addTwoNums(3,2))  // 5

// develop a function to get the sum of n natural numbers
// i.e. if= 5 => 1+2+3+4+5=15

function sumOfNaturalNumbers(num,sum){
    for(let i=0 ; i<=num ;i++ )
    {
        sum+=i
    }
    return sum
}
console.log(sumOfNaturalNumbers(5,0))

const addNaturalNumbers = (num,sum) =>{
    for(let i=0 ; i<=num ;i++)
    {
        sum+=i
    }
    return sum
}
console.log(addNaturalNumbers(50,0))

// const addNum=(a,b)=>{  // number,undefined because no arguuments passed
//     return a+b
// }
// console.log(addNum(1)) //NaN

const addNum=()=>{

    return a+b
}
let a = 20  //global scope 
let b = 30
let res1=addNum()
console.log(res1)

// General, hoisting
// function functionName(parameter1,parameter2,...){
// body definition
// return <any> //optiional
//}

// arrow function , no hoisting
// const/var/let funtionName=(parameter1,...)=>{
// body
// return <any> //optional
// }

// general assignment to variable, no hoisting
// const/var/let functionName = function(parameter1,...){
// body definition
// }
// const/var/let returnValue
// 
// clouser, call-back, Promise

const calculator=(operator,a,b)=>{
    switch(operator){
        case '+':
            return a + b
            case '-':
                return a - b
                case '*':     
                return a * b
                case '/':
                return a / b
                default:
                return 'Invalid operator'
}
}
console.log(calculator('*',10,20))

