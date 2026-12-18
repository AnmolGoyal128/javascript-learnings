// OBJECT IN DETAIL
// Object --> Structure Key value pair
const user = {
    name: "Anmol",
    age: 20,
    email: "goyal@gmail.com",
    amount: 9800,
    "home address": "Delhi"
}
console.log(user);
console.log(typeof user);

// accesing Values
console.log(user.age);

// Adding values

user.aadhar = 1234;
console.log(user);
user.amount = 50000
console.log(user);

// Delete
delete user.email;
console.log(user);

// How Key is stored 
// "name" : "Rohit"

// Proof
console.log(user["name"]); 
console.log(user["age"]);

// How to create key with space
console.log(user["home address"])

const user2 = user;
user2.age = 90;

console.log(user);
console.log(user2);

// How to get only key and values
// VERY VERY IMPORTANT
console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));

for(let keys in user){
    console.log(keys, user[keys]);
    //console.log(keys, user.keys); --> It will going to find "keys" in user
}

// Very bad way of doing this
// const name = user.name;
// const age = user.age;

//console.log(name, age);

// Insted we use
// Destructing of Object

const {name:UserName, age:UserAge, amount:Amount} = user;

console.log(UserName, UserAge, Amount);

const arr = [10, 20, 30, 40];

const [first, second] = arr;

console.log(first, second);

// FOr of loop on object by indirect way --> Array ke upar laga sakte hai
// for in loop do some problems --> Discussed later

const tempArray = Object.keys(user);
console.log(tempArray);
for (let keys of tempArray){
    console.log(keys);
}

for (let values of Object.values(user)){
    console.log(values);
}

console.log(Object.entries(user));
// [
//   [ 'name', 'Anmol' ],
//   [ 'age', 90 ],
//   [ 'amount', 50000 ],
//   [ 'home address', 'Delhi' ],
//   [ 'aadhar', 1234 ]
// ]

for (let entry of Object.entries(user)){
    console.log(entry);
}

for( let [keys, values] of Object.entries(user)){
    console.log(keys, values)
}

// Object ke andar function --> Method

const user4 = {
    name: "Anmol",
    age:20,
    email:"@gmail.com",
    amount: 1234567,
    greeting: function(){
        console.log("I am learning JavaScript");
        return 30;
    }

}
const va = user4.greeting();
console.log(va);

const user5 = {
    name: "Anmol",
    age:20,
    email:"@gmail.com",
    amount: 1234567,
    greeting: function(){
        // WE generally not use this way
        console.log(`I am learning JavaScript ${user5.name}`);

        // We use this way
        console.log(`I am learning JavaScript ${this.name}`);

        return 30;
    }
}

// Problems
const user6 = {
    name:"mohan",
    account:201
}

user6.greeting = user5.greeting;
//console.log(user6);
// If it is written user5.name thin it print Anmol
// If it is written this.name then it will print Mohan as mohan call thia function
user6.greeting();

const val = user5.greeting();
console.log(val);

// Nested Object
// Objet ke andar Object
const user7 = {
    name: "Anmol",
    age:20,
    email:"@gmail.com",
    amount: 1234567,
    address:{
        city:"Kolkata",
        state:"West Bengal"
    }
}

console.log(user7.address.city);
console.log(user7.address);

// THey will use the same object
const user8 = user7;

// If we want independent copy of all the object then we use

const user9 = {...user7};
user9.name = "Mohan";

console.log(user9);
console.log(user7);

// CATCH -->
// HOLLOW COPY
// THis Causes changes in user7 and user9 as it handles only one level.
// It doesnot handles nested vale
user9.address.city = "Dwarka";
console.log(user7);
console.log(user9);

// How to creste complete copy
// DEEP COPY
// It Create complete copy of complete Nested Object
// It also Handles Nested Wale
// Homework : Limitations of structuredClone
const user11 = structuredClone(user7);
user11.address.city = "Rohtak";
console.log(user7);
console.log(user11);

// KEY : String || Symbol

// Symbol

const sym = Symbol("id");



const user12 = {
    name:"Rohan",
    age:20,
    0:100, // It is stord as "0":100,
    2:"Mohan", // It is also stored as "2":"Mohan"
    [sym]:"Hello Ji"
}


console.log(user12[0]);
console.log(user12[2]);
console.log(user12[sym]);

// How Internally Array Is created
// Array is stored as Object
const arr14 = [10,11,22,33,44];

// {
//     0:10,
//     1:11,
//     2:22,
//     3:33,
//     4:44
// }

// HOW OBJECT IS STORED IN THE MEMORY 