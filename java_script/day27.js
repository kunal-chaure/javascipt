/* this keyword, call, apply, bind */ //! very important topic *

// strict mode vs non strict mode


//? this is non strict mode example automatically no need to declare anything
// var name = "Global Name";
// b= 10;
//! b is not given var , let or const but still it works fine in non strict mode
// console.log(name,b)

// function nonstrict(name,name){
//  console.log(name,name);
// }
// nonstrict("kunal","mahesh"); //? it will return mahesh mahesh because in non strict mode last value will be taken

// exmaple of strict mode
// 'use strict'; // it will enforce strict mode
// var name = "Global Name";
//  let b= 10;

// console.log(name,b)

// function strict(name1,name11){
//  console.log(name1,name11);
// }
// strict("kunal","mahesh"); //  it will return mahesh mahesh because in non strict mode last value will be taken

// console.log(global); // node js global object and window object in browser
// console.log(globalThis); // run on both browser and node js for global object

// console.log(this); // it will return empty bracket in node js and window object in browser

// const info ={
//     name : 'kunal',
//     id : '22',
//      hello : function(){
//         console.log(`user.name`);
//     }
// }
// info.hello();

// 'use strict'
// function gret(){
//     console.log(this)
// }

// gret();

// class 
// class person{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
// }
// const p1 = new person('kunal',20);
// console.log(p1);

//arrow of function

// const greet = ()=>{
//     console.log(this);
// }
// greet();

const stopwatch ={
    second :0,
    start: function(){

        setInterval(()=>{
            this.second++;
            console.log(this.second);
        },1000)
    }
};

stopwatch.start();

const button = document.getElementById('first');

button.addEventListener('click',function(){
    console.log(this);
})