// Arrays - Arrangements

let myArr = [0, 1,3,4,5,6]
let newArr = [34 , 45, 56]
let a =["par" , "sh"]

// myArr.pop()
// myArr.push(90)
// myArr = myArr.concat(newArr)

// => another ver of concat
//=> these Three Dots "..." are called as "SPREAD". => Glass Drop
const intresting = [...a , ...myArr , ...newArr]
console.log(intresting);// => ["par" , "sh" , 0,1,3,4,5,6,34,45,56]


// console.log(myArr

// );

newArr = newArr.join(myArr)
console.log(typeof newArr);


// => story of slice and splice 
console.log(myArr.slice(1,3)
);
console.log("A" , myArr);


console.log(myArr.splice(1,3));
console.log("B" , myArr);

/*[ 1, 3 ]
A [ 0, 1, 3, 4, 5, 6 ]
[ 1, 3, 4 ]
B [ 0, 5, 6 ] */

// splice includes the outer range , it removes 
// the elements from the oG array while slice doesn't..

const arr = [1,23,[234,56,[45,67,8],6,[0,1]]]

let parArr = arr.flat(Infinity)
console.log(parArr);// [1,23,234,56,45,67,8,6,0,1]

console.log(Array.isArray(parArr));
console.log(Array.from("hitesh"));//["h" , "i" , "t" , "e" , "s" , "h"]

//intresting 
console.log(Array.from({keys : "values"}));
// this gives [] empty array beacuse nothing is specified 
// wheather to create an array of keys , or values ..

console.log(Array.of(1 ,2 ,3, 4, 5))// [1,2,3,4,5]  










