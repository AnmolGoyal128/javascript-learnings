// Math Object

let a = 10;
let b = 20;
console.log(Math.abs(-10)); // it will return the absolute value of -10 which is 10
console.log(Math.ceil(10.1));// it will return the smallest integer greater than or equal to 10.1 which is 11
console.log(Math.floor(10.9)); // it will return the largest integer less than or equal to 10.9 which is 10
console.log(Math.PI);
console.log(Math.round(10.5)); // it will return the value of 10.5 rounded to the nearest integer which is 11
console.log(Math.SQRT2);
console.log(Math.floor(2.3));
console.log(Math.LN10);
console.log(Math.log10(20));
console.log(Math.max(20,30,758,62903));

console.log(Math.random()); // It is range [0, 1) 0 is included but 1 is not included. It will return a random number between 0 and 1. It is a floating point number. It will return different values every time you run the code.


// SatteBaji ka game banate hai : (0-9) 0-9 ke beech me random number generate karna hai
let randomNumber = Math.floor(Math.random() * 10) + 1; // It will return a random number between 1 and 10. It will return different values every time you run the code.

console.log(randomNumber); // It will return a random number between 0 and 9. It will return different values every time you run the code.

console.log(Math.floor(Math.random() * 6)); // It will return a random number between 0 and 6. It will return different values every time you run the code.

// Math.floor(Math.random() * Total number of outcomes) + Minimum number of outcomes

// 15 - 25

console.log(Math.floor(Math.random() * 11) + 15); // It will return a random number between 15 and 25. It will return different values every time you run the code.

// IMPORTANT FORMULA : Math.floor(Math.random() * (max - min + 1)) + min; // It will return a random number between min and max. It will return different values every time you run the code.
let max = 9999
let min = 1000

Math.floor(Math.random() * (max - min + 1)) + min; // It will return a random number between min and max. It will return different values every time you run the code.


// MYTH : GENERATION OF OTP --> 4 DIGIT: 1000-9999

console.log(Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000); // It will return a random number between 1000 and 9999. It will return different values every time you run the code.

// WHY MATH.RANDOM DOESN'T GENERATE RANDOM NUMBER


