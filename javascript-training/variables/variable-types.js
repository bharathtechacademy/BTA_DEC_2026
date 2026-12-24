//Syntax to store the data in JavaScript 
// declaration variable = data ;

//A variable is all about the name of the memory location where we are going to store the data. 

//In JavaScript, variables are divided into two different categories. 

//1. Local variables => The variables declared inside the block (so that it can be accessed only inside that particular block )
//2. Global variables => The variables declared outside of the block , We can use these variables throughout the program wherever we want. 


let empName = "Bharath"; //Global Variable

{
    let empAge = 35; //Local Variable
    console.log(empName); //Access a global variable inside the block. 
    console.log(empAge); // We can access a local variable inside the block. 
}



console.log(empName); //Access a global variable outside the block. 
console.log(empAge); //We cannot access a local variable outside of the block. 