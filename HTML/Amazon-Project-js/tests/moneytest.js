import { FormatCurency } from "../Script/Utils/Money.js";
console.log('Test Suite:FormatCurrency')

console.log('Convert Cents Into Dollars')

if (FormatCurency(2095) === '20.95'){
    console.log('passed')
}
else
{
    console.log('failed');
}

console.log('Works With The ZERO')


if (FormatCurency(0) === '0.00')
{
console.log('Paased')
}
else{
    console.log('Filed')
}
console.log('Round Up to THE Nearest Cent')

if(FormatCurency(2000.5) === '20.01')
{
console.log('Passed')
}
else{
    console.log('Failed')
}
