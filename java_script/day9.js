/*                      Scope and closure,    HOF (higher order function)                               */
// there are three types of scope
//1. global scope
//2. functional scope
//3. block scope
// let a = 20;// global scope
// const b = 30; //this is in now global scope any one can acsess this throught code

// console.log(a); 
// if(true){
//     let a = 100; // we can acsees only in block no out side block
//     console.log(a); 
//     var shw = (1);
// }
// console.log(shw); //var can be acsess out side the block only not funt..ok
//  console.log(a); can not acsess only in block {}this is its block        ok!

// const asd = function(){// functional scope
// console.log(a);
// const aa = 10;
// console.log(aa);// we can acsess inside its function 
// }
// console.log(aa);// we can not access outside the function because it can acses in only functional scope
// asd();
 
// let global = 10;

// function good(){

//     let global = 100;

//     function best(){
//     console.log(global);
//     }

//     best();
// }
// good();


// function greet(){
//     // let a = 0// out side value
//     function meet(){
//         // console.log('this is the string');
//         a++;
//         return a;//this is closure closure holds value of its out side scope even after executing the code 

//     }
//     return meet;
// }
// const a = greet();
// console.log(a());
// console.log(a());
// console.log(a());

// Higher order function

// function one(value){

//     return function two(num){
//         return num*value;
//     }
    
// }

// const n = one(20)(5);
// console.log(n);

// bank system
function createBankAccount(){
    let balance = 500; // Initial balance of the account, private variable

    return {
        // Method to deposit money into the account
        deposit: function(amount){
            // Only allow positive numbers to be deposited
            if(typeof amount === "number" && amount > 0){
                balance += amount; // Add the amount to the current balance
                return balance;    // Return updated balance
            }
        },

        // Method to withdraw money from the account
        withdraw: function(amount){
            // Only allow positive numbers and check if balance is sufficient
            if(typeof amount === "number" && amount > 0 && balance >= amount){
                balance -= amount; // Subtract the amount from the current balance
                return balance;    // Return updated balance
            }
        },

        // Method to check the current balance
        getBalance: function(){
            return balance; // Return current balance without modifying it
        }
    }
}

// Creating a new bank account for a customer
const customer = createBankAccount();

// Deposit 2,000,000 into the account and print updated balance
console.log(customer.deposit(2000000)); // Output: 2000500


























