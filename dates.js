// Dates Object

const now = new Date();
console.log(now); // It shows me gime of UTC --> Universal Time coordinate

// Our time --> UTC + 5:30 hr

// My device time

console.log(now.toString());

// How this code KNow what my time is in my device
// How i do that

// It retrive time from my device
// JavaScript Dont have any acees of my device
// But how it acces my device time

console.log(now.toDateString());
console.log(now.toLocaleDateString());
console.log(now.toLocaleString());
console.log(now.getDate());
console.log(now.getDay());
console.log(now.getMinutes());
console.log(now.getDay()); // 1 base index , it starts from 1
console.log(now.getMonth()); // It starts month from 0


// days: Mon-tue(1 based)
// Month: 0 base
// year, month, date, hour, minute, second, millisecond
const now1 = new Date(2026, 11, 20, 8 ,13, 129);
console.log(now1); // It return me on the bases of UTC time
// Biggest Inconsistecty on date
console.log(now1.toString());


const now2 = Date.now(); // It generate me value in milliSecond

const dates2 = new Date(now2);

const dates = new Date(0);

const dates3 = new Date(-123456789); // It sows the ime after reducing this time

console.log(dates.toString()); // This millisecond count started at

console.log(dates2.toString());

console.log(dates2);

console.log(now2); 

// UTC time is same for all over the world --> Universal time

// So we send Universal time to the server as it is same for all over the world

console.log(dates3);

console.log(now2);