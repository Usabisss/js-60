// for(let i = 1 ; i<5 ; i++)
// {
//     console.log(i)
// }

// do-while loop => least used
let i=1
do{
console.log(i)
i++
}while(i<=10)

// while
i=1
while(i<=10)
{
    console.log(i)
    i++
}

// for loop
for(let i=1 ; i<=10 ;i++)
{
    console.log(i)
}

// find the factorial of 10
// 10 => 
let num=1
for(let i = 1 ; i <= 10 ; i++)
{
    num*=i 
}
console.log(num)

// find the sum of first 20 even numbers
let num2 = 0;
for(let i = 1 ; i <= 40 ; i++)
{
    if(i%2===0)
    {
       num2+=i
    }
}
console.log(num2)


for(let i = 1 ; i<=5; i++)
{
     let toPrint=""
    for(let j=5 ; j>=i ; j--)
    {
        toPrint+="*    "
    }
    console.log(toPrint)
}

// data
// Iterables , array , objects
let products = [
    {
        name: "iPhone 12",
        price: 120000,
        discount: 7,
    },
    {
        name: "MacBook pro M4",
        price: 300000,
        discount: 10,
    },
    {
        name: "Samsung s24 ultra",
        price: 200000,
        discount: 5,
    },
];
console.log("Before Discount : ")
console.log(products)
for(let i =0 ; i< products.length ; i++)
{
    products[i]["discountAmount"] = (products[i].price * products[i].discount )/ 100
    products[i]["afterDiscount"] = (products[i].price-products[i]["discountAmount"])
}
console.log("After Discount : ")
console.log(products)
// for-in
// for-of

let students = [
    {
        fullName: "utsab",
        age: 20,
        totalMarks: 500,
        fullMarks: 450,
    },
    {
        fullName: "Utsabis",
        age: 23,
        totalMarks: 500,
        fullMarks: 400,
    },
];

// percentage
// let percentage = (students[0].fullMarks/students[0].totalMarks)*100
// // students[0]["percentage"]=(students[0].fullMarks/students[0].totalMarks)*100
// let percentage=0
// for( i= 0; i<students.length ; i++){
//     students[i]["percentage"] = (students[i].fullMarks/students[i].totalMarks)*100
// }
// console.log(students)

// for-of loop => it gives the value to the variable
for(percentage of students)
{
    percentage["percentage"] = (percentage.fullMarks/percentage.totalMarks)*100
}
console.log(percentage)

for(index in students)
{
    let ind =index
    students[ind]["percentage"]=(students[ind].fullMarks/students[ind].totalMarks)*100
}
console.log(students)