// promises in javascript

// console.log("before starting");

// const p1 = fetch("https://api.github.com/users");

// // console.log(p1);
// p1.then((response)=>{
//     console.log(response);
// })


// console.log("after ending");

// fetch("https://api.github.com/users")
// .then((response)=>{
// return response.json();
// })
// .then((data)=>{

//     // console.log(data);
//     for (let i = 0; i < data.length; i++) {
//     const parent = document.getElementById("first")
//     const image= document.createElement("img")
//     image.src=data[i].avatar_url;

//     image.style.width="100px";
//     image.style.height="100px";
//     image.style.margin="10px";
//     image.style.borderRadius="5px";
//     parent.append(image);
//     }
// })
// .catch((error)=>{
//     const parent = document.getElementById("first");
//     parent.textContent=error.message;
// })

// const k1={
//     name : "abc",
//     id :'292',
//     age : 23
// }

//converting javascript object to json string
// json stands for javascript object notation it is a lightweight data interchange format all programming languages support json

// const j1 = JSON.stringify(k1);
// console.log(j1);

// const jsonformat =`{
//     "name" : "xyz",
//     "id" : "303",
//     "age" : 25
// }`;
// "" double quotes are must in json format
// converting json string to javascript object
// const obj1 = JSON.parse(jsonformat);
// console.log(obj1);

