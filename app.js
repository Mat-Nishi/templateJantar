/* arquivo onde a lógica do app pode ser desenvolvida */
let x, y;

function init() { // Inicialização do app
    fill(255);
    noStroke();
}

function update() { // Loop principal
    background(0);
    ellipse(mouseX, mouseY, 25, 25);
}
