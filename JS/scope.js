// The same Chapter of Global - Local

var c = 40
if(true){
    let a=30
    const b = 70
    var c = 67
}

console.log(c);
// It will give 67 , #theproblemwithvar,
// can declare the global variable again
// Itll override the global var with local value


// *** The global scope in Browser and node are different..


// closure intro
function one(){
    const username = "hitesh"
    function two(){
    
    const website = "youtube"
    console.log (username) ;
    }

    // console. log(website);
    two()
}
    
    one()
    //hitesh




// +++++intresting++++++++//

addTwo(34)

const addTwo = function(num){
    return num + 2;

}
    // Error Prends ..
    // ReferenceError: Cannot access 'addTwo' before initialization


    // but but no Error Here.

   console.log( addOne(56) );

    function addOne(num){
        return num + 1
    }