const products = [
    {
        name : "Product one",
        price : 100,
        discount : 10,
    },
    {
        name : "Product two",
        price : 2000,
        discount : 20,
    },
];

// array
// foreach loop 
// it doesnot return the value
products.forEach((productsInfo,index)=>{
    productsInfo.disAmt = productsInfo.price * productsInfo.discount /100
    productsInfo.afterDiscount = productsInfo.price - productsInfo.disAmt
})
console.log(products)

// map loop
// map loop returns the value

const result=products.map((productsInfo,index)=>{ 
    productsInfo.afterDiscount = productsInfo.price - productsInfo.disAmt
    productsInfo.disAmt = productsInfo.price * productsInfo.discount /100
    return productsInfo
})
console.log(result)

// filter 
let productList = products.filter((val) => val.price > 1000)
console.log(productList)

let number = [1,2,3,4,5,6,7,8,9,10]
// sum of elements of the array
let sum=0
number.forEach((value)=>{
    sum+=value
})
console.log(sum)

let num1 = [[1,2],[3,4],[5,6],[7,8],[9,10]]
// reduce
// flat expected output : [1,2,3,4,5,6,7,8,9,101]

// IIFE
const func = () => {};
(() => {
console.log("i am always triggered without a call")
})();

const product=[
    {
        name : "product 1",
        price : 1000,
        discount : 10,
    },
    {
        name : "Product 2",
        price : 2000,
        discount : 20,
    },
];

const productResult=product.map((value)=>{
    value.disAmount=value.price * value.discount / 100;
    return product 
});
console.log(productResult)