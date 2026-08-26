/* prototype and class in javascript */

// const obj = {
//     name: "kunal",
//     age: 20,
//     id : 101,
//     getinfo : function(){
//         console.log('hello sir ')
//     }
// };

// console.log(obj);
// obj.getinfo();

// console.log(obj.hasOwnProperty('id'));

// const obj2 = {
//     value : 10,
// }

// obj2.__proto__ = obj;
// console.log(obj2.name);

//classes in javascript

// const obj = {
//     name: "kunal",
//     age: 20,
//     id : 101,
//     getinfo : function(){
//         console.log(`hello ${this.name}`)
//     }
// };

// console.log(obj.getinfo());
// const obj1 = {
//     name: "anil",
//     age: 23,
//     id : 101,
//     getinfo : function(){
//         console.log(`hello ${this.name}`)
//     }
// };

// console.log(obj1.getinfo());
// const obj2 = {
//     name: "sharvin",
//     age: 22,
//     id : 101,
//     getinfo : function(){
//         console.log(`hello ${this.name}`)
//     }
// };

// console.log(obj2.getinfo());
//code repetition is there so we use classes and we must follow dry principal do not repeate your self 

// class Person {
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     sayhi(){
//         console.log(`hello ${this.name}`);
//     }
// }

// const person1= new Person("kunal",20);
// console.log(person1);
// console.log(person1.name);

// class customer extends Person{

//     constructor(name,age,account,balance){
//         super(name,age);
//         this.account = account;
//         this.balance = balance;
//     }
//     checkbalance(){
//         return this.balance;
//     }
// }

// const a1 = new customer("kunal",20,101,53901000);
// // console.log(a1);
// console.log(a1.checkbalance());

const obj ={
    name : "kunal", 
    age : 20
}
const obj2 = Object.create(obj);
obj2.id = 101;
// console.log(obj2.name);
console.log(obj2.id);

// syntax of class some color in comment 
//TODO: SSOSS
// ! IMPORTANT (red)
// * highlight (yellow)
// ? question (blue)
// TODO: task (orange)
// kunal chaure you can do it i am having turst on you 
// //  stric 