let petals = 10;          // количество лепестков
let breathFactor = 0.05;  // скорость дыхания
let chaosFactor = 0.01;   // степень хаотичности

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
}

function draw() {
  background(10);

  // центр фигуры теперь совпадает с курсором
  translate(mouseX, mouseY);

  // дыхание с хаотичностью
  let breath = sin(frameCount * breathFactor) * 40 
             + noise(frameCount * chaosFactor) * 80 
             + 120;

  // вращение скоростей
  let rotationSpeed = sin(frameCount * 0.02) * 2 
                    + noise(frameCount * 0.005) * 1.5;

  // интерактивность: курсор влияет на интенсивность
  let cursorInfluence = map(mouseX, 0, width, 0.5, 2);
  let membranePulse   = map(mouseY, 0, height, 0.8, 1.5);

  // динамическая цветовая дифференциация
  let r = map(sin(frameCount * 0.02), -1, 1, 100, 255) * cursorInfluence;
  let g = map(noise(frameCount * 0.01), 0, 1, 80, 200) * membranePulse;
  let b = map(cos(frameCount * 0.03), -1, 1, 150, 255);

  // основной контур с шлейфами
  drawPetalLayer(petals, breath, membranePulse, rotationSpeed, r % 255, g % 255, b % 255, false);

  // обратный контур с инверсией цвета и шлейфами
  drawPetalLayer(petals, breath, membranePulse, rotationSpeed, r % 255, g % 255, b % 255, true);
}

function drawPetalLayer(petals, breath, membranePulse, rotationSpeed, r, g, b, invert=false) {
  push();
  rotate(invert ? -frameCount * rotationSpeed : frameCount * rotationSpeed);

  for (let trail = 0; trail < 5; trail++) { // 5 слоёв шлейфа
    let alpha = 150 - trail * 30;           // прозрачность уменьшается
    let offset = trail * 5;                 // смещение дыхания

    strokeWeight(1 + trail * 0.5);          // толщина линии
    stroke(
      invert ? 255 - r : r, 
      invert ? 255 - g : g, 
      invert ? 255 - b : b, 
      alpha
    );
    noFill();

    for (let i = 0; i < petals; i++) {
      push();
      rotate(i * (360 / petals));
      let w = (breath - offset) * (0.4 + noise(i, frameCount * 0.01));
      let h = 40 + sin(frameCount * 0.03 + i + trail) * 20;
      ellipse(w, 0, w, h);

      // мембранный слой
      stroke(
        invert ? (255 - r)/2 : r/2, 
        invert ? (255 - g)/2 : g/2, 
        invert ? (255 - b)/2 : b/2, 
        alpha/2
      );
      ellipse(w * membranePulse, 0, w * 1.2, h * 1.2);
      pop();
    }
  }
  pop();
}

function mousePressed() {
  petals = int(random(6, 20));          // случайное число лепестков
  breathFactor = random(0.02, 0.08);    // скорость дыхания
  chaosFactor = random(0.005, 0.02);    // степень хаотичности
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}