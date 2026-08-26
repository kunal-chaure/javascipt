/*                                                 object                                               */
 
// const name ={
//     name : `kunal`,
//     age : 18,
//     mail : "abc@gmail.com",
//     state : `maharashtra`,//create
//     "last name": `cha.`
// }

// console.log(name);// read
// console.log(name["state"]); // another way to access object property
// console.log(name["last name"]);
// console.log(name["last name"]); // to access property with space we have to use this syntax
// console.log(typeof name); // it will return object
// it is a crud operation create, read, update, delete

// console.log(name.state); // read 
// name.pasward = `12345`; // create
// name.age = 21; // update
// delete name.mail; // delete
// console.log(name);

// const arr1 ={
//     name : `kunal`,
//     age : 18,
//     mail : "abc@gmail.com",
//     state : `maharashtra`,//create
//     "last name": `cha.`
// }
// const arr2 = arr1; // it will copy the reference of arr1 to arr2
// arr2.name = `rohit`; // it will change the name property of arr1 as well because both are pointing to same reference
// console.log(arr1);
// console.log(arr2);

// console.log(Object.keys(arr1)); // it will return an array of keys of the object
// console.log(Object.values(arr1)); // it will return an array of values of the object
// console.log(Object.entries(arr1)); // it will return an array of key value pairs of the object

// for (let keys in arr1){
//     console.log(keys, arr1[keys]); // it will print key value pairs of the object
// }

// object destructuring
// const {name,age,mail} = arr1; // it will extract the properties of the object and store them in variables
// console.log(name, age, mail);

// destructuring with array
// const arr = [1, 2, 3, 4, 5];
// const [fist,second,third ,char] = arr; // it will extract the elements of the array and store them in variables
// we can give any name to the variables but they will access elements based on their position in the array ok!
// console.log(fist, second, third, char);

// const user ={
//     name : `kunal`,
//     age : 18,
//     mail : "abc@gmail.com",
//     state : `maharashtra`,//create
//     "last name": `cha.`,
//      fin: function (){
//         console.log(`web application powerfull business tool for business in there ecommerce ${this.age}`); // this keyword is used to access the properties of the object inside the method
//         return 21;
// }
// };

// const val= user.fin(); // method calling
// console.log(val);
// const arr = Object.entries (user);

// for (let [key,values] of arr){
//     console.log(key, values);
// }
// for(let [key,values] of Object.entries(user)){
//     console.log(key, values);
// }

// nested object
// const emp = {
//     name : `kunal`,
//     age : 18,
//     PaymentAddress : {
//         street : `abc road`,
//         city : `pune`,          
//         state : `maha`,
//         country : `india`
//     }
// };
// console.log(emp.PaymentAddress.street)1
// const emp2 = structuredClone (emp);
// emp2.PaymentAddress.city = `mumbai`;
// console.log(emp2);
// console.log(emp);

// const sym1 = Symbol(`id`);
// const sym2 = Symbol(`id`);      
// console.log( typeof sym1 ); // it will return false because each symbol is unique even if they have same description
// const obj = {
//     [sym1] : `value1`,
//     [sym2] : `value2`
// };
// console.log(obj[sym1]);