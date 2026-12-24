// Syntax to store the data in JavaScript 
// Declaration  Variable  = Data ;

//Operators : Operators are all about a set of special characters used in JavaScript to perform different types of operations. 

//Based on the nature of operations that we are going to perform, we have divided these operators into five different categories. 

//1. Arithmetic operators 
//2. Assignment operators 
//3. Comparison operators 
//4. Logical operators
//5. Ternary operator 

//1. Arithmetic operators  => Set of special characters used in mathematical operations 
console.log("**************** Arithmetic operators  ***************");
//+ (Addition )
//- (Subtraction )
//* (Multiplication )
// / (Division )
// % (Modulus ) (Reminder )

//++ (Increment operator: it will increase the value by one. )
//-- (Decrement operator: it will decrease the value by one. )

let a = 10;
let b = 20;

//a++ /a-- : Post-increment or post-decrement => Post-execution of the current line, increase the value or decrease the value. 
//++a/--a : Pre-increment or pre-decrement => Before execution of the current line, increase the value or decrease the value. 
console.log(++a);
console.log(--b);

//2. Assignment operators => Assignment operators are nothing but a set of operators we are going to use to assign a value to the variable. 
console.log("**************** Assignment operators  ***************");
//= 
//+=
//-=
//*=
///=
//%=

let i = 10;
console.log(i);

i += 5;// i = i+5 => i = 10+5 => i = 15
console.log(i);

i -= 10; //i= i-10 => 15-10 => 5
console.log(i);

i *= 5; //i= i*5 => 5*5=> 25
console.log(i);

i /= 5; //i= i/5 => 25/5=> 5
console.log(i);

i %= 5; //i= i%5 => 5%5=> 0
console.log(i);

//3. Comparison operators => Set of special characters used to compare two different values 

//== (Loose equality ) => It will compare only data without considering the data type. 
//=== (Strict equality ) => It will compare data along with the data type also. 
//!=
//!==
//>
//<
//>=
//<=

let x = 10;
let y = "10";
let z = 10;

console.log(x + y); //1010 // + Plus will work like a concatenation symbol. It is going to simply join two different values. 
console.log(x + z); //20 //Here, the plus symbol works like an arithmetic operator. 

console.log(x == y); //true
console.log(x === y); //false

console.log(x != y); //false
console.log(x !== y); //true

console.log(x > 10); //false
console.log(x < 10); //false
console.log(x >= 10);//true

// 4. Logical operators => Set of special characters used to build logic by combining two or more conditions together 
// && (AND) => It will return true only if all conditions are true. 
// || (OR) => It will return true, at least, if any one condition is true. 
// !  (NOT) => It will return the opposite result. 

let p = 10;
let q = 20;
let r = 30;

console.log(p<q && q>r) ; // 10<20 && 20>30 // true AND false = false
console.log(p<q || q>r) ; // 10<20 || 20>30 // true OR false = true
console.log(!(p<q || q>r)) ; // !(10<20 || 20>30) // NOT( true OR false) = NOT (true) = false

//5. ternary operator (?)=> The ternary operator is a special character used to perform a conditional operation. 
//Syntax : let output = (condition) ? value-if-true : value-if-false ;

let age = 37;
let result = (age>=18)? "Eligible" : "Not Eligible" ;
console.log(result);