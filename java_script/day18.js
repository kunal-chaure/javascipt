const body = document.querySelector('body');

body.addEventListener('click', (e) => {
//  e.preventDefault();
console.log(e.clientX, e.clientY);      
const circle = document.createElement('div');

// circle.textContent = "hlo";

const text = ['hi','hello','namaste','bonjour'];
circle.textContent = text[Math.floor(Math.random()*6)];
circle.classList.add('circle');
const color =  ['red','blue','green','yellow','pink','purple','orange'];
circle.style.backgroundColor = color[Math.floor (Math.random()*6)];



circle.style.top = `${e.clientY-25}px`;
circle.style.left = `${e.clientX-25}px`;

body.appendChild(circle);
// circle.textContent ="hello";
setTimeout(() => {
    circle.remove();
},5000);

});