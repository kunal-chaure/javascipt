// const qout =[
//   "Success starts with self-discipline.",

// "Small steps daily lead to big results.",

// "Your future is created by what you do today, not tomorrow.",

// "Work in silence, let your success make the noise.",

// "Dream big, start small, but start.",

// "Every expert was once a beginner.",

// "Don’t stop when you're tired. Stop when you're done.",

// "Discipline beats motivation.",

// "Stay focused—your goals are waiting for you.",

// "Make yourself proud.",

// "The harder you work, the luckier you get.",

// "Improvement begins where comfort ends.",

// "If you never try, you’ll never know.",

// "Consistency is a superpower.",

// "Believe you can, and you're halfway there.",

// "Your only limit is you.",

// "Choose progress over perfection.",

// "Mindset changes everything.",

// "Do something today your future self will thank you for.",

// "Champions are made from habits, not wishes.",
// ];

// const button = document.querySelector("button");
// const qoute = document.querySelector("h1");

// button.addEventListener("click",()=>{
//     const index = Math.floor(Math.random()*20);
//     qoute.textContent = qout[index];
// })

// project 2
const parent = document.querySelector(".parent");

parent.addEventListener("click",(e)=>{
    const child = e.target;
    const body = document.querySelector("body");
    body.style.backgroundColor = child.id;
})