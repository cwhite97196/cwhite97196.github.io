// Variable to store image element
let box;

// Position of image from left side
let position = 0;

// Holds animation frame ID
let animationId = null;

// Function moves image across screen
function move() {

  // Increase position each frame
  position += 2;

  // Update CSS left position
  box.style.left = position + "px";

  // Call move again for animation
  animationId = requestAnimationFrame(move);
}

// Function starts movement
function startMove() {

  // Get image element from page
  box = document.getElementById("box");

  // Only start if not already moving
  if (!animationId) {
    move();
  }
}

// Function stops movement
function stopMove() {

  // Stop animation frame
  cancelAnimationFrame(animationId);

  // Reset animation ID
  animationId = null;

  // Reset position to start
  position = 0;

  // Move image back to left
  box.style.left = "0px";
}
