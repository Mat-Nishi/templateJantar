/* esse arquivo apenas gera o canvas, toda lógica do app deve ir em app.js */

let width = 800; // tamanho padrão da janela do app
let height = 800; // altere pra mudar o tamanho do canvas

function setup() {
  let cnv = createCanvas(width, height);
  cnv.parent(document.body);
  init(); // inicialização do app
}

function draw() {
  update();   // loop principal
}