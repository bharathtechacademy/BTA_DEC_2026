//Syntax to store the data in JavaScript 

//Syntax : Declaration Variable = Data ;

//Based on the nature of the data we are going to store within JavaScript, we can divide the data types into two different categories. 

//1. Primitive data types => Immutable data types (We cannot change the original value. )
//2. Non-primitive data types => Mutable data types (We can change the original value. )

// //Immutable data types 
// let a = 10;
// a+10;
// console.log(a);

// //Mutable data types
// let empData = {
//     "name" : "Bharath",
//     "empid" : 1234
// }

// empData.age = 35;
// console.log(empData);


//1. Primitive data types => Immutable data types (We cannot change the original value. )

//number  => Number is a data type in JavaScript that can store numbers with decimals and without decimals. 
//Whenever we are going to store numerical data, we must store it without any quotations. 
let num1 = 10; //without decimals
let num2 = 10.25; //with decimals

console.log(num1);
console.log(typeof num1);

console.log(num2);
console.log(typeof num2);


//string => String is a data type that can store a collection of characters or text values. 
//String values must be stored in quotations: either single quotes, double quotes, or backticks. 

let firstName = 'Sarath';
let lastName = "Reddy";
let role = "Senior 'Quality' Engineer";

console.log(firstName);
console.log(typeof firstName);
console.log(lastName);
console.log(typeof lastName);

//Backticks will be used to store a dynamic string. 

//without backtics
console.log('Employee first name is ' + firstName + ', employee last name is ' + lastName + ', and the employee role is ' + role);

//with backtics
console.log(`Employee first name is ${firstName}, employee last name is ${lastName}, and the employee role is ${role}`);

//boolean => Boolean data type represents the result of a condition in the form of true or false. 
let result = 10 > 5;
console.log(result);
console.log(typeof result);

//undefined : `undefined` represents a variable that has been declared but not assigned to any value yet. 
let empAge;
console.log(empAge);

//null : `null` represents a variable that has been declared and assigned to a `null` value intentionally. 
let empSalary = 10000;
console.log(empSalary + 10000);//using
console.log(empSalary);
empSalary = null;//assigning
console.log(empSalary);

//Symbol : 
// Symbol is a data type that can help us to maintain a unique hidden identifier inside the object. 
let countryOfOrigin = Symbol();
let productInfo = {
    "productId": 1234,
    "productName": "Laptop",
    "productPrice": 100000,
    [countryOfOrigin]: "China",
    "countryOfOrigin": "India"
}

console.log(productInfo);
console.log(productInfo.countryOfOrigin);
console.log(productInfo[countryOfOrigin]);

//2. Non-primitive data types => Mutable data types (We can change the original value. )

//Object : Object is a data type that represents a collection of key-value pairs stored together. 
//An object can hold different types of data together at one place. 

//before object
let empId = 1234;
let empName = "Bharath";
let visStatus = true;

//object 
let empData = {
    "empId": 1234,
    "empName": "Bharath",
    "visStatus": true,
    "address": {
        "street": "123 Main St",
        "city": "Hyderabad",
        "state": "Telangana",
        "zip": 500001
    }
}

//Accessing complete object 
console.log(empData);

//Accessing employee name alone 
console.log(empData.empName);
console.log(empData["empName"]);

//Accessing the employee city 
console.log(empData.address.city);
console.log(empData["address"]["city"]);


//Array : Array is a data type that can represent a collection of values stored together. 

//Before Array
let fruit1 = "Apple";
let fruit2 = "Banana";
let fruit3 = "Orange";

let price1 = 200;
let price2 = 100;
let price3 = 150;

//After Array

let fruits = ["Apple", "Banana", "Orange "];
let prices = [200, 100, 150];
let fruitsAndPrices = ["Apple", 200, "Banana", 100, "Orange ", 150];

//Accessing the values from the array 
console.log(fruits);
console.log(fruits[0]);
console.log(prices[1]);
console.log(fruitsAndPrices[3]);

//2D Array : Array of multiple arrays together 

let appleData = ["Apple", 200];
let bananaData = ["Banana", 100];
let orangeData = ["Orange", 150];

let fruitsAndPrices2D = [["Apple", 200], ["Banana", 100], ["Orange", 150]];

//Fruit name: banana, and fruit price: 100. If I want to access from a 2D array 
console.log(fruitsAndPrices2D[1][0]); //banana 
console.log(fruitsAndPrices2D[1][1]); //100

//Function => A function is nothing but a block of code or a collection of statements written together to complete a specific task. 

// Steps to create a function 

//1. Identify the duplicate code and separate the same from the actual program. 
//2. Copy the duplicate code and add the same inside the block. 
//3. Update unique name along with the keyword `function` to each and every block. 

//Function with return type 
function getBalance() {
    console.log("Navigate to the account balance page");
    let accountBalance = 100000;
    return accountBalance; //It will copy the local variable value to the function variable. 
}

//Function with parameters and without a return type 
function launchBrowserAndLogin(browserName) {
    console.log(`Launch the ${browserName} Browser`);
    console.log("Enter the URL: https://www.qa.icici.com/");
    console.log("Enter the username as 'Bharath' and password as 'Bharath@123'");
    console.log("Click on the login button");
}

//Function without parameters and without return type
function logoutAndCloseBrowser() {
    console.log("Logout from the application");
    console.log("Close the browser");
}

//Function that should return account name, account balance, and account status 
function getAccountInfo() {
    console.log("Navigate to the account balance page");
    let accountInfo = ["Savings Account", 100000, true];
    return accountInfo; //It will copy the local variable value to the function variable. 
}


//ES6 Data Types

//Set => Set represents a collection of unique values. 
//Map => A map represents a collection of key-value pairs. 
//Date => Date represents a specific point in time. 

//Set => Set represents a collection of unique values. 

//Before Set
let empIds = [1234, 1235, 1234, 1237];
console.log(empIds);
console.log(empIds[1]);

//After Set
let empIdSet = new Set(); //Initially, an empty set will be created. 
empIdSet.add(1234);
empIdSet.add(1235);
empIdSet.add(1234);
empIdSet.add(1237);
console.log(empIdSet);


//Map => A map represents a collection of key-value pairs. 

//Before Map
let empInfo = {
    "empId": 1234,
    "empName": "Bharath",
    "visStatus": true
}
console.log(empInfo);

//After Map
let empMap = new Map();
empMap.set("empId", 1234);
empMap.set("empName", "Bharath");
empMap.set("visStatus", true);
console.log(empMap);


//Date => Date represents a specific point in time. 
let currentDate = new Date();

//Get current date. 
let date = currentDate.getDate();
console.log(date);

//Get current month. 
let month = currentDate.getMonth(); //0 - 11
console.log(month + 1);

//Get current year. 
let year = currentDate.getFullYear();
console.log(year);

//Get current hours.
let hours = currentDate.getHours();
console.log(hours);

//Get current minutes.
let minutes = currentDate.getMinutes();
console.log(minutes);

//Get current seconds.
let seconds = currentDate.getSeconds();
console.log(seconds);