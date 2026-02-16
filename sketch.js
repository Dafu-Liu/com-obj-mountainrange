/**
 * A p5.js sketch that generates a mountain range using Perlin noise.
 * The sky color changes based on the mouse's Y position.
 */

let noiseOffset = 0; // Offset for Perlin noise, to animate mountains
let mountainHeightMultiplier;
let groundLevel;
let stars = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  // Set some noise parameters for smoother mountains
  noiseDetail(4, 0.5); // Octaves and falloff

  mountainHeightMultiplier = height * 0.4;
  groundLevel = height * 0.8;

  // Create stars
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: random(width),
      y: random(height * 0.5),
      size: random(1, 3)
    });
  }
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

  // --- Stars ---
  if (mouseMap < 0.5) {
    for (const star of stars) {
      fill(255, 255, 255, map(mouseMap, 0.5, 0, 0, 255));
      noStroke();
      ellipse(star.x, star.y, star.size);
    }
  }

  // --- Sun/Moon ---
  let sunMoonY = map(mouseY, 0, height, height * 0.2, height * 0.8);
  let sunMoonX = map(mouseX, 0, width, width * 0.2, width * 0.8);
  let sunMoonSize = 50;
  let sunColor = color(255, 255, 150);
  let moonColor = color(200, 200, 255);

  let sunMoonColor = lerpColor(moonColor, sunColor, map(mouseY, 0, height, 0.2, 1));
  
  fill(sunMoonColor);
  noStroke();
  ellipse(sunMoonX, sunMoonY, sunMoonSize);

  // --- Layered Mountains (3 layers) ---
  noStroke();

  // Layer 3 (farthest)
  fill(30, 30, 30);
  drawMountainRange(noiseOffset * 0.8, groundLevel, mountainHeightMultiplier * 0.5, 10);

  // Layer 2
  fill(40, 40, 40);
  drawMountainRange(noiseOffset * 0.9, groundLevel, mountainHeightMultiplier * 0.75, 7);

  // Layer 1 (closest)
  fill(50, 50, 50);
  drawMountainRange(noiseOffset, groundLevel, mountainHeightMultiplier, 5);


  // --- Ground ---
  fill(80, 40, 10); // Brown for ground
  rect(0, groundLevel, width, height - groundLevel);

  // Animate the noise offset to make mountains scroll
  noiseOffset += 0.002;
}

/**
 * Helper function to draw a single mountain range.
 * @param {number} noiseStart - The starting offset for the Perlin noise.
 * @param {number} baseLevel - The y-coordinate for the base of the mountains.
 * @param {number} mHeight - The maximum height of the mountains.
 * @param {number} xIncrement - The step size for iterating along the x-axis.
 */
function drawMountainRange(noiseStart, baseLevel, mHeight, xIncrement) {
  beginShape();
  vertex(0, height); // Start from bottom-left
  let xoff = noiseStart;
  for (let x = 0; x <= width; x += xIncrement) {
    let mountainY = map(noise(xoff), 0, 1, baseLevel, baseLevel - mHeight);
    vertex(x, mountainY);
    xoff += 0.005;
  }
  vertex(width, height); // End at bottom-right
  endShape(CLOSE);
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
