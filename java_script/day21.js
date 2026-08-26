
// console.log("hello")

//  const button1 = document.getElementById('btn1')
//  button1.addEventListener('click',()=>{
//     console.log('button 1 is clicked');
//  });

//  const button2 = document.getElementById('btn2')
//  button2.addEventListener('click',()=>{
//     console.log('button 2 is clicked');
//  });

//  const button3 = document.getElementById('btn3')
//  button3.addEventListener('click',()=>{
//     console.log('button 3 is clicked');
//  });


//  console.log('testing event loop')


 console.log("Start the Operation");

fetch("https://api.github.com/users").then(()=>{
    console.log("Git Hub info");
})

console.log("end ");