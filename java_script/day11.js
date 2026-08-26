// console.log("Day 13: Advent of Code Challenges");
const newElement = document.createElement("h2");
newElement.textContent = "Day 10:  of Code Challenges";
newElement.style.backgroundColor = "mediumseagreen";
newElement.style.color = "white";
newElement.style.padding = "10px";
newElement.style.textAlign = "center";
newElement.style.borderRadius = "10px";
newElement.style.fontFamily = "Arial, sans-serif";
newElement.style.boxShadow = "0 8px 18px rgba(0, 0, 0, 0.99)";

newElement.id = "second";
// console.log(newElement);

const element = document.getElementById('first');
element.after(newElement);
console.log(newElement.getAttribute('textContent'));
// element.before(newElement);
// for unordered list
const list = document.createElement("li");
list.textContent = "item 1";
const list2 = document.createElement("li");
list2.textContent = "item 2";
const list3 = document.createElement("li");
list3.textContent = "item 3";
const unorderedList = document.getElementById("listing");
unorderedList.appendChild(list);
unorderedList.appendChild(list2);
unorderedList.appendChild(list3);
unorderedList.style.backgroundColor = "lightgray";
unorderedList.style.padding = "10px";
unorderedList.style.borderRadius = "8px";
unorderedList.style.boxShadow = "0 8px 18px rgba(214, 62, 62, 0.99)";

//for order list
const orderList = document.createElement("li");  
orderList.textContent = "ordered item 1";
const orderList2 = document.createElement("li");
orderList2.textContent = "ordered item 2";
const orderList3 = document.createElement("li");
orderList3.textContent = "ordered item 3";
const orderedList = document.getElementById("hello");
orderedList.appendChild(orderList);
orderedList.appendChild(orderList2);
orderedList.prepend(orderList3);// to add at the beginning      
orderedList.style.backgroundColor = "lightblue";
