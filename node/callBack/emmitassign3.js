/*  audit a login system using node.js */
const EventEmitter = require('events');

// Create a class extending EventEmitter
class LoginAuditor extends EventEmitter { }
const auditor = new LoginAuditor();

// Sample user data (username: password)
const users = {
    alice: 'password123',
    bob: 'qwerty',
};

// Audit listeners
auditor.on('loginSuccess', (username) => {
    console.log(`User "${username}" logged in successfully at ${new Date().toLocaleTimeString()}`);
});
auditor.on('loginFailure', (username) => {
    console.log(`Failed login attempt for user "${username}" at ${new Date().toLocaleTimeString()}`);
});


function login(username, password) {
    if (users[username] && users[username] === password) {
        auditor.emit('loginSuccess', username);
        return true;
    } else {
        auditor.emit('loginFailure', username);
        return false;
    }
}

login('alice', 'password123');
login('bob', 'wrongpass'); 