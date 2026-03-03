// Tracks whether music has started yet
var started = false;

// Function to manually play music when Play button is pressed
function playMusic() {
    // Gets audio element from HTML by its ID
    var music = document.getElementById("bgMusic");

    // Sets volume to 30% (range is 0.0 to 1.0)// Boolean variable to track if music already started
var started = false;

// Function plays music when Play button clicked
function playMusic() {

    // Get audio element by its ID
    var music = document.getElementById("bgMusic");

    // Set volume to 30%
    music.volume = 0.3;

    // Start playing audio
    music.play();
}

// Function pauses the music
function pauseMusic() {

    // Pause audio element
    document.getElementById("bgMusic").pause();
}

// Function runs when page is clicked
function startMusicOnce() {

    // Check if music hasn't started yet
    if (!started) {

        // Play the music
        document.getElementById("bgMusic").play();

        // Set flag so it won't restart every click
        started = true;
    }
}

    music.volume = 0.3;

    // Starts playing audio
    music.play();
}

// Function to pause music when Pause button pressed
function pauseMusic() {
    // Access audio element and pause playback
    document.getElementById("bgMusic").pause();
}

// Function that starts music only once when page is first clicked
function startMusicOnce() {

    // Check if music hasn't started yet
    if (!started) {

        // Play the background music
        document.getElementById("bgMusic").play();

        // Set flag so it doesn't restart on every click
        started = true;
    }
}
