// Chapter 3
// The FUNCTIONs of JS 


function loginUsername(name = "sam"){// default.
    return `${name} just logged in`
}

console.log(loginUsername("hitesh"))
console.log(loginUsername());

// => Rest Op (same as varargs in java )

function calcCartPrice(...num){
    return num;
}
// This returns array of args 

console.log(calcCartPrice(23,4,5,6,7,7,89));


// Chapter of Function <=> Objects 
const anObject = {
    name : "helloji",
    age : "78"
}

function handleObjects(anyobj){
    return `name is ${anyobj.name} and age is ${anyobj.age}`

}

console.log(handleObjects(anObject));
// or like

console.log(handleObjects({
    "name" : "hello",
    "age"  : 34
}));


//same works with arrays

