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

// FOr of loop on object by indirect way
// for in loop do some problems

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
