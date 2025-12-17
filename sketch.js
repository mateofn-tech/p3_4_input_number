let quantityInput;

function setup() {
  createCanvas(400, 400);


  quantityInput = select("#quantity");
}

function draw() {
  background(220);

  
  let cantidad = int(quantityInput.value());

  
  for (let i = 0; i < cantidad; i++) {
    let x = map(i, 0, cantidad - 1, 80, width - 80);
    fill(100, 150, 255);
    noStroke();
    circle(x, height / 2, 50);
  }
}
