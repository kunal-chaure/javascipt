
// code for digital clock
// const div = document.querySelector('div');

// setInterval(() => {

// let time = new Date();
// div.textContent = time.toLocaleTimeString();
// }, 1000);

// cout down timer

setInterval(()=>{
const result = document.getElementById('result');
const currentTime = Date.now(); // it returns the current time in milliseconds

const olympicTime = new Date(2028,6,14).getTime();
let timer = olympicTime-currentTime;
const day = Math.floor((timer)/(1000*60*60*24));
timer%=1000*60*60*24;

const hour = Math.floor((timer)/(1000*60*60));
timer%=1000*60*60;

const minute = Math.floor((timer)/(1000*60));
timer%=1000*60;
const second = Math.floor((timer)/(1000));
timer%=1000;

result.textContent = `${day}:Days ${hour}:Hour  ${minute}:Minute ${second}:Second`;
},1000); //set interval is used to repeat the function after every 1000 milliseconds 1000 milliseconds = 1 second