

let playerX = 400;
let playerY = 300;
let playerSize = 30;
let playerSpeed = 5;

let snackX = 600;
let snackY = 200;
let snackSize = 20;

let blockX = 400;
let blockY = -50;
let blockSize = 40;
let blockSpeed = 3;

let score = 0;
let gameTime = 0;
let timeLimit = 1800; 
let isGameOver = false;

function setup() {
  createCanvas(800, 600);
}

function draw() {
  if (isGameOver) {
    drawGameOver();
    return; 
  }

  background(60, 100, 150);

  
  gameTime++;
  if (gameTime >= timeLimit) {
    isGameOver = true;
  }

  
  if (keyIsDown(LEFT_ARROW) && playerX > playerSize/2) {
    playerX -= playerSpeed;
  }
  if (keyIsDown(RIGHT_ARROW) && playerX < width - playerSize/2) {
    playerX += playerSpeed;
  }
  if (keyIsDown(UP_ARROW) && playerY > playerSize/2) {
    playerY -= playerSpeed;
  }
  if (keyIsDown(DOWN_ARROW) && playerY < height - playerSize/2) {
    playerY += playerSpeed;
  }

  
  blockY += blockSpeed;

  
  if (blockY > height + blockSize) {
    blockY = -blockSize;
    blockX = random(blockSize, width - blockSize);
    blockSpeed += 0.1;
  }

  
  let dSnack = dist(playerX, playerY, snackX, snackY);
  if (dSnack < (playerSize + snackSize) / 2) {
    score += 1;
    snackX = random(snackSize, width - snackSize);
    snackY = random(snackSize, height - snackSize);
  }

  
  let dBlock = dist(playerX, playerY, blockX + blockSize/2, blockY + blockSize/2);
  if (dBlock < (playerSize + blockSize) / 2) {
    isGameOver = true;
  }


  fill(255, 255, 100);
  circle(snackX, snackY, snackSize);

 
  fill(255, 100, 100);
  rect(blockX, blockY, blockSize, blockSize);

  
  fill(100, 255, 150);
  circle(playerX, playerY, playerSize);

  
  fill(255);
textAlign(LEFT, TOP); // keep text aligned properly from the left edge
textSize(20);
text("Score: " + score, 40, 30); // moved over from 20 → 40
let timeLeft = (timeLimit - gameTime) / 60;
text("Time: " + timeLeft.toFixed(1), 40, 60); // moved over from 20 → 40

textSize(14);
textAlign(LEFT, BOTTOM);
text("Arrows to move. Collect yellow, dodge red. Press R to restart.", 40, height - 20);

}

function drawGameOver() {
  background(50, 50, 100);
  fill(255);
  textAlign(CENTER);
  textSize(36);
  text("GAME OVER", width/2, height/2 - 40);
  textSize(24);
  text("Final Score: " + score, width/2, height/2);
  textSize(18);
  text("Press R to restart", width/2, height/2 + 40);
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    
    score = 0;
    gameTime = 0;
    isGameOver = false;

    playerX = 400;
    playerY = 300;

    snackX = 600;
    snackY = 200;

    blockX = 400;
    blockY = -50;
    blockSpeed = 3;
  }
}
