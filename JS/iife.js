// Immeadiately Invoked Function Expressions (IIFE)
// IIFE is used to protect the func from global scope pollution && To immediatelyinvoke a func
// basic syntax : (' funtion Wrapped ')()

 function chai(){
     console.log("connected");
     
 }
 //normal func


 //named iife
 (function chai2(){
    console.log("connected");
    
 })();
//To end the iife , place a semicolon (creates problems) when 2 iife's are written

//un-named iife
( (name) => {
    console.log(`hello frnds , ${name}`);
    
})("hitesh");

