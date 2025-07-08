    /* create an ordering procedure in a resturant (showing placing order, processing of the order, plating the order then serving) using events in node.js where orders are place sequentially */
const EventEmitter = require('events');
const orderEmitter = new EventEmitter();

const orderQueue = [];
let isProcessing = false;

// Event listener for processing the next order
orderEmitter.on('orderPlaced', (order) => {
    orderQueue.push(order);
    processNextOrder();
});
function processNextOrder() {
    if (isProcessing || orderQueue.length === 0) return;

    const order = orderQueue.shift();
    isProcessing = true;

    console.log(`Thankyou for placing your order. Your ${order} will be processed shortly.`);
    console.log(`Processing order for ${order}...`);

    setTimeout(() => {
        console.log(`Plating order for ${order}...`);

        setTimeout(() => {
            console.log(`${order} order is ready to be served!`);
            orderEmitter.emit('orderServed', order);
        }, 2000);
    }, 3000);
}
// Event listener for order served
orderEmitter.on('orderServed', (order) => {
    console.log(`${order} order has been served! Enjoy your meal!\n`);
    isProcessing = false;
    processNextOrder();
});

orderEmitter.emit('orderPlaced', 'Burger');
orderEmitter.emit('orderPlaced', 'Pizza');
orderEmitter.emit('orderPlaced', 'Pasta');

