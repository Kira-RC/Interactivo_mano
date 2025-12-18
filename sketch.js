let handPose;
let video;
let hands = [];
let particulas = [];
let mensaje = "👋 Muestra tu mano para empezar";

function preload() {
  handPose = ml5.handPose({ flipped: true });
}

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO, { flipped: true });
  video.size(640, 480);
  video.hide();
  handPose.detectStart(video, gotHands);
}

function draw() {
  image(video, 0, 0, width, height);

  if (hands.length > 0) {
    let hand = hands[0];

    // Puntos clave
    let pIndice = hand.index_finger_tip;
    let pMedio = hand.middle_finger_tip;
    let pAnular = hand.ring_finger_tip;
    
    let bIndice = hand.index_finger_pip;
    let bMedio = hand.middle_finger_pip;
    let bAnular = hand.ring_finger_pip;

    // Estados de los dedos
    let indiceUp = pIndice.y < bIndice.y;
    let medioUp = pMedio.y < bMedio.y;
    let anularUp = pAnular.y < bAnular.y;

    // --- LÓGICA DE GESTOS Y MENSAJES ---
    
    if (indiceUp && medioUp && anularUp) {
      // CASO PALMA
      crearParticula(pMedio.x, pMedio.y, color(255, 255, 0), "circulo");
      mensaje = "🖐️ ¡PALMA ABIERTA! (Círculos amarillos)";
    } 
    else if (indiceUp && medioUp && !anularUp) {
      // CASO DOS DEDOS
      crearParticula(pIndice.x, pIndice.y, color(255, 0, 0), "cuadrado");
      crearParticula(pMedio.x, pMedio.y, color(255, 0, 0), "cuadrado");
      mensaje = "✌️ ¡DOS DEDOS! (Cuadrados rojos)";
    } 
    else if (indiceUp && !medioUp) {
      // CASO UN DEDO
      crearParticula(pIndice.x, pIndice.y, color(0, 255, 255), "circulo");
      mensaje = "☝️ ¡DEDO ÍNDICE! (Círculos celestes)";
    } 
    else {
      mensaje = "Mueve tus dedos para ver los efectos";
    }
  } else {
    mensaje = "👋 Muestra tu mano para empezar";
  }

  // Dibujar y actualizar partículas
  actualizarParticulas();

  // --- DIBUJAR TEXTO INFORMATIVO ---
  dibujarInterfaz();
}

function actualizarParticulas() {
  for (let i = particulas.length - 1; i >= 0; i--) {
    let p = particulas[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vida -= 8;

    noStroke();
    fill(red(p.color), green(p.color), blue(p.color), p.vida);
    
    if (p.forma === "cuadrado") {
      rectMode(CENTER);
      rect(p.x, p.y, p.tam, p.tam);
    } else {
      circle(p.x, p.y, p.tam);
    }

    if (p.vida <= 0) {
      particulas.splice(i, 1);
    }
  }
}

function dibujarInterfaz() {
  // Fondo oscuro para el texto (opcional, para que se lea mejor)
  fill(0, 150);
  noStroke();
  rectMode(CORNER);
  rect(0, height - 40, width, 40);

  // Texto
  fill(255);
  textSize(20);
  textAlign(CENTER, CENTER);
  text(mensaje, width / 2, height - 20);
}

function crearParticula(x, y, col, tipoForma) {
  if (particulas.length < 60) {
    particulas.push({
      x: x, y: y,
      vx: random(-3, 3),
      vy: random(-3, 3),
      tam: random(8, 15),
      vida: 255,
      color: col,
      forma: tipoForma
    });
  }
}

function gotHands(results) {
  hands = results;
}