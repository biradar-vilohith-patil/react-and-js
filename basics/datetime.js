//  chapter 7 
//  precious Time - important Date 
// date in "JS"

    let myDate =  new Date();
    // typeof date => Object
    console.log(myDate.toLocaleString());// 31/3/2025, 11:19:59 pm
    console.log(myDate.toDateString());// Mon Mar 31 2025
    console.log(myDate.toISOString());//2025-03-31T17:49:59.477Z
    console.log(myDate.toLocaleDateString());// 31/3/2025
    console.log(myDate.toTimeString());//23:19:59 GMT+0530 (India Standard Time)
    console.log(myDate.toUTCString());//Mon, 31 Mar 2025 17:49:59 GMT


    let mycreatedDate = new Date(2025 , 0 , 24) // Fri Jan 24 2025
    console.log(mycreatedDate.toDateString())
    // => months start from 0 in JS



    //=> Locale date customization
    myDate.toLocaleString({  
        hourCycle : "h24"
    })
   
    const newDate = new  Date();
    console.log(newDate.getMonth());

    