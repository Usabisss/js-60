const foo = () => {
    return 11;
}
const bar = (a) => {
    if(a > 0){
        return "positive"
    }else{
        return "negative"
    }
}

let result = foo();
const barResult = bar(result);
console.log(barResult);