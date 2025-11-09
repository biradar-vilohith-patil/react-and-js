/// chapter 2
//      JS Datatypes justified.



"use strict"//treats all the JScode like newer version

//alert (3+3)// gives error as we are using node, not browser

//data types
// number -> upto 2 ^ 53
// BigInt 
// string =>" "
// boolean =>true/false 
// null => empty
// undefined => undefined

//object 

console.log(typeof null)//object
console.log(typeof undefined)//undefined



//   chapter 2.1

// 1. primitives :
//  they are called by value 
// a copy of variables are passed instead of OG variables
// 7 types : String , Number , Boolean , null , undefined , Symbol , BigInt

const numOne=234
const numTwo = 23.456
let isLoggedIn=true

let outTemp=null
// type is object

let user;

let iD1 = Symbol('133')
let iD2 = Symbol('133')//return type is also Symbol ,
//  so iD1,iD2 are different




let biggInt = 23458725597299094748n   //n makes the difference





// 2. Reference (non-primitive)
// Arrays , Objects , Functions 


const arr1 = ['shaktiman','hanuMan','cheddiMan']//arrayy

//2 Object similar to dictionary in java
let objOne={
    1 : 'hello',
    2 : 'hi'
}

const myFunction = function(){
    console.log('hello world')
}


console.log(typeof myFunction)// function
// but called as function-object
//generally , all the non primitive types are object type
// this include arrays , objects , null, functions

console.log(typeof numOne)// number
console.log(typeof isLoggedIn)// boolean
console.log(typeof objOne)// object
console.log(typeof arr1)// object
console.log(typeof outTemp)// object
console.log(typeof user)// undefined
console.log(typeof biggInt)// bigint
console.log(typeof iD1)// symbol
console.log(typeof iD2)// symbol


// so 
// the memory 

// Primitive - Stack (changes occour in a copy )
// Non-Primitive - Heap (OG reference is given when assigned to other var)


let myYoutubeName = 'ui'
let anothername = myYoutubeName

anothername = 'upendra'

//  console.log(myYoutubeName) // ui
//  console.log(anothername)  //upendra


let userOne ={
    email : 'user1@google.in',
    sal : 239890
}

let userTwo = userOne
userTwo.email = 'use22@gulgul.in'

// console.log(userOne.email)  //'use22@gulgul.in'
// console.log(userTwo.email)  //'use22@gulgul.in'

// WHY ????
// Ans : 
// https://docs.google.com/document/d/1h6y_oc0tzK97Oxtp202_dUrcBYUziRwCgFYtGNfhlOE/edit?tab=t.0
