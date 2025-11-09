// JS IS DYNAMICALLY TYPED LANG.

//chapter 1
// The Story of const , var , let 

const accId=123322
let accEmail="hello@gmail.com"
var accPass="12345"
accCity="Jaipur"
let accState;

// accId=2 // Not Allowed 

accEmail="he@gmail.com"
accPass="879899"
accCity="Hyd"

console.table([accId, accEmail,accPass,accCity,accState])
test()
/*
 _ _ _ _ _ _ _ _ _ _ _ _ _ 
│ (index) │ Values         │
├─────────┼────────────────┤
│ 0       │ 123322         │
│ 1       │ 'he@gmail.com' │
│ 2       │ '879899'       │
│ 3       │ 'Hyd'          │
│ 4       │ undefined      │
└─────────┴────────────────┘
*/

/* Don't use var due to issue in functional scope
and variable scope*/


//ex: 
function test() {
    var a = 10;
    if (true) {
        var a = 20; // same variable
        console.log(a); // 20
    }
    console.log(a); // 20
}

// Use let and const instead of var
// let and const are block scoped  

