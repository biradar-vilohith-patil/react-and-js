// Chapter of Objectss 

// => Object Literals 
const mySymbol = Symbol("key1")
const mySymbol2 = Symbol("key1")

console.log(mySymbol2);


console.log(mySymbol);

const jUser  = {
    name : "kirmada",
    age  : 23,
    no : 9778787899,
    [mySymbol] : "myistam" , //***symbol as key is declared as [mySymbol] i.e. in sq brackets []
    "hello bro" : "hi bro ", 
    arr : [1,2,3,4,5] 

}

// => accessing the object values will be in 2 ways
console.log(jUser.age);
console.log(jUser["hello bro"]);
console.log(jUser["age"]);

// console.log(jUser[age] ) This creates an error 
// because The keys are stored in the form of strings there
// but symbol can be accessed


// =>accessing symbol as key
console.log(jUser[mySymbol]);
console.log(typeof jUser[mySymbol]);

jUser.age = 45
// you can override the values

//Object.freeze(jUser);
// This will freeze the object from any further changes

jUser.age = 455
// This will niether create an error nor updates a value;
console.log(jUser);

/* {
  name: 'kirmada',
  age: 45,
  no: 9778787899,
  'hello bro': 'hi bro ',
  arr: [ 1, 2, 3, 4, 5 ],
  [Symbol(key1)]: 'myistam'
}
  */


jUser.greeting = function(){
    console.log(`Hi prendss my name is ${this.name}`);//use of this 
    
}

console.log(jUser.greeting);
// op: [Function (anonymous)]
// This is giving only the reference of the fun a it is not called.













