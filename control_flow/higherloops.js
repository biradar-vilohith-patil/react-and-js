// Chapter of Higher Order Loops

const arr = [1,2,3,4,5,6,7,8]

// The FOR-OF loop
// basic syntax :- for(const element of object)  
// can be any 'cheez' => 'object' => 'Entity'.

for (const num of arr) {
    console.log(num)
}

const map = new Map()
map.set('IN' , 'India')
map.set('FR' , 'France')

for (const [key , value] of map) {
    console.log(key , ":-" , value );
}


const myObject = {
    "hello" : "greeting" , 
    "bye "  : "send off"
}

//for (const [key , value] of myObject) {
   // console.log(key , ":-" , value);
//}

// Error
/*  
TypeError: myObject is not iterable
    at Object.<anonymous> (C:\Users\DELL\Desktop\Maha JS\control_flow\higherloops.js:25:29)
    at Module._compile (node:internal/modules/cjs/loader:1562:14)
    at Object..js (node:internal/modules/cjs/loader:1699:10)
    at Module.load (node:internal/modules/cjs/loader:1313:32)
    at Function._load (node:internal/modules/cjs/loader:1123:12)
    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:217:24)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:170:5)
    at node:internal/main/run_main_module:36:49

*/

// There are different methods of iterating objects .

// Story of FOR-IN Loop

    const obj = {
        "cpp" : "c++" , 
         "rb" : "ruby" ,
         "py" : "python" ,

    }

    for (const key in obj) {
        //console.log(key);
        //prints only keys of obj i.e. "cpp"\n , "rb"\n , "py"
        
        //syntactical tactics
        console.log(`${key} is the shortcut of ${obj[key]}`);  
    }

    // On arrays
    const arr2 = [1,2,3,4,5]
    for (const key in arr2) {
       console.log(key);// op 0,1,2,3,4 => indexes act as keys for arrays 
    }


//For Each Loop
// basic syntax : arr.forEach(callback function ("no-name") )

arr.forEach(function(val) {
    console.log(val);
})

//arrow fun
arr.forEach((value) => {
    value+=value;
    console.log(value);
    
});

//also can be def as 
const peru =(value) => {
    value+=value;
    console.log(value);
    
}  

arr.forEach(peru);


// next Intresting

const arrayNew = [
    {
        languageName  : "english",
        proficiency : "2"
    } ,

    {
        languageName : "youtube",
        proficiency : "5"
    }
]


arrayNew.forEach((item) => {
    console.log(item.languageName);
    
})

//filter => also uses callback fun but with a conditn
// forEach doesn't return values but filter does..

let newNums = arr.filter ((num) =>{
   return num  > 5
});

let newArray = arr.map((x) => x*20)
// basically map creates a new array based on the call back func provided
console.log(newArray);
/* op: [
   20,  40,  60,  80,
   100, 120, 140, 160
 ]
 */







