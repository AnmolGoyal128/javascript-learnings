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
// arr3 = [19, 64, 39, 64]; // Shows me error as it is writteen as constant

console.log(arr3);

// OBJECT (NON PREMITIVE) --> COPPY BY REFERENCE
// PREMITIVE : COPY BY VALUE

