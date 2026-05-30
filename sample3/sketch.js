let bgR = 230, bgG = 220, bgB = 240;
let mouthOpen = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(bgR, bgG, bgB);

  let moveY = sin(frameCount * 0.1) * 5;

  fill(60, 100, 150);
  noStroke();
  arc(300, 400 + moveY, 260, 200, PI, TWO_PI);

  fill(255, 220, 190);
  rect(275, 280 + moveY, 50, 40);

  fill(255, 220, 190);
  stroke(150, 100, 80);
  strokeWeight(2);
  ellipse(300, 200 + moveY, 160, 200);

  fill(30, 20, 15);
  noStroke();
  arc(300, 140 + moveY, 165, 120, PI, TWO_PI);
  rect(220, 140 + moveY, 12, 35);
  rect(368, 140 + moveY, 12, 35);
  arc(300, 140 + moveY, 160, 30, 0, PI);

  fill(255);
  stroke(0);
  strokeWeight(1);
  ellipse(265, 190 + moveY, 30, 15);
  ellipse(335, 190 + moveY, 30, 15);

  let pupilX = map(mouseX, 0, width, -3, 3);
  let pupilY = map(mouseY, 0, height, -2, 2);
  fill(20);
  ellipse(265 + pupilX, 190 + moveY + pupilY, 12, 12);
  ellipse(335 + pupilX, 190 + moveY + pupilY, 12, 12);

  noFill();
  stroke(0);
  strokeWeight(2);
  arc(300, 215 + moveY, 15, 20, -PI/2, PI/2);

  fill(255, 160, 160);
  stroke(0);
  strokeWeight(1);
  if (mouseIsPressed) {
    ellipse(300, 255 + moveY, 30, 25);
  } else {
    arc(300, 250 + moveY, 40, 20, 0, PI);
  }

  fill(70, 60, 50);
  noStroke();
  arc(300, 120 + moveY, 140, 100, PI, TWO_PI);
  rect(210, 110 + moveY, 180, 15, 5);
  fill(120, 100, 80);
  rect(230, 105 + moveY, 140, 10);

  fill(0);
  noStroke();
  text("Click: Smile / Any Key: BG Color / S: Save GIF", 10, 20);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('myCharacter', 3);
  } else {
    bgR = random(200, 255);
    bgG = random(200, 255);
    bgB = random(200, 255);
  }
}
