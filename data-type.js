/*
1.Primitive
-string, number,boolean, null,symbol,undefined
2.Derived
-array, objects,json,function

*/
// 1.String("",'',``)
let a ="Utsab maharjan"
let b= 'Utsab'

// Preformatted String 
let c=`Utsab
maharjan`
console.log(c)

// typeof => prints the data type of the variable
console.log(typeof a)

// 2.Number
let d =1 //ingeter
let e =1.22 //floating point
let f =1e23 //BigInt
let g =Infinity
let h = NaN //NaN =>number + undefined =>NaN

console.log(typeof d)
console.log(typeof e)
console.log(typeof f)
console.log(typeof g)
console.log(typeof h)

//3. Boolean
let i=true
let j=false

// 4.null
let nv=null

// 5.undefined(default)
let l; //undefined
// after value assignment, the variable will allocated with memory.

// Symbol
let m=Symbol('id')
let n=Symbol('id')
console.log(m === n) //false

// DERIVED DATA TYPE
//Array
let arr=[]
let arr2=new Array()

// Object/json(javascipt )
let q={
    key: "value",
    key: "value2"
}
q[m] ="value1"
q[n] ="value2"

console.log(q)
console.log(q[m])
console.log(q[n])

//Object example
let myProfile = {
    name: "Utsab maharjan", //name=>key
    phone: 99999999         //phone=>key
}
console.log(myProfile.name) 
console.log(myProfile['phone'])

// Functions
const r = function(){}
const s = () =>{}

// Create a js object for storing a product information
// name,price, discount , category , description , brand
let productInfo = {
    name : "football",
    price : 1100,
    discountAmount : 250,
    discountInPercent : 10,
    category : "childrens",
    description : "This is designed for childrens only",
    brand : "Broadway Infosys"
}
console.log(productInfo)

const data = [] // array
const data1= {} //object

// json conversion
const dataJsn= JSON.stringify(data) //string
console.log(typeof dataJsn)

const dataConv=JSON.parse(dataJsn) //Array
console.log(typeof dataConv)