const myObject = {
    username : "hitesh" , 
    price : 999 , 
    welcomeGreetings : function(){
        console.log(`${this.username} Hello`);
        
    }
}

// myObject.welcomeGreetings()// hitesh hello
// myObject.username = "Sam"
// myObject.welcomeGreetings() // Sam hello
// Because of  " use of this " => Current Context.

console.log(this);
// op {}

// refering to an empty object cause there is no global object (in NODE)
// **** in Browser the global obj is " Window " object


function chai(){
    username  = "hello"
    console.log(this.username)
}

console.log(chai());//undefined 
// can't print this variables like in objects ..

// *********** Arrow Func********** //

// basic syntax

const addT= (num1 , num2) => {
    return num1 + num2 ; 
}


// implicit return 
 const addU  = (num1 , num2) => ( num1+num2 )
 // Parantheses are imp in implicit retrurn cause we wrap objects too in curly braces {}.
 //  aap ne jab {} de diye return pakka likhna hoga .
 // parantheses () de de toh no return keyword

 console.log(addU(23 , 45));
 

