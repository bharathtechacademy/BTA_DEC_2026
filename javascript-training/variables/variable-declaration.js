//Syntax to store the data in JavaScript 

// declaration varaible = data ;

// Declaration in JavaScript 

//In JavaScript, variable declaration is going to specify the nature of the data. 

// In JavaScript, we can declare the variables by using three different keywords. 

//1. var/empty => `var` will be used to store the data, which can be changed any time. (old) (We should avoid in the latest JavaScript versions. )

//2. let => `let` will be used to store the data, which can be changed any time. 
//3. const => `const` will be used to store the data that cannot be changed later. 


//These three keywords can be differentiated in four different ways. 

//1. Initialization 
//2. Reassignment 
//3. Redeclaration 
//4. Scope of the data 



//1. Initialization  => Initialization is all about adding the value at the time of declaration. 

var a; //It is not mandatory to initialize the variable when we are going to declare with `var`. 
let b; //It is not mandatory to initialize the variable when we are going to declare it with `let`. 
const pi = 3.14; //It is mandatory to initialize the variable when we are going to declare it with `const`. 

//2. Re-assignment  => Modify the original value. 
a = 20; //We can always modify the original value when we are going to declare with `var`. 
b = 30; //We can always modify the original value when we are going to declare with `let`. 
//pi = 3.15; //We cannot modify the original value when we are going to declare with a `const`. 

console.log(a);
console.log(b);
console.log(pi);

//3. Redeclaration => Declaring the same variable once again to store different data 
var a = "Bharath Reddy";
// let b = "Hyderabad";
// const pi = "Great restaurant in Hyderabad"; 

console.log(a);

//4. Scope of the data  =>  Once we are going to store the data, where can we access the data? 

//let and const will act like a block scope. 
//but var, is not block scoped

{
    var x = 10;
    let y = 100;
    const z = 1000;
    // console.log(x);
    // console.log(y);
    // console.log(z);
}

console.log(x); //`var` is not a block-scoped variable. 
console.log(y); //'let' is a block scope. 
console.log(z); //`const` is a block scope again. 

