function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(120, 40, 40);

  noStroke();
  fill(245);
  rect(150, 250, 300, 150);
  triangle(150, 250, 150, 400, 50, 400);
  triangle(450, 250, 450, 400, 550, 400);


  fill(50, 35, 30);
  ellipse(300, 180, 160, 200);

  fill(10);
  rect(230, 100, 20, 80);
  rect(260, 85, 20, 80);
  rect(320, 85, 20, 80);
  rect(350, 100, 20, 80);

  fill(20);
  arc(300, 230, 120, 100, 0, PI);

  fill(30);
  triangle(250, 180, 290, 190, 250, 200);
  triangle(350, 180, 310, 190, 350, 200);

  stroke(255, 0, 0);
  strokeWeight(15);

  noFill();
  arc(80, 60, 60, 80, -HALF_PI, HALF_PI);
  line(60, 20, 60, 100);

  line(140, 100, 170, 20);
  line(170, 20, 200, 100);
  line(155, 70, 185, 70);

  line(240, 100, 240, 20);
  line(240, 20, 275, 60);
  line(275, 60, 310, 20);
  line(310, 20, 310, 100);

  line(350, 100, 350, 20);
  line(350, 20, 410, 100);
  line(410, 100, 410, 20);

  noStroke();
  fill(255, 0, 0);
  ellipse(440, 90, 15, 15);
}
