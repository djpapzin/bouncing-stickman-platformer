const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size to maintain 16:9 aspect ratio
function resizeCanvas() {
  const width = window.innerWidth;
  const height = width * 9 / 16;
  canvas.width = width;
  canvas.height = height;

  // Fill canvas with black
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Resize canvas on window resize
window.addEventListener('resize', resizeCanvas);

// Call the resizeCanvas function to set the initial canvas size
resizeCanvas();

// Function to draw a stickman
function drawStickman(x, y) {
  ctx.beginPath();
  ctx.fillStyle = 'red';
  ctx.arc(x, y, 10, 0, Math.PI * 2, true); // head

  // Draw the body
  ctx.moveTo(x, y + 10);
  ctx.lineTo(x, y + 50);

  // Draw the arms
  ctx.moveTo(x - 5, y + 20);
  ctx.lineTo(x - 15, y + 30);
  ctx.moveTo(x + 5, y + 20);
  ctx.lineTo(x + 15, y + 30);

  // Draw the legs
  ctx.moveTo(x - 10, y + 60);
  ctx.lineTo(x - 20, y + 70);
  ctx.moveTo(x + 10, y + 60);
  ctx.lineTo(x + 20, y + 70);

  ctx.closePath();
  ctx.fill();
}

// Function to draw a platform
function drawPlatform(x, y, width, height) {
  ctx.beginPath();
  ctx.fillStyle = 'green';
  ctx.rect(x, y, width, height);
  ctx.fill();
  ctx.closePath();
}

// Platform position
const platformX = 0;
const platformY = canvas.height - 20; // Position the platform 20 pixels from the bottom
const platformWidth = canvas.width;
const platformHeight = 10;

// Initial stickman position
const stickmanX = canvas.width / 2;
const stickmanY = platformY - 70; // Position stickman right above the platform
let stickmanPosX = stickmanX;
let stickmanPosY = stickmanY;
let stickmanVelX = 0;
let stickmanVelY = 0;
const gravity = 0.5; // Gravity acceleration

// Flag to track whether the stickman is touching the platform
let isTouchingPlatform = false;

// Function to handle keypress events
function onKeyPress(event) {
  if (event.key === 'ArrowLeft') {
    stickmanVelX = -5; // Set leftward velocity
  } else if (event.key === 'ArrowRight') {
    stickmanVelX = 5; // Set rightward velocity
  } else if (event.key === 'ArrowUp' && isTouchingPlatform) {
    stickmanVelY = -10; // Set upward velocity for jumping
  }
}

// Function to handle keyup events
function onKeyUp(event) {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    stickmanVelX = 0; // Reset horizontal velocity when key is released
  }
}

// Add event listeners for keypress and keyup
window.addEventListener('keydown', onKeyPress);
window.addEventListener('keyup', onKeyUp);

// Function to update stickman's position based on velocity and gravity
function updateStickman() {
  stickmanPosX += stickmanVelX; // Update horizontal position
  stickmanPosY += stickmanVelY; // Update vertical position
  stickmanVelY += gravity; // Apply gravity

  // Check for collision with the platform
  if (
    stickmanPosY + 10 >= platformY && // Check if the bottom of the stickman is touching the platform
    stickmanPosY + 10 <= platformY + platformHeight && // Ensure it's within the platform height
    stickmanPosX >= platformX && 
    stickmanPosX <= platformX + platformWidth 
  ) {
    stickmanPosY = platformY - 10; // Place stickman on top of the platform (adjusted for head)
    stickmanVelY = 0; // Stop vertical velocity
    isTouchingPlatform = true;
  } else {
    isTouchingPlatform = false;
  }

  // Ensure stickman stays within canvas boundaries
  stickmanPosX = Math.max(0, Math.min(stickmanPosX, canvas.width));

  // Draw the updated stickman position
  drawStickman(stickmanPosX, stickmanPosY);
}

// Animation loop using requestAnimationFrame
function animate() {
  // Clear the canvas at the beginning of each frame
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  updateStickman();
  drawPlatform(platformX, platformY, platformWidth, platformHeight);
  requestAnimationFrame(animate);
}

// Start the animation
animate();