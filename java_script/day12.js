 
//  const arr = ["item1", "item2", "item3", "item4", "item5"]; 
//  const unorderedList = document.getElementById("listing");
//  const fragment = document.createDocumentFragment();
//  for (let food of arr){
//     // console.log(food);
//     const list = document.createElement("li");
//     list.textContent = food;
//    fragment.appendChild(list);
//  }
 
//   unorderedList.appendChild(fragment);
//   //delete element
// const t2 = document.createElement("h2");
// t2.textContent = "This is a heading";
// document.body.appendChild(t2);
// t2.remove();

// const t3 = document.createElement("li");
// t3.textContent = "item6";
// // unorderedList.insertAdjacentElement("beforebegin", t3);
  
// unorderedList.insertAdjacentElement("afterbegin", t3);

/*          Event in javascript */

// function handleClick(){
// const click = document.getElementById("first");
// click.textContent = "You have clicked me";
// click.style.color = "red";
// click.style.backgroundColor = "yellow";
// click.style.padding = "10px"; 
// click.style.textAlign = "center";
// click.style.borderRadius = "10px";
// click.style.border = "2px solid red";
// click.style.boxShadow = "5px 5px 90px 11px white";
// }
// const click = document.getElementById("first");
// click.onclick= function handleClick(){
//   click.textContent = "You have clicked me";
//   click.style.color = "red";
//   click.style.backgroundColor = "solid";
//   click.style.padding = "10px"; 
//   click.style.textAlign = "center";
// click.style.borderRadius = "10px";
// click.style.border = "2px solid red";
// click.style.boxShadow = "5px 5px 90px 11px white";
// } // not prefered way Because it overides the previous event if any other event is created after it

// const click = document.getElementById("first");
// click.addEventListener('mouseenter', () => { //mouseenter click dblclick mouseover mouseout mouseleave can be performed
//   click.textContent = "You have clicked me";
//   click.style.color = "";
//   click.style.backgroundColor = "solid";

// })

// click.addEventListener('click', () => {
// click.style.background ="red";
 
// })

// event listener of 5 divs ok
// const child =document.getElementById("child1")
// child.addEventListener('click', () => {
//   child.textContent = "You have clicked me";
//   child.style.color = "red";
// })

const parent = document.getElementById("parent");
parent.addEventListener('click', (e) => {
  // console.log(e.target);
  e.target.textContent = "You have clicked me";
})
// console.log(parent.children);
// for (let child of parent.children){
//   console.log(child);
//   child.addEventListener('click', () => {
//     child.textContent = "You have clicked me";
//   })
// }

// const grandparent = document.getElementById("grandparent");
// grandparent.addEventListener('click', (e) => {
//   console.log(e.target);
//   console.log("You have clicked on grandparent");
// }, true )// capturing phase)

// const parent = document.getElementById("parent");
//  parent.addEventListener('click', () => {
//   console.log("You have clicked on parent");
// }, false ) // bubbling phase)

// const chid = document.getElementById("child");
// child.addEventListener('click', () => {
//   console.log("You have clicked on child");
// }) // by default it will be in bubbling phase