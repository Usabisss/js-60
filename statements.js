// control statements 
    // Expression or decision making statements
const age = 2
let canVote="No"
if(age>18)
{
    canVote="yes"
}
// else{
//     canVote="nO"
// }
console.log(canVote)

const consumedElectricity = 450 //units
// calculate bill amount if
// for first 50 units => amount is 100rs
// for next 50 units => rate is 5/unit
// for next 100 units rate is 12/unit
// for next 100 units rate is 20/unit
// for next 100 units rate is 28/units
// and above any rate is 35/units
 
let billAmount = 0
// program => billAmount


// if a software developer earns annually 50,00,000 what will be the tax amount paid by the developer if bracket is as follows
// for annual income of 6,00,000 => tax rate = 1%
// for next annual 2,00,000 => tax rate 10%
// for next annual 3,00,000 => tax rate 20%
// for next annual 9,00,000 => tax rate 30%
// for next annual 3,00,000 => tax rate 36%
// above any over income => tax rate = 39%
// what will be the annual tax paid

let annualSalary = 5000000
let taxAmount = 0
if(annualSalary <= 600000){
    taxAmount = annualSalary * 0.01
}
else if(annualSalary <= 800000)
{
    taxAmount = annualSalary * 0.01 + (annualSalary-600000) * 0.1
}
else if(annualSalary <= 1100000)
{
    taxAmount = annualSalary * 0.01 + (annualSalary-600000) * 0.1 + (annualSalary-800000) * 0.2
}
else if(annualSalary <= 2000000)
{
    taxAmount = annualSalary * 0.01 + (annualSalary-600000) * 0.1 + (annualSalary-800000) * 0.2 + (annualSalary-1100000) * 0.3
}
else if(annualSalary <= 2300000)
{
    taxAmount= annualSalary * 0.01 + (annualSalary-600000) * 0.1 + (annualSalary-800000) * 0.2 + (annualSalary-1100000)*0.3 + (annualSalary-2000000) * 3.6
}
else
{
    taxAmount= annualSalary *0.01 + (annualSalary-600000) % 0.1 + (annualSalary-800000) * 0.2 + (annualSalary-1100000)*0.3 + (annualSalary-2000000) * 3.6 + (annualSalary-2300000)* 3.9
   
}
console.log(taxAmount)

// loop
    // Iteration
        // do-while, while ,for,for-in, for-of
        // Data=>array
console.log(annualSalary*0.01)