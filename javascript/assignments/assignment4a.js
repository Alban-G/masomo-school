// if statement to test if a password is strong
let password = "StrongPass123";
if (password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password)) {
    console.log("Your password is strong.");
}


if (password.length >= 8 ){
    console.log("Your password is strong.");
}