// Generator function
// lazy return
function* genId(){
    let i = 0
    while(true){
        yield i++
    }
}

const id=genId()
console.log(id.next().value)

// clouser function
const fun1 = () =>{
    let i =10
const fun2 = () =>{
    console.log("hi" + i)
}
return fun2
}
const result = fun1()
result()

// Callback function
const func1=(callBack)=>{
    console.log("i am in function 1")
    callBack()
}
const func2 =() =>{
    console.log("in function 2")
}
const func3 = (callBack) =>{
    console.log("in function 3")
    callBack()
}
func1(func2)
func3(func2)