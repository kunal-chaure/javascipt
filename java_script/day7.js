/*                                            function                                      */

// function hello(){
    // console.log(`coder army`);
    // return 0;// it will return undefined if we don't return anything
// }

// console.log(hello());
// hello();

// function sum(num1, num2,num3=0,num4=0){// num3 and num4 are optional parameters with default value 0
    // const sum = num1 + num2 + num3 + num4;
    // console.log(sum);
// }
// sum(10, 20); // 30
// sum(100, 200);//we can call function multiple times with different arguments
// sum(5,15,25);//it will igore fourth argument
// sum(1,2,3,4);

// console.log(hello());

// rest operator
// function sum(...num){ 
//    let sum = 0;
//    for (let i of num){
//     sum += i;
//    }
//    console.log(sum);
// }
// sum(10, 20);
// sum(100, 200);
// sum(5,15,25); 
// sum(1,2,3,4);

// difference between spread and rest operator

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6]; 
// // spread operator
// const combinedArr = [...arr1, ...arr2]; // it will combine both arrays
// console.log(combinedArr); 
// rest operator
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6]; 

// const [first, ...rest] = arr1; // it will extract first element and rest of the elements will be stored in rest array
// console.log(first, rest);

// second way to create function
// const addnum =function (num1, num2){
//     return num1 + num2;
// }
// console.log(addnum(10, 20));

// third way to create function (arrow function)
// const addnum = ( num1,num2)=>{
//     // console.log(`arrow function`);
//     return num1 + num2;
// }

// console.log(addnum(10, 20));

// const addnum = ( num1,num2)=> num1 + num2; // if there is only one line of code we can omit the curly braces and return keyword
// const squarenum = num => num*num;
// console.log(squarenum(6))
// console.log(addnum(10, 20));

// const name =()=> ({name:'kunal',age :true})
// console.log()

//iife 
// (function note(){
//     console.log(`hi hello`);

// })();
// (()=>{
//     console.log(`this is the end hold your..`);
// })();


//call back function
// function thi(){
//     console.log('happy diwali');
// }
// function he(callback){
//     console.log('din din diwali ..');
//     callback();
// }
// thi(he);

// function google(){
//     console.log('how are you');
// }
// function good(callback){
//     console.log('i am fine');
//     callback();
    
// }
// google(good);






