// this is example of how to create promise

// const p1 = new Promise((resolve,reject)=>{
// resolve("hello world")
// })

// console.log(p1);

// p1.then((response)=>{
// console.log(response);
// })
// .catch((error)=>{
//     console.log(error);
// })

// solving callback hell using promise

const orderdetails = {
    customer_name : 'kunal',
    address : 'nagar',
    order_id : 101,
    order_price : 500,
    order_name : 'paneer chilli'
}
function order ( orderdetails){
    console.log(`${orderdetails.order_price} payment is in process`);

   return new Promise((resolve, reject) => {
          setTimeout(() => {
        console.log('payment is successful');
        orderdetails.payment_status = true;
      resolve (orderdetails);
    },3333)
    })

}


function order_cmp(orderdetails){
    console.log('order is in process');

   return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log(`order ${orderdetails.order_name} is successfully placed`);
        resolve(orderdetails);
    },4000)
   })

}


function deliver(orderdetails){
    console.log(`dilivery agent is on the way to pick up the order from ${orderdetails.address}` );
 
   return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log('order is successfully picked up by the agent');
        resolve(orderdetails);
    },4000)
   
})
}
function delivery_completed(){
    console.log('dilivery agent is on the way ');

   return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log('order is successfully delivered');
        resolve(orderdetails);
    },4000)

})
}

order(orderdetails)
.then((orderdetails)=>order_cmp(orderdetails))

.then((orderdetails)=>deliver(orderdetails))
.then((orderdetails)=>delivery_completed(orderdetails))
.then((orderdetails)=>{
    console.log(orderdetails);
})
.catch((error)=>{
    console.log('error occured', error.message);
})