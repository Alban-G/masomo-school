const EventEmitter = require('events');

const downloadEmitter = new EventEmitter();

const downloadQueue = [];
let isDownloading = false;

// Listener for a new download request
downloadEmitter.on('downloadRequested', (movie) => {
    downloadQueue.push(movie);
    processNextDownload();
});
function processNextDownload() {
    if (isDownloading || downloadQueue.length === 0) return;

    const movie = downloadQueue.shift();
    isDownloading = true;

    downloadEmitter.emit('downloadStarted', movie);
}
// Event listener for download started
downloadEmitter.on('downloadStarted', (movie) => {
    console.log(`Thank you for selecting ${movie} for download!`);
    console.log(`Downloading ${movie} ...`);

    let progress = 0;
    const interval = setInterval(() => {
        progress += 25;
        console.log(`${progress}% completion`);

        if (progress >= 100) {
            clearInterval(interval);
            downloadEmitter.emit('downloadCompleted', movie);
        }
    }, 1000);
});
// Event listener for download completed
downloadEmitter.on('downloadCompleted', (movie) => {
    console.log(`${movie} download completed! Enjoy watching!\n`);
    isDownloading = false;
    processNextDownload(); // Start the next one in queue
});


downloadEmitter.emit('downloadRequested', 'Interceptor');
downloadEmitter.emit('downloadRequested', 'Back to the Future');
downloadEmitter.emit('downloadRequested', 'The Dark Knight');
