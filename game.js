const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 400;

// Player
const player = {
    x: 50,
    y: 300,
    width: 40,
    height: 50,
    color: "red",
    dx: 0,
    dy: 0,
    speed: 5,
    jumpPower: 15,
    grounded: false
};

// Gravity
const gravity = 0.8;

// Platforms (Map)
const platforms = [
    {x: 0, y: 350, width: 800, height: 50},
    {x: 200, y: 280, width: 120, height: 20},
    {x: 400, y: 250, width: 120, height: 20},
    {x: 600, y: 220, width: 120, height: 20}
];

// Enemy NPC
const enemy = {
    x: 500,
    y: 310,
    width: 40,
    height: 40,
    color: "green",
    dx: 2
};

// Controls
const keys = {};

document.addEventListener("keydown", e => {
    keys[e.code] = true;
});

document.addEventListener("keyup", e => {
    keys[e.code] = false;
});

// Collision
function collision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// Update
function update() {
    // Movement
    if (keys["ArrowRight"]) player.dx = player.speed;
    else if (keys["ArrowLeft"]) player.dx = -player.speed;
    else player.dx = 0;

    // Jump
    if (keys["Space"] && player.grounded) {
        player.dy = -player.jumpPower;
        player.grounded = false;
    }

    // Apply gravity
    player.dy += gravity;
    player.x += player.dx;
    player.y += player.dy;

    // Platform collision
    player.grounded = false;
    platforms.forEach(platform => {
        if (collision(player, platform)) {
            player.y = platform.y - player.height;
            player.dy = 0;
            player.grounded = true;
        }
    });

    // Enemy movement
    enemy.x += enemy.dx;
    if (enemy.x <= 450 || enemy.x >= 650) {
        enemy.dx *= -1;
    }

    // Player hits enemy
    if (collision(player, enemy)) {
        alert("Game Over!");
        document.location.reload();
    }
}

// Draw
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw platforms
    ctx.fillStyle = "brown";
    platforms.forEach(platform => {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
    });

    // Draw enemy
    ctx.fillStyle = enemy.color;
    ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
}

// Game Loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();