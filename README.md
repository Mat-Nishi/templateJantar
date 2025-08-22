# 🖌️ Template Creative Coding com p5.js

Bem-vindo(a)! 🚀  
Este é um template pronto para você começar a criar webapps interativos com [p5.js](https://p5js.org/).

---

## 📥 Como baixar o template

1. Entre no repositório do projeto no GitHub.  
2. Clique no botão **Code** (verde) e depois em **Download ZIP**.  
3. Extraia o arquivo ZIP em alguma pasta do seu computador.  

---

## 🚀 Como começar a editar

1. Abra a pasta do projeto no seu editor de código (ex: VS Code).  
2. Dentro da pasta, abra o arquivo **`index.html`** no navegador (basta dar dois cliques nele).  
3. Agora abra o arquivo **`app.js`** no editor.  

---

## ✏️ Exemplo rápido

Em app.js coloque o seguinte código:

```javascript
function init() { // Inicialização do app
    fill(255);
    noStroke();
}
function update() { // Loop principal
    background(0);
    ellipse(mouseX, mouseY, 25, 25);
}

```

E tente desenhar alguma coisa na tela pressionando e arrastando o mouse

---

# 📚 Funções e Variáveis Especiais do p5.js

Este guia reúne as principais funções e variáveis do p5.js organizadas por categoria.
Serve como referência rápida para desenvolvimento e aprendizado.

## 🖱️ Interações com o Mouse

mouseX → posição atual do mouse no eixo X

mouseY → posição atual do mouse no eixo Y

mouseIsPressed → variável booleana (true se o botão do mouse estiver pressionado)

mouseClicked() → chamado quando ocorre um clique do mouse

mouseDragged() → chamado continuamente enquanto o mouse é arrastado com um botão pressionado

Exemplo:

```javascript
function draw() {
  ellipse(mouseX, mouseY, 50, 50); // círculo segue o cursor
}
```
## ⌨️ Interações com o Teclado

keyIsPressed → variável booleana (true se alguma tecla está pressionada)

keyPressed() → chamado quando qualquer tecla é pressionada

keyCode → variável que armazena o código da tecla pressionada (ex: UP_ARROW, ENTER)

Exemplo:

```javascript
function keyPressed() {
  if (keyCode === UP_ARROW) {
    console.log("Seta para cima!");
  }
}
```

## 🔷 Formas Geométricas

rect(x, y, w, h) → desenha um retângulo

ellipse(x, y, w, h) → desenha uma elipse/círculo

line(x1, y1, x2, y2) → desenha uma linha entre dois pontos

Exemplo:
```javascript
rect(20, 20, 100, 50);
ellipse(200, 60, 80, 80);
line(300, 20, 400, 100);
```

## 🎨 Estilo Visual

background(value) → define a cor de fundo da tela (grayscale, RGB ou HSB)

fill(value) → define a cor de preenchimento das formas

stroke(value) → define a cor da borda das formas

noStroke() → remove a borda das formas

strokeWeight(weight) → define a espessura da borda

colorMode(mode, [range]) → define o modo de cor (RGB ou HSB)

Exemplo:

```javascript
background(220);     // cinza claro
fill(255, 0, 0);     // vermelho
stroke(0);           // borda preta
strokeWeight(4);     // borda grossa
ellipse(200, 200, 100, 100);
```
