// Arrays in javaScript

// Array is not acctualy an array it is an object in javaScript
// WHY?


// let marks = 100;

// for(i = 0; i< 100; i++){
//     marks += 100
//     console.log(marks);
// }
// console.log(marks);

let marks1 = 100;
let marks2 = 200;
let marks3 = 300;
let marks4 = 400; 

let marks = [100, 200, 300, 400]; // array

console.log(marks);
console.log(marks.length);

// Heterogeneours type data is allowed

let arr = [100, 30, "Rohit", true];
console.log(arr);

// Accesingg element in array

console.log(arr[0]);

// Changing values in arrays
// Mutable
arr[0] = 229;
console.log(arr[0]);
console.log(arr);

// push --> Adding elements in last
arr.push(34);
arr.push("Anmol");

console.log(arr);

// pop: Deleting element from end

arr.pop();
console.log(arr);

// Starting add kar saakta hu, delete the elemnt at first place

arr.unshift(100);
arr.unshift(89);
console.log(arr);

// delete kar sakta hu
arr.shift();
console.log(arr);

// it is advined nott to use shift and unsift operations as it reduces the performance of our system

let arrr = [10, 20, 30, 50, 90, 11];

for(let i = 0; i<arrr.length; i++){
    console.log(arrr[i]);
}
console.log(arrr);

// for of loop
for (let num of arrr){
    console.log(num);
}

let arr2 = arrr;

arr2.push(100);
console.log(arrr) // They copy by reference so vallue will alsoo change in arrr

const arr3 = [11, 22, 33, 44];
// arr3 = [19, 64, 39, 64]; // Shows me error as it is writteen as constant we can't directly chnage the entire array but we can change the values inside the array
arr3[0] = 99;


console.log(arr3);

// OBJECT (NON PREMITIVE) --> COPPY BY REFERENCE
// PREMITIVE : COPY BY VALUE

const arr4 = [11, 22, 33, 44];
// slice --> It will not change the original array it will create a new array
const arr5 = arr4.slice(1, 3);
console.log(arr4);
console.log(arr5);

// trim original array and create a new array
// splice --> It will change the original array and create a new array
const arr6 = arr4.splice(1, 3);
console.log(arr6);
console.log(arr4);

arr4.splice(1, 0, 99, 100); // It will add the values at index 1 and delete 0 elements
console.log(arr4);

// Spred operator
const arr7 = [1, 2, 3, 4, 5];

const arr9 = [6, 7, 8, 9, 10];

arr7.push(arr9);
const arr11 = arr7.concat(arr9); // Returns a new array and does not change the original array
const arr12 = arr7.concat(arr9, arr11);// Returns a new array and does not change the original array

const arr13 = [arr7, arr9]; // Returns a new array and does not change the original array
console.log(arr13);

console.log(arr11);

const arr10 = [...arr7, ...arr9]; // returns a array of individual elements of arr7 and arr9 and does not change the original array

console.log(arr10);

const arr8 = [...arr7];

console.log(arr8);

const names = ["Rohit", "Anmol", "Rohit", "Anmol", "Rohit", "Anmol"];
console.log(names.toString());
console.log(names.join(" "));

// Simple Searching in array
const arr14 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(arr14.indexOf(5)); // Returns the index of the first occurrence of the specified value, or -1 if not found
console.log(arr14.indexOf(10)); // Returns -1 as 10 is not present in the array

console.log(names.indexOf("Anmol")); // Returns the index of the first occurrence of the specified value, or -1 if not found
console.log(names.lastIndexOf("Anmol")); // Returns the index of the last occurrence of the specified value, or -1 if not found

console.log(names.includes("Anmol")); // Returns true if the specified value is found in the array, otherwise false


// Advance Array methods: Sorting, Flattening, and Deleting

// Sorting

const names1 = ["Aloce", "ROhit", "Mohit", "anmol"]
names1.sort() // Sort in alphabatical oredr like dictioanary but also use ASCII table
console.log(names1);
// anmol is at last on the basis of there ASCII value

// reverse
names1.reverse();
console.log(names1);

// decending
names1.sort();
names1.reverse();

console.log(names1);

const a = [101, 90, 80, 32, 91];
a.sort(); // It sort character by character on the basis of ASCII table
// It see that array as ["101", "90", "80", "32", "91"]

// It sort on the basis of ASCII table because an array can contain any data type

console.log(a);

const b = ["Rohit", true, 23, 78, 91, "Mohit", 10101];
b.sort();
console.log(b)

// I wnat to sort actually sort

const c = [10, 20, 30, 40, 50, 11, 22, 80, 79];

c.sort((d, e) => d-e);

console.log(c);

// -ve : pehle d aayega fr e aayega
// +ve : e aayega fr d aayega

// Acesnding
c.sort((d, e) => e-d);
console.log(c);

// Flattening the array

const arr18 = [10, 30, 50, [90, 748, 98, [90,356, 78, 23], 99], 90];
console.log(arr18);
console.log(arr18[3]);
console.log(arr18[3][1]);
console.log(arr18[3][3][1]);

const h = arr18.flat(); // It only flat array at only one level
console.log(h);

const j = arr18.flat(2); // It flat array at 2 levels
console.log(j);

const k = arr18.flat(Infinity); // It flat complete array at once
console.log(k);

// WHY ARRAY IS NOT ARRAY IN JAVASCRIPT

//1 contain same data type
let arr19 = [10, 30, "rohit", true];

// 2 Contiguous memeory allocation
// base_address + index * size of data --> 1000+2*4 = 1008

// [10, "Rohit", 50, true]
//1000   1008    1013    1021 --> Not COntiguous memory allocation
// No formula is possible as base Address is same but size of data is alwaya different
// if we modyfy the data all its address changes

// It is arranged as object

arr19.name = "Mohan"
console.log(arr19["0"]); // IMPORTANT
console.log(arr19);