/**
 * A p5.js sketch that generates a mountain range using Perlin noise.
 * The sky color changes based on the mouse's Y position.
 */

let noiseOffset = 0; // Offset for Perlin noise, to animate mountains
let mountainHeightMultiplier;
let groundLevel;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // Set some noise parameters for smoother mountains
  noiseDetail(4, 0.5); // Octaves and falloff

  mountainHeightMultiplier = height * 0.4;
  groundLevel = height * 0.8;
}

function draw() {
  // --- Sky Color (based on mouseY) ---
  let skyColor1 = color(0, 50, 100);    // Deep blue (night/dusk)
  let skyColor2 = color(100, 150, 255);  // Light blue (day)
  let skyColor3 = color(255, 150, 50);  // Orange (sunrise/sunset)

  let mouseMap = map(mouseY, 0, height, 0, 1);
  let currentColor;

  if (mouseMap < 0.5) {
    // Transition from deep blue to light blue
    currentColor = lerpColor(skyColor1, skyColor2, mouseMap * 2);
  } else {
    // Transition from light blue to orange
    currentColor = lerpColor(skyColor2, skyColor3, (mouseMap - 0.5) * 2);
  }

  background(currentColor);

  // --- Mountains ---
  fill(50, 50, 50); // Dark gray for mountains
  noStroke();

  beginShape();
  vertex(0, height); // Start from bottom-left
  let xoff = noiseOffset;
  for (let x = 0; x <= width; x += 5) {
    // Perlin noise generates values between 0 and 1.
    // Map it to a mountain height.
    let mountainY = map(noise(xoff), 0, 1, groundLevel, groundLevel - mountainHeightMultiplier);
    vertex(x, mountainY);
    xoff += 0.005; // Increment noise offset to get a new noise value
  }
  vertex(width, height); // End at bottom-right
  endShape(CLOSE);

  // --- Ground ---
  fill(80, 40, 10); // Brown for ground
  rect(0, groundLevel, width, height - groundLevel);

  // Animate the noise offset slightly to make mountains "move"
  // noiseOffset += 0.002; // Uncomment to make mountains scroll
}

/**
 * This function is called automatically whenever the browser window is resized.
 */
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  // Recalculate based on new window size
  mountainHeightMultiplier = height * 0.4;
  groundLevel = height * 0.8;
}
