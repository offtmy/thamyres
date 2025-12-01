function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(152, 0,250);
  noStroke(0);
  fill(255, 220, 150);
  circle(400, 400, 600, 600);
  fill(255, 255, 255);
  strokeWeight(4);
  stroke(0);
  ellipse(270, 300, 120, 150);
  fill(255, 255, 255);
  strokeWeight(4);
  stroke(0);
  ellipse(500, 300, 120, 150);
  fill(255, 0, 0);
  stroke(0);
  triangle(400, 400, 450, 450, 350, 450);
  print(mouseY);
  line(300, 500, 600, 605);
}