import Ant from "./ant.js";

const canvas = document.getElementById('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext("2d");


let score = 0;
const ants = [];

// initialization of the ants
for (let i = 0; i < 10; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    ants.push(new Ant(x, y));
}





function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    

    //draw score
    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 30);

    if (ants.length === 0) {
        ctx.fillStyle = "black";
        ctx.font = "40px Arial";
        ctx.fillText("GAME OVER !", canvas.width/2 - 100, canvas.height/2);
        return;
    }

    // main logic here

    for (let i = 0; i < ants.length; i++) {
        for (let j = i + 1; j < ants.length; j++) {
            const ant1 = ants[i];
            const ant2 = ants[j];

            // collision detection formula here
            if (ant1.right > ant2.left && ant1.left < ant2.right &&
                ant1.top < ant2.bottom && ant1.bottom > ant2.top
            ) {
                ant1.directionX *= -1;
                ant1.directionY *= -1;
                ant2.directionX *= -1;
                ant2.directionY *= -1;
            }
        }

        ants[i].checkBorderCollision(canvas);
        ants[i].update();
        ants[i].draw(ctx);
        if(ants[i].isDead && ants[i].opacity <= 0) {
            ants.splice(i, 1);
            i--;
        }
    }

    requestAnimationFrame(gameLoop)
}

gameLoop();

canvas.addEventListener("click", function(event) {
    const mouseX = event.offsetX;
    const mouseY = event.offsetY;

    
for(let i  = 0; i < ants.length; i++) {
    if(ants[i].isPointingAtMe(mouseX, mouseY)) {
        score++;
        
        
    
        
        break;
    }
}
});

setInterval(function() {
    for(let i  = 0; i < ants.length; i++) {
if(!ants[i].isDead) {
    ants[i].imageIndex++;
    if(ants[i].imageIndex > 3) {
        ants[i].imageIndex = 0; 
    }
}
}
}, 100)