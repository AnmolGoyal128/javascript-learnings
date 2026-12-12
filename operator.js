// Operators
// Arithmetic Operators

console.log(2+ 5);
console.log(2-5);
console.log(2*5);
console.log(5/2);
console.log(7%2);
console.log(5**2);

// Assignment Operators
let x = 23;
let y = 10;

x = x + y;
y = x * y;
x += y;
y += x;
y%= 2;

x += 5; // x = x + 5
y -= 2; // y = y - 2

console.log(x);
console.log(y);

// Comparison Operators
console.log(5 == "5"); // true
// It raturn me true as it converts the string to number and then compares the value

console.log(5 == 10); // false

let p = 5;
let q = "5";
// means both value and datatype is same
// Strict equality operator
console.log(q === p); // false 
// Strict inequality operator
console.log(5 !== 5); // false
console.log(5 !== 10); // true
console.log(5 === 5); // true
console.log(5 != 10); // true
console.log(5 !== 5); // false
console.log(5 > 2); // true
console.log(5 < 2); // false
console.log(5 >= 2); // true
console.log(5 <= 2); // false

// Type casting
console.log(5 + "5");
let a = 5;
let b = Number("5");
console.log(typeof a);
console.log(typeof b);
console.log(a + b);

let d = "121ac";
let e = Number(d);
console.log(typeof e); // its type is number but its value is NaN
console.log(e); // NaN --> Not a Number

// Number to String
let f = 5;
let g = String(f);
console.log(typeof g);

// Boolean to number
let h = true;
let i = Number(h);
console.log(i); // 1

console.log(5 + true); // 6
console.log(5 + false); // 5

// ECMA SCRIPT MADE THE RULES FOR TYPE CASTING
// DIFFERENT BROWSER IMPLEMENTS THEM ACCOUDINGLY BUT RESSULT MUST BE SAME
console.log(typeof (5 + null)); // number
console.log(typeof (5 + undefined)); // number
console.log(null); // 0
console.log(undefined); // NaN
console.log(5 + null); // 5
console.log(5 + undefined); // NaN

console.log(String(true)); // "true"
console.log(String(false)); // "false"
console.log(String(null)); // "null"
console.log(String(undefined)); // "undefined"

console.log(Boolean(5)); // true
console.log(Boolean(0));// false
console.log(Boolean("")); // false
console.log(Boolean(" ")); // true
console.log(Boolean([])); // true
console.log(Boolean({})); // true

console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false
console.log(Boolean("Hello")); // true

// CHALLANGE IN CONMPUTER SCIENCE IS TO MAKE THE RULES FOR TYPE CASTING AND IMPLEMENT THEM IN DIFFERENT BROWSERS ACCORDINGLY

let j = 0.1;
let k = 0.2;

let m = j + k;
console.log(m);


// Some Important Things

// 1. null is loosely equal to undefined only

console.log(null == undefined); // true
console.log(null === undefined); // false
console.log(null == 0); //false

// >, <, >=, <= (null --> number, undefined --> NaN)
console.log(null == 0); // false
console.log(null<=0); // true
console.log(null > 0); // false
console.log(null < 0); // false
console.log(null>=undefined); //false
console.log(undefined>= 0); //false

console.log("Rohit" > "Aditya"); // true 82>77 there ascii value of R and A
console.log("Rohit">"Rahul"); 
console.log("Rohit">"aditya");

console.log(10>="10");
console.log(10>=true);
// Ek koi type ko compare karna hai, agar usko muje compare karna hai dusre type se
// Dono number se compare honge

console.log(null>=""); // true
console.log(null>0); //false

// INTERESTING THING
 console.log(NaN == NaN); // false


 // Logical Opeators

 // && , ||

 console.log(true && true); // true
 console.log(true && false); // false
 console.log(false && false); // false
 console.log(false && true); // false

 console.log(true || true);
 console.log(true || false);
 console.log(false|| false);
 console.log(false|| true);
 
 let l = "ROhit"; // true as it is true then secend output is my answer
 let n = "Mohit"; // true
 let c = l&&b;
 console.log(c);

 // if first condition is false then it give me false as it retur me the value of false

 let o = ""; 
 let a9 = "Mohit"; // true
 let b9 = o&&a9;
 console.log(b9);

 // && if first value is false then it will raturn first valure itself
 // && if first value is true then it will return second value in output

 // || or

 // if first is trur the it will return first value itself
 // if first value is false it will return second value

 console.log(true || true);
 console.log(true || false);
 console.log(false|| false);
 console.log(false|| true);

 // !=
 console.log(4!= 5); // true
 console.log(5!=5); // false


 // HOMEWORK
 
 // AND: &, | or

 console.log(2&3);