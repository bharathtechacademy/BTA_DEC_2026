//Function with parameters and without a return type 
function login(browserName,url,username,password) {
    console.log(`Launch the ${browserName} Browser`);
    console.log(`Enter the URL: ${url}`);
    console.log(`Enter the username as '${username}' and password as '${password}'`);
    console.log("Click on the login button");
}

// Test Case 1: verify the home page.
console.log("******************TEST CASE 1: VERIFY THE HOME PAGE******************");

launchBrowserAndLogin("Chrome");
console.log("Verify the home page is displayed or not");
logoutAndCloseBrowser();

// Test Case 2: verify the account balance
console.log("******************TEST CASE 2: VERIFY THE ACCOUNT BALANCE******************");

launchBrowserAndLogin("Edge");
console.log("Verify the home page is displayed");
console.log("Verify the account balance is displayed as " + getBalance ());
logoutAndCloseBrowser();

// Test Case 3: verify the account statement
console.log("******************TEST CASE 3: VERIFY THE ACCOUNT STATEMENT******************");

launchBrowserAndLogin("Firefox");
console.log("Verify the home page is displayed");
console.log("Navigate to the account statement page");
console.log("Verify the account statement is displayed with the following details:");
logoutAndCloseBrowser();



// Steps to create a function 

//1. Identify the duplicate code and separate the same from the actual program. 
//2. Copy the duplicate code and add the same inside the block. 
//3. Update unique name along with the keyword `function` to each and every block. 

//Function with return type 
function getBalance() {
    console.log("Navigate to the account balance page");
    let accountBalance = 100000;//local variable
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
    let accountInfo= ["Savings Account", 100000, true];
    return accountInfo; //It will copy the local variable value to the function variable. 
}


//Function with parameters with return type 
//Log in with admin credentials and get PAN card information. 
function getPanCardInfo(browserName,url,username,password) {
    console.log(`Launch the ${browserName} Browser`);
    console.log(`Enter the URL: ${url}`);
    console.log(`Enter the username as '${username}' and password as '${password}'`);
    console.log("Click on the login button");
    console.log("Navigate to the PAN card information page");
    let panCardInfo = ["Bharath", "ABCDE1234F", "Active"];
    return panCardInfo; //It will copy the local variable value to the function variable. 
}