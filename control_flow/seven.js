const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNumers.map( (num) => { return num + 10})

const newNums = myNumers
                .map((num) => num * 10 )//myNumers = [10 ,20,30,40,50,60,70,80,90,100]
                .map( (num) => num + 1) // myNumers = [11,21,31,41,51,61,71,81,91,101]
                .filter( (num) => num >= 40)// Then now newNums = [41,51,61,71,81,91,101]
    // works like inner most method depends on it's prev method values 
    // not on the intial values

console.log(newNums);