console.log("Executing line 1");
console.log("Executing line 2");
console.log("Executing line 3");
sumOfNumbers(5,2);
console.log("Executing line 5");
console.log("Executing line 6");
console.log("Executing line 7");
console.log("Executing line 8");
console.log("Executing line 9");
console.log("Executing line 10");

//When to use debugging procedures ?
//Whenever we are going to get any errors or whenever we are going to get any invalid output, we are going to use debugging procedures to fix the program

// What is debugging? 
//Debugging is all about taking control of execution. and executing the program manually by controlling it.


//Step-by-step procedure to begin the debugging 

//1. Add the breakpoints before each and every line where you want to take control of execution. 
//2. We need to run the program in debug mode. 


//Continue (F5) => Continue the auto execution till the next breakpoint. 
//Restart (Cntrl+Shift+F5) => Restart the debugging process from the beginning. 

//Stop (Shift+F5) => Stop the debugging process. 

//Step Over (F10) => Execute the current line and move to the next line. 
//Step Into (F11) => Go inside the step to understand the background logic. 
//Step Out (Shift+F11) => Come out of the internal logic and go back to the main program. 






































function sumOfNumbers(a, b) {
    let c = a + b;
    console.log(c);
}