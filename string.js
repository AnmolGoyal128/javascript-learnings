// String in JavaScript

let str1 = "Anmol";

let str2 = 'Anmol';

let str3 = `Anmol 
is a good boy
`;
const day = 18;

const str4 = `My Birthday is on ${day}th January`;
// this will only happen in backtick(``) and not in single quote('') or double quote("")

console.log(str1 == str2);// it will return true because both str1 and str2 have the same value
console.log(str1 == str3);// it will return true because both str1 and str3 have the same value
console.log(str2 == str3);// it will return true because both str2 and str3 have the same value

console.log(str1, str2, str3); // it will return Anmol Anmol Anmol

console.log(str4); // it will return My Birthday is on 18th January

const str5 = `Hello Anmol Goyal`;
console.log(str5.length); // it will return the length of the string which is 17
// space will also be counted in the length of the string

console.log(str5); // it will return Hello Anmol Goyal

console.log(str5[0]); // it will return H because it is the first character of the string
console.log(str5[1]); // it will return e because it is the second character of the string
console.log(str5[2]); // it will return l because it is the third character of the string
console.log(str5[3]); // it will return l because it is the fourth character of the string

// String is immutable in JavaScript. It means that once a string is created, it cannot be changed. If you try to change a character in a string, it will not work.


str5[2] = "S";
console.log(str5); // it will return Hello Anmol Goyal because the string is immutable and cannot be changed

// uppercase and lowercase in JavaScript

const str6 = "Hello Anmol Goyal";

const b = str6.toUpperCase(); // it will return HELLO ANMOL GOYAL because it will convert all the characters of the string to uppercase
const a = str6.toLowerCase(); // it will return hello anmol goyal because it will convert all the characters of the string to lowercase

console.log(str6); // it will return Hello Anmol Goyal because the string is immutable and cannot be changed. The toUpperCase() and toLowerCase() methods do not change the original string, they return a new string with the changed case.
console.log(str6.toUpperCase()); // it will return HELLO ANMOL GOYAL because it will convert all the characters of the string to uppercase
console.log(str6.toLowerCase()); // it will return hello anmol goyal because it will convert all the characters of the string to lowercase

console.log(b); // it will return HELLO ANMOL GOYAL because it will convert all the characters of the string to uppercase
console.log(a); // it will return hello anmol goyal because it will convert all the characters of the string to lowercase



console.log(str6.indexOf("Anmol")); // it will return 6 because the index of the first character of the string "Anmol" is 6
console.log(str6.lastIndexOf("Anmol")); // it will return 6 because the index of the last character of the string "Anmol" is 6

console.log(str6.indexOf('aol')); // it will return -1 because the index of the first character of the string "aol" is not found in the string "Hello Anmol Goyal"

console.log(str6.indexOf("anm")); // it will return -1 because the index of the first character of the string "anm" is not found in the string "Hello Anmol Goyal"

// includes() method in JavaScript

console.log(str6.includes("Anmol")); // it will return true because the string "Anmol" is found in the string "Hello Anmol Goyal"
console.log(str6.includes("Anmol", 7)); // it will return false because the string "Anmol" is not found in the string "Hello Anmol Goyal" after index 7

// Extracting parts of a string in JavaScript

const str7 = "Hello Anmol Goyal";

console.log(str7.slice(6, 11)); // it will return Anmol because it will extract the characters from index 6 to index 11 (not including index 11)
console.log(str7.slice(6)); // it will return Anmol Goyal because it will extract the characters from index 6 to the end of the string

console.log(str7.substring(6, 11)); // it will return Anmol because it will extract the characters from index 6 to index 11 (not including index 11)
console.log(str7.substring(6)); // it will return Anmol Goyal because it will extract the characters from index 6 to the end of the string

// Negative index in slice() method in JavaScript

console.log(str7.slice(-5)); // it will return Goyal because it will extract the last 5 characters of the string
console.log(str7.slice(-11, -6)); // it will return Anmol because it will extract the characters from index -11 to index -6 (not including index -6)

// substrign() method in JavaScript

console.log(str7.substring(-5)); // it will return Hello Anmol Goyal because the substring() method does not accept negative index. It will treat the negative index as 0 and return the whole string.
console.log(str7.substring(6, 5)); // it will return Anmol because it will extract the characters from index 6 to index 11 (not including index 11)

// Negative index in substring() method in JavaScript

console.log(str7.substring(-5, -1));

// Concatenation of strings in JavaScript

const x = "Anmol";
const y = "Goyal";

const z = x + " " + y; // it will return Anmol Goyal because it will concatenate the two strings with a space in between

console.log(z); // it will return Anmol Goyal because it will concatenate the two strings with a space in between

console.log(24 + "Anmol"); // it will return 24Anmol because it will concatenate the number 24 with the string "Anmol"
console.log("Anmol" + 24 + 10); // it will return Anmol2410 because it will concatenate the string "Anmol" with the number 24 and the number 10

console.log(24 + 10 + "Anmol"); // it will return 34Anmol because it will first add the numbers 24 and 10 and then concatenate the result with the string "Anmol"

console.log(str1.replace("An", "Bo"));
console.log(str1.replaceAll("O", "a"));

// trim() operation in javaScript

const user = "  Rohit   "; // Contains Extra part
console.log(user);
console.log(user.trim()); // trim removes the space at beggining and end

const names = "Rohit, Mohit, Rohan, Anjali, Suraj";

console.log(names.split(",")); // Sprint and give me in array if comma is present

console.log(names.split(" "));

