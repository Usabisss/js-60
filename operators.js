/**
 * a.Arithmetic/Mathematical operators
 *      +,-,*,/,%
 *  1.Incremental or decremental operators
 *      ++,--
 * b. Assignment operators
 *      =,+=,-=,*=,%=
 * c. String/Concatination operator
 *      +
 * d. Comparision operator
 *     ==,===,>=,<=,!=,!==,<,>
 * e. Logical operator
 *     &&,||,!
 * f. COnditional operator (VVI,React)
 *      -Single line if-else statement
 *      (expression)?.....true : ....false; (a>b)?console.log("a is greater"):console.log("b is greater")
 * g. Nullish Colleaching Operator
 *      const data= value ?? defaultValue
 * h. Template Literal
 *      `${js Code}`
 * i. Destructure
 *   //array or object
 * j. Spread and Rest
 *    ...
 */

let a = 10
let b = 10

let sum = a+b
let diff = a-b
let product = a*b
let division = a/b
let percentage = a%b   // remainder

// increment or decrement 
a=10
a=a+1   //a=11

a++  //a=11
++a 

// a=>13
console.log(a++)  //print + increment , print-> increment, output: 13, a=>13
// a=>14
console.log(++a)  //print + increment , increment-> print,output:15

// assignment operator
a=10
b=10

a=a+1
a++
++a
a+=1

// Comparision 
a=10
b="10"

// compares value only
console.log(a<b)   //false
console.log(a>b)   //false
console.log(a<=b)   //true
console.log(a>=b)   //true
console.log(a==b)   //true
console.log(a!=b)   //false

// compares value with data type
console.log(a===b)  //false
console.log(a!==b)  //true

//string concatination
let  firstName = "Utsab"
let lastName = "Maharjan"
console.log(firstName +" " + lastName)

// Logical operator
// &&,||,!
// true or false
// expression => true / false


// ternary operator/ conditional operator (Important)
const age=20
const canVote=(age>18)?"Yes,can vote":"NO,cannot vote"
console.log(canVote)

// Nullish coleashing operator
// const value = null ?? 10 //value=10

// //used in the condition where the variable is null or undefined
const value=0??10 //value =0

const value1=0||10   //value=10 ,0=> falsy value
// optional chaining(?.)
// object
let userObj={
    name:""
}
console.log(userObj?.name) //value/undefined

// Array destructure
const flowers = ["rose", "lotus" ,"marrygold"]
// let flower1=flowers[0]
// let flower2=flowers[1]
// let flower3=flowers[2]

let[flower1,flower2,flower3]=flowers
console.log(flower1)

// object destructure
let userInfo={
    fullName: "User name here",
    address:"address here",
    phone:129933,
    email:"utsab@gmail.com"
}
const {fullName: userFullName, address, phone,...ramainingUserInfo}=userInfo  // names should be as same as key name in the object
console.log(userFullName, address, phone)

// const userInfoObj=userInfo
// const jsonStr = JSON.stringify(userInfo)  //object = json string
// const userInfoObj = JSON.parse(jsonStr)   //json string = object
// const userInfoObj = JSON.parse(JSON.stringify(userInfo))

// Spread
const userInfoObj ={...userInfo}
console.log(userInfo)


userInfoObj.fullName="Value update"
console.log(userInfo) //{fullName:"Value update"}

// template literal
// let emailTemplate="Dear" +userFullName+",you have"+ "+counter+" +"Notifications"
let counter = 10
let emailTemplate=`Dear ${userFullName},
You have ${counter} notifications`
console.log(emailTemplate)

// control statements
// Array destructure
const arr=["array1","array2","array3","array4","array5"]
const [firstArray,secondArray,thirdArray,...remainingArray]=arr  //...rest
console.log(firstArray)


let adminObj={
    adminName:"utsab",
    shift:"2pm"
}
let jsonStr2=JSON.stringify(adminObj)
let jsonObj=JSON.parse(jsonStr2)
jsonObj.adminName="UTSAB"
console.log(adminObj.adminName)
console.log(jsonObj.adminName)

// template literal
const user="Utsab"
console.log(`hello 
    ${user}`)

    // spread=> copying and merging
let arrayy=[1,2,3,4]
let arrayy2=[5,6]
console.log(...arrayy,...arrayy2)
    // rest=> stores the remaining values , used in destructing 
let [first,...remainingValues]=arrayy
console.log(first)
console.log(...remainingValues)