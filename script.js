let asteroids = [];
let earthY;
let rocketLaunched = false;
let score = 0;
let totalAsteroids = 5;

function setup() {
  createCanvas(500, 600);
  earthY = height - 50;

  // Create multiple asteroids
  for (let i = 0; i < totalAsteroids; i++) {
    asteroids.push({
      x: random(50, 450),
      y: random(-500, -50),
      size: random(20, 50),
      speed: random(2, 5)
    });
  }
}

function draw() {
  background(0);

  // Draw Earth
  fill(0, 0, 255);
  ellipse(width / 2, earthY, 150, 70);

  // Draw asteroids
  fill(150, 75, 0);
  for (let asteroid of asteroids) {
    ellipse(asteroid.x, asteroid.y, asteroid.size);

    // Move asteroid
    asteroid.y += asteroid.speed;

    // Check collision
    if (asteroid.y > earthY - 20 && !rocketLaunched) {
      document.getElementById("status").innerText = `💥 Impact! Earth Damaged! Asteroid size: ${asteroid.size}`;
      noLoop();
    }

    // Check deflection
    if (rocketLaunched && asteroid.y > 0) {
      asteroid.y = -100; // asteroid deflected
      rocketLaunched = false;
      score++;
      document.getElementById("score").innerText = `Score: ${score}`;
      document.getElementById("status").innerText = "🚀 Rocket Deflected an Asteroid!";
    }
  }

  // Win condition
  if (score === totalAsteroids) {
    fill(0, 255, 0);
    textSize(28);
    text("🌍 All Asteroids Deflected! You Saved Earth!", 50, height / 2);
    noLoop();
  }
}

// Rocket launch
function launchRocket() {
  rocketLaunched = true;
}
