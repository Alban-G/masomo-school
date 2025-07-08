/*5. Asynchronous Function */
// Asynchronous functions allow you to perform tasks that take time, such as fetching data from a server
// they are defined using the async keyword. The await keyword is used to pause the execution of the function until a promise is resolved
const fetchJoke = async () => {
    let response = await fetch("https://api.chucknorris.io/jokes/random");
    if (!response.ok) {
        throw new Error("Network response was not ok");
    }
    let data = await response.json();
    console.log("Joke:", data.value);
    
}
fetchJoke()