// chapter 6
// the peaky numbers and MATHH of "JS"

const num1 = 100
const num2 = new Number(100)

console.log(num2)  //[Number:100]
console.log(num1)  //100

console.log(num2.toString().length);//converts to string => returns length
console.log(num2);
 
console.log(num2.toFixed(2)); //fixed decimal => 100.00

const otherNum = 89.78982
console.log(otherNum.toPrecision(2));// 89.9
// you should use precision carefully i.e.
// we have to be sure about the values before decimal and give the input accrndly

const oneLakh = 100000
console.log(oneLakh.toLocaleString('en-IN'));
// 1,00,000

//                      THE "MATH" LIBRARY                  //

console.log(Math);
console.log(Math.min(2,3,4,5,6,7,6))
console.log(Math.max(2,3,4,5,6,7,6))
console.log(Math.round(4.5))
console.log(Math.ceil(4.5))
console.log(Math.floor(4.5))

// the chapter of math."RANDOM"-ness

console.log(Math.random());
// gives a random value b/w 0 to 1

//you can set the range as

const min = 10
const max = 20

//Math.floor(Math.random()*(max - min + 1) + min)

console.log(Math.floor(Math.random()*(max - min + 1) + min))












