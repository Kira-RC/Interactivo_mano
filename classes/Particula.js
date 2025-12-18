class Particula {
    constructor(_x, _y, _tipo) {
        this.pos = createVector(_x, _y);
        this.tipo = _tipo;
        this.vel = p5.Vector.random2D().mult(random(2, 5));
        this.tVida = 100;
        this.colorBase = this.asignarColor();
    }

    asignarColor() {
        if (this.tipo === 'indice') return color(0, 255, 200);
        if (this.tipo === 'palma') return color(255, 255, 0); // Amarillo
        if (this.tipo === 'puno') return color(255, 50, 0); // Rojo
        return color(255);
    }

    update() {
        this.pos.add(this.vel);
        this.tVida -= 4;
    }

    display() {
        noStroke();
        fill(red(this.colorBase), green(this.colorBase), blue(this.colorBase), this.tVida);
        
        if (this.tipo === 'palma') {
            circle(this.pos.x, this.pos.y, 15);
        } else {
            // Estrellas para Índice y Puño
            push();
            translate(this.pos.x, this.pos.y);
            rotate(frameCount * 0.1);
            rectMode(CENTER);
            rect(0, 0, 10, 10); // Un cuadrado rotando parece una estrella simple
            pop();
        }
    }
}