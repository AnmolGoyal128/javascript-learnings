// numbers
let a = 10;
let b = 100.274950;
let c  = b.toFixed(1);
console.log(a);
console.log(b);
console.log(c);
b.toFixed(1); // it will round the number to 1 decimal place
console.log(b); // It doesnot change anything as it is not assigned to any variable
console.log(b.toFixed(1));
console.log(typeof b.toFixed(1));

console.log(b.toPrecision(4)); // it will round the number to 4 significant digits
console.log(typeof b.toPrecision(4));

console.log(b.toString()); // it will convert the number to string
console.log(typeof b.toString());

// Creation of number in different types

let d = new Number(10); // Why we use new Number() is because it creates a number object instead of a primitive number. This can be useful in certain situations where you need to work with objects rather than primitive values. However, in most cases, it's better to use primitive numbers for performance and simplicity.
// We generally use primitive numbers (like 10, 20, etc.) for most operations in JavaScript. The Number object is rarely needed, but it can be useful when you want to create a number with additional properties or methods.
// The Number object can also be used to create a number from a string representation of a number, like this:
// let num = new Number("123"); // creates a Number object with the value 123
let e = new Number(10.5);
let f = new Number(10.5);
console.log(d);
console.log(e);
console.log(typeof d);
console.log(d);
console.log(typeof d); // object

console.log(e == f); // false because e is 10.5 and f is 10.5 THEY SHOULD HAVE SAME REFERENCE BUT THEY HAVE DIFFERENT REFERENCE SO IT RETURNS FALSE
console.log(d == e); // false because d is 10 and e is 10.5

let obj1 = {
    name: "John",
}
let obj2 = {
    name: "John",
}
console.log(obj1 == obj2); // false because obj1 and obj2 are different objects with the same properties

let obj3 = obj1; // obj3 is a reference to obj1
console.log(obj1 == obj3); // true because obj1 and obj3 are the same object

console.log(Boolean(0)); // false
console.log(Boolean(1)); // true
console.log(Boolean(-1)); // true
console.log(Boolean("")); // false
console.log(Boolean(" ")); // true because it has a space in it
console.log(Boolean("0")); // true because it has a string in it
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false

console.log(Boolean(new Number(0))); // true because new Number(0) is an object and all objects are truthy in JavaScript

// Non Premitive : Reference baes par copy hote hai
// Premitive : Copy by value hote hai

let x = 10;
let y = x;
console.log(x == y); // true because x and y have the same value
console.log(x === y); // true because x and y have the same value and type