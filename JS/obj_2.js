// singleton declaration
//const user = new Object();

// non singleton obj
let  user = {};

user = {
     email : "abc@gmail.com",
    fullname :{
        firstname : "hitesh",
        lastname : "youtube"
    }
}

console.log(user.fullname.firstname);
//"hitesh"

//=> combining

const obj1 ={
    1 :"a",
    2 :"b"
}

const obj2 = {
    3 :"a",
    4 :"b"
}

const obj4 = {
    5 :"t",
    6:"r"
}

// =>merging
//1 
const obj3=  Object.assign({} ,obj1 ,obj2 ,obj4)  // works like Object.assign (target , source)

//2
const mObj = {...obj1 ,...obj2 , ...obj4};
// SPREAD => Glass Tumbler


console.log(Object.keys(user))
//returns "array" of keys

console.log(Object.values(user));
// array of values

console.log(Object.entries(user));
// 2D array of entries 


// => Object Destructuring

const course = {
    courseName :"hwll",
    courseInstructor : "hitesh guru",
    price : 999
}
// syntax-sugar : const {"key name"} = Obj-name 
const {courseInstructor : ins} = course;

console.log(ins);

