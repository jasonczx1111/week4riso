function setup() {
    createCanvas(600, 600);
    frameRate(20); 
    noFill();
}

function draw() {
    background(240, 240, 240); 

    stroke(20); 
    for (var i = 0; i < 3000; i++) {
        var x = randomGaussian(width / 2, 200);
        var y = random(0, height);
        point(x, y);
    }

    translate(width / 2, height / 2);

    stroke(64, 64, 255);
    for (var i = 0; i < 3500; i++) {

        var radius = max(random(0, 150), random(0, 150));
        var angle = random(0, TWO_PI);

        var x = cos(angle) * radius + 10;
        var y = sin(angle) * radius + 10;
        point(x, y);
    }

    stroke(255, 64, 64);
    for (var i = 0; i < 4000; i++) {

        var radius = sqrt(random(0, 1)) * 140;
        var angle = random(0, TWO_PI);

        var x = cos(angle) * radius;
        var y = sin(angle) * radius;
        point(x, y);
    }

    stroke(50);
    push();
    rotate(PI / 4); 
    for (var i = 0; i < 1500; i++) {
        var angle = random(0, TWO_PI);
        var dist = random(190, 210); 

        var x = cos(angle) * dist;
        var y = sin(angle) * (dist * 0.3);

        if (random() > 0.5) {
            point(x, y);
        }
    }
    pop();
}