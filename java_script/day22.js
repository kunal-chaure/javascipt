/*   callback hell */

const orderdetails = {
    customer_name : 'kunal',
    address : 'nagar',
    order_id : 101,
    order_price : 500,
    order_name : 'paneer chilli'
}
function order ( orderdetails,callback){
    console.log(`${orderdetails.order_price} payment is in process`);

    setTimeout(() => {
        console.log('payment is successful');
        orderdetails.payment_status = true;
        callback(orderdetails);
    },3333)
}


function order_cmp(orderdetails,callback){
    console.log('order is in process');

    setTimeout(() => {
        console.log(`order ${orderdetails.order_name} is successfully placed`);
        callback(orderdetails);
    },4000)

}

function deliver(orderdetails,callback){
    console.log(`dilivery agent is on the way to pick up the order from ${orderdetails.address}` );

    setTimeout(() => {
        console.log('order is successfully picked up by the agent');
        callback(orderdetails);
    },4000)

}

function delivery_completed(){
    console.log('dilivery agent is on the way ');

    setTimeout(() => {
        console.log('order is successfully delivered');
    },4000)

}

order( orderdetails,(orderdetails) =>{
    order_cmp(orderdetails, (orderdetails)=>{
        deliver(orderdetails,(orderdetails)=>{
            delivery_completed(orderdetails);
        })
});
});