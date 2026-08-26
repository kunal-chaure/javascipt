/*                            foreach, filter, reducer, map, set                                       */ 
 
// foreach
// const arr =[1,2,3,4,5,6,7];
// let sum =0;
// arr.forEach((number,index,arr)=>{
//     // console.log(number,index,arr)
//     sum+=number;
// })

// console.log(sum)

//filter
// const arr =[1,2,3,4,5,6,7];
// const newarr= arr.filter((number)=>number>1);
// console.log(newarr);

//map

// const arr =[1,2,3,4,5,6,7,8];
// const multiplication=arr.map((num)=> num*2);
// console.log(multiplication);

// const products = [
//   // Electronics
//   { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true },
//   { id: 2, name: "Headphones", category: "Electronics", price: 200, inStock: true },
//   { id: 3, name: "Smartphone", category: "Electronics", price: 800, inStock: false },
//   { id: 4, name: "Monitor", category: "Electronics", price: 300, inStock: true },
//   { id: 5, name: "Keyboard", category: "Electronics", price: 75, inStock: true },

//   // Books
//   { id: 6, name: "The Hobbit", category: "Books", price: 25, inStock: true },
//   { id: 7, name: "A Brief History of Time", category: "Books", price: 30, inStock: true },
//   { id: 8, name: "Dune", category: "Books", price: 28, inStock: false },

//   // Appliances
//   { id: 9, name: "Coffee Maker", category: "Appliances", price: 150, inStock: false },
//   { id: 10, name: "Blender", category: "Appliances", price: 80, inStock: true },
//   { id: 11, name: "Toaster", category: "Appliances", price: 45, inStock: true },
//   { id: 12, name: "Microwave Oven", category: "Appliances", price: 220, inStock: true },

//   // Clothing
//   { id: 13, name: "T-Shirt", category: "Clothing", price: 20, inStock: true },
//   { id: 14, name: "Jeans", category: "Clothing", price: 60, inStock: false },
//   { id: 15, name: "Jacket", category: "Clothing", price: 110, inStock: true },

//   // Home Goods
//   { id: 16, name: "Desk Lamp", category: "Home Goods", price: 35, inStock: true },
//   { id: 17, name: "Scented Candle", category: "Home Goods", price: 15, inStock: true },
//   { id: 18, name: "Picture Frame", category: "Home Goods", price: 22, inStock: false },

//   // Groceries
//   { id: 19, name: "Organic Apples", category: "Groceries", price: 5, inStock: true },
//   { id: 20, name: "Artisan Bread", category: "Groceries", price: 8, inStock: true }
// ];

// const newlist = products.filter((products)=> products.price < 50);//price greater then 50
// console.log(newlist);


// const newlist = products.filter((products)=> products.price >10);//price less then 10
// console.log(newlist);


// const newlist = products.filter((products)=> products.price > 0).sort((a, b) => b.price - a.price);
// console.log(newlist);

// using map
// const allanswer= products.map((product)=> ({name:product.name,Price:product.price}));
// console.log(allanswer);

//reduce
// const totalPrice =products.reduce((accumlator,currentvalue)=>{
//    return accumlator+currentvalue.price
// },0);
// console.log(totalPrice);

// data stucture: set
// const a=[10,20,0,20,0,40,30,90,90,44];
// const b = new Set(a);
// b.add(49);
// console.log(b);
// console.log(b.has(10));// it checks wheather the elemet is present or not

// console.log(b.size);
// b.delete(10);
// console.log(b);

// let a = new Map([
//     ["kunal",1],
//     [1,"sh"],
//     ['mohit',"anil"],
//     [true,false]
// ]);
// // console.log(a);
// for(let [keys,value]of a){
//     console.log(keys,value)
// }







