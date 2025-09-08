//Variables
var n = 5;
console.log(n);

var n = 20; 
console.log(n);

//Data Types
//Primitive Data Types
let num = 10; 
let str = "Hello"; 
let bool = true; 
//Non-Primitive Data Types
let arr = [1, 2, 3]; 
let obj = { name: "John", age: 30 }; 
let func = function() { return "Hello"; }; 

//Operators
//Arethmetic Operators
const sum = 5 + 10;
const difference = 10 - 5;
const product = 5 * 10;
const quotient = 10 / 5;
const remainder = 10 % 3;
console.log(sum, difference, product, quotient, remainder);

//Assignment Operators
let n=10;
n += 5; 
n *= 2;
console.log(n);

//Camparision Operators
console.log(10 > 5);
console.log(10 === "10");
console.log(10 !== 5);
console.log(10 <= 10);          
console.log(10 >= 5);

//Logical Operators
console.log(true && false);
console.log(true || false);
console.log(!true); 

//Bitwise Operators
const res = 5 & 1; 
console.log(res);
const res1 = 5 | 1;

//Ternary Operator
const age = 18;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status);

//Control Flow Statements
//If Statement
const n = 5;

if (n > 0) {
    console.log("The number is positive.");
};

//If-Else Statement
const n = -3;

if (n > 0) {
    console.log("The number is positive.");
} else {
    console.log("The number is not positive.");
};

//If-Else If-Else Statement
const n = 0;

if (n > 0) {            
    console.log("The number is positive.");
} else if (n < 0) {
    console.log("The number is negative.");
} else {

    console.log("The number is zero.");
};

//Switch Statement
const day = 3;
switch (day) {  
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
        break;
};

//Loops
//For Loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}

//While Loop
let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}   

//Do-While Loop
let n = 0;
do {
    console.log(n);
    n++;
} while (n < 5);

//Object
const person = {
    name: "Alice",
    age: 25,
    greet: function() {
        console.log("Hello, " + this.name);
    }
};
console.log(person.name);
person.greet();
person.age = 26;
console.log(person.age);
person.city = "New York";
console.log(person.city);
delete person.age;
console.log(person);    

//Functions
function add(a, b) {
    return a + b;
}
console.log(add(5, 10));
const result = add(20, 30);
console.log(result);
const multiply = function(a, b) {
    return a * b;
};

//Arrays
//1D Array
const array = [1, 2, 3, 4, 5];
console.log(array[0]);
array[1] = 20;
console.log(array); 
array.push(6);
console.log(array);
array.pop();
console.log(array);
console.log(array.length);  
array.forEach(function(element) {
    console.log(element);
});

//2D Array
const matrix = [
    [1, 2, 3],
    [4, 5, 6],      
    [7, 8, 9]
];
console.log(matrix[0][0]);

matrix[1][1] = 50;
console.log(matrix);
matrix.forEach(function(row) {
    row.forEach(function(element) {
        console.log(element);
    });
});

//Array Methods
let a = ["HTML", "CSS", "JS", "React"];
console.log(a.length);

//String

let s1 = 'abcd';
console.log(s1);
let s2 = "abcd";
console.log(s2);

//stringLength
let s = 'JavaScript';
let len = s.length;

console.log("String Length: " + len);


//String Methods
//stringConcat
let str1 = "Hello, ";
let str2 = "World!";
let result1 = str1.concat(str2); 
console.log(result1);

//stringUpperCase
let string = "hello";
let upperStr = str.toUpperCase();
console.log(upperStr);      

//stringLowerCase
let string1 = "HELLO";
let lowerStr = str.toLowerCase();
console.log(lowerStr);  

//stringTrim
let string2 = "   Hello World!   ";
let trimmedStr = string2.trim();
console.log(trimmedStr);

//stringSlice
let string3 = "Hello, World!";
let slicedStr = string3.slice(0, 5); 
console.log(slicedStr);

//stringReplace
let string4 = "Hello, World!";
let replacedStr = string4.replace("World", "JavaScript");
console.log(replacedStr);

//stringSplit
let string5 = "Hello, World!";
let splittedStr = string5.split(", "); 
console.log(splittedStr);       

//stringCharAt
let string6 = "Hello";
let char = string6.charAt(1); 
console.log(char);  

//stringIndexOf
let string7 = "Hello, World!";
let index = string7.indexOf("World"); 
console.log(index); 

//stringIncludes
let string8 = "Hello, World!";
let includes = string8.includes("World"); 
console.log(includes);      

//stringTemplateLiterals
let name = "Alice";
let greeting = `Hello, ${name}!`; 
console.log(greeting);  

//String replaceAll
let string9 = "Hello, World! World!";
let replacedAllStr = string9.replaceAll("World", "JavaScript");
console.log(replacedAllStr);    

//String startsWith
let string10 = "Hello, World!";
let startsWithHello = string10.startsWith("Hello");
console.log(startsWithHello);   

//String endsWith
let string11 = "Hello, World!";
let endsWithWorld = string11.endsWith("World!");
console.log(endsWithWorld);

//String repeat
let string12 = "Hello! ";
let repeatedStr = string12.repeat(3);
console.log(repeatedStr);

//String substring
let string13 = "Hello, World!";
let substringStr = string13.substring(0, 5);
console.log(substringStr);  

//String charCodeAt
let string14 = "Hello";
let charCode = string14.charCodeAt(1); 
console.log(charCode);

//String fromCharCode
let charFromCode = String.fromCharCode(72, 101, 108, 108, 111); 
console.log(charFromCode);

//String padStart
let string15 = "5";
let paddedStartStr = string15.padStart(3, '0'); 
console.log(paddedStartStr);    

//String padEnd
let string16 = "5";
let paddedEndStr = string16.padEnd(3, '0'); 
console.log(paddedEndStr);  

//String match
let string17 = "The rain in SPAIN stays mainly in the plain";
let matches = string17.match(/ain/g); 
console.log(matches);   

//String search
let string18 = "Hello, World!";
let searchIndex = string18.search("World"); 
console.log(searchIndex);

//String localeCompare
let string19 = "apple";
let string20 = "banana";
let comparison = string19.localeCompare(string20); 
console.log(comparison);

//String toString
let num1 = 123;
let strNum = num1.toString(); 
console.log(strNum);    

//String valueOf
let strObj = new String("Hello");
let primitiveStr = strObj.valueOf(); 
console.log(primitiveStr);  

//String toLowerCase
let string21 = "HELLO";
let lowerCaseStr = string21.toLowerCase(); 
console.log(lowerCaseStr);  

//String toUpperCase
let string22 = "hello";
let upperCaseStr = string22.toUpperCase(); 
console.log(upperCaseStr);  




