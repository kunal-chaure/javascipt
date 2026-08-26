// async and await

//async function always return promise
// async function hello() {
//     return "kunal";
// }

// const response = hello();
// // console.log(response);

// response.then((data) => {console.log(data); 
// })

async function github() {
    
    const response = await fetch('https://api.github.com/users');
// await is used to wait the execution until code is completely run 
const data = await response.json();
console.log(data);

const parent = document.getElementById('first');

for (let user of data){
   const element= document.createElement("div");
   element.classList.add("user");

   const image = document.createElement('img');
   image.src = user.avatar_url;

    const username = document.createElement('h2');
    username.textContent = user.login;

    const anchor = document.createElement('a');
    anchor.href = user.html_url;
    anchor.textContent = "profile link";
    
    element.append(image,username,anchor);
   
    parent.append(element);
}
}


github();

// console.log('this line will be print before response because of async and await');