// using https://official-joke-api.appspot.com/random_joke create an asynchronous function to fetch a random joke and log it to the console.
const fetchRandomJoke = async () => {
    let response = await fetch("https://official-joke-api.appspot.com/random_joke");
    
    let data = await response.json();
    console.log(`${data.type} Random Joke:`, `${data.setup} - ${data.punchline}`);
}
fetchRandomJoke()