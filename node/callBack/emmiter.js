// Description: This code demonstrates how to use the EventEmitter class in Node.js to create a custom event emitter.
// we require the EventEmitter class from the 'events' module and create an instance of it.
const EventEmitter = require('events');
// We create a new instance of EventEmitter to access its methods.
const myEmitter = new EventEmitter();

// We use the '.on()' method to listen for the 'start' event
myEmitter.on('start', () => {
    console.log('The event has started!');
    });
myEmitter.on('start', () => {
    console.log('Event still in progress...');
})
// Using the '.emit()' method to trigger the 'start' even
myEmitter.emit('start')

/* We can also have parameters in the event listener  */
myEmitter.on('greet', (name) => {
    console.log(`Good Morning, ${name}!`);
}
);
// Triggering the 'greet' event with a parameter
myEmitter.emit('greet', 'John');