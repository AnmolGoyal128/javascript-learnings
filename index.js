console.log("Hello, World!");

let name = "Anmol"
let age = 20;
age = 30;
// in let variable values can be changed
console.log(name, age);

const account = 1234;
// In const variable values can not changed
// account = 23;
console.log(account);

console.log(a);

// It is an old method and in var variable values can be changed
var a = 10;
console.log(a);
// Difference ??
a = 20;
console.log(a);
// we can declare same variable multiple times
var a = 30;
console.log(a);

// Problems
// var keyword has no respect of scope
 
if(true){
    var b = 30;
}
console.log(b);

// This is called as global scope
var c = 13;
console.log(c);


// this is called as functional scope as it throw error during printing
function fun(){
    var d = 100;
}
// console.log(d);


// it throw error as let keyword supports scope
if(true){
    let e = 23;
}
//console.log(e);


// Data types

// premitive data types --> number, string, boolean, undefined, null, bigint, symbol

// Non Premitive data types -- > array, object, function

// number -- > takes 8 byte
let g = 10; 
let f = 12.345;
console.log(g, f);
console.log(typeof g);

// string
let h = "I am learning java script";
let i = "Anmol";
console.log(h, i);
console.log(typeof h);

// boolean

let login = true;
let j = false;
console.log(login, j);
console.log(typeof login);

// undefined --> Unintentional

// only declare not defined
// by default with aut define it is undefined datatype
let user;
// provid error
// rule for const:-> if you are declareing me then you have to also define me
const p = 40;
console.log(p);
console.log(user);

console.log(typeof user);

// null --> Simply means i dont want any value in the variable --> Intentioal

let weather = null;

console.log(weather);
console.log(typeof weather); // --> It's type is object it is an bug

// let weather2 = current_weather("Dwarka")
// 25

// null --> Currently not working 

// undefined -- > Doesnot exist in the data base


// bigint --> Means Bit integer that not fit in 8 byte

let num = 1212343456789023456789123n;
console.log(num);
console.log(typeof num);

// symbol
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1);
console.log(id2);

console.log(id2 == id1);
console.log(typeof id1);

// Non Premitive Data Types
// array, object, function

// array

let arr = [10, 20, "Anmol", true];

console.log(arr);
console.log(typeof arr); //--> It's types is object

// object --> KEy value pair that provide significant meaning
// Anmol 12345678 19 gen

let abj = {
    name:"Anmol",
    account:1234,
    age:19,
    category:"gen"
}
console.log(typeof abj); //--> it is type of object

//console.log(obj);

// function
// We can also store function in an variable

let s = function add(){
    console.log("Hello");
}

console.log(s);
// call
s();
//add(); 
console.log(typeof s); // --> it is also type of object


// Primitive data type is immutable --> means they cannot be change

let name1 = "Anmol";
name1[0] = "M" // --> it doesn't change anything as it is immutable datatype

//name1 = "Rahul";
console.log(name1);


let a9 = 10;
let b9 = a9;
b9 = 20
console.log(a9, b9);

// Non Premitive data type --> Mutable

let arr3 = [10, 20, 30, 40]
arr3.push(90);
arr3[0] = 70;
console.log(arr3);

let obje = {
    name2:"Anmol",
    age:20
}

let boje2 = {
    name4:"Monahn",
    age:20
}

let bo2 = boje2;
bo2.name4 = "Rohan";

console.log(boje2);

obje.name2 = "Rahul";

console.log(obje);
