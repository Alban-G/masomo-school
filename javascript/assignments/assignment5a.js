// create a function called register. It requires a username, email, and password. The function should check if the email is valid and if the password is strong (at least 8 characters). If the email is valid and the password is strong, it should return a success message; otherwise, it should return an error message.
function register(username, email, password) {
    if (password.length < 8) {
        console.log("Error: Password must be at least 8 characters long.");
    }
    else if (!email.includes("@") && !email.includes(".")) {
        console.log("Error: Invalid email format.");
    } 
    else {
        console.log(`Success: User ${username} registered with email ${email}.`);
    }
}
register("john_doe", "jd@gmail.com", "password123"); // Should return success message
register("jane_doe", "jane.doe.com", "passeee1"); // Should return error message for invalid email