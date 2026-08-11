/* =====================================================
   NIGHTFALL
   SURVIVAL HORROR
===================================================== */


/* =====================================================
   CANVAS
===================================================== */

const canvas =
    document.getElementById(
        "gameCanvas"
    );

const ctx =
    canvas.getContext("2d");


function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}


window.addEventListener(
    "resize",
    resizeCanvas
);

resizeCanvas();


/* =====================================================
   SCREENS
===================================================== */

const menu =
    document.getElementById(
        "menu"
    );

const game =
    document.getElementById(
        "game"
    );

const gameOver =
    document.getElementById(
        "gameOver"
    );

const winScreen =
    document.getElementById(
        "winScreen"
    );


const startBtn =
    document.getElementById(
        "startBtn"
    );

const restartBtn =
    document.getElementById(
        "restartBtn"
    );

const againBtn =
    document.getElementById(
        "againBtn"
    );

const gameOverMenuBtn =
    document.getElementById(
        "gameOverMenuBtn"
    );

const winMenuBtn =
    document.getElementById(
        "winMenuBtn"
    );


/* =====================================================
   HUD
===================================================== */

const healthBar =
    document.getElementById(
        "healthBar"
    );

const batteryBar =
    document.getElementById(
        "batteryBar"
    );

const keyStatus =
    document.getElementById(
        "keyStatus"
    );

const message =
    document.getElementById(
        "message"
    );


/* =====================================================
   PAUSE
===================================================== */

const pauseBtn =
    document.getElementById(
        "pauseBtn"
    );

const pauseMenu =
    document.getElementById(
        "pauseMenu"
    );

const resumeBtn =
    document.getElementById(
        "resumeBtn"
    );

const pauseRestartBtn =
    document.getElementById(
        "pauseRestartBtn"
    );

const exitBtn =
    document.getElementById(
        "exitBtn"
    );


let paused = false;


/* =====================================================
   MOBILE
===================================================== */

const joystick =
    document.getElementById(
        "joystick"
    );

const joystickKnob =
    document.getElementById(
        "joystickKnob"
    );

const flashlightBtn =
    document.getElementById(
        "flashlightBtn"
    );

const interactBtn =
    document.getElementById(
        "interactBtn"
    );


/* =====================================================
   AUDIO
===================================================== */

let audioContext = null;

let masterGain = null;


function initAudio() {

    if (audioContext) {

        return;

    }


    audioContext =
        new (
            window.AudioContext ||
            window.webkitAudioContext
        )();


    masterGain =
        audioContext.createGain();


    masterGain.gain.value =
        0.15;


    masterGain.connect(
        audioContext.destination
    );

}


/* =====================================================
   SOUND
===================================================== */

function sound(
    frequency,
    duration,
    type = "sine",
    volume = 0.2
) {

    if (!audioContext) {

        return;

    }


    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();


    oscillator.type =
        type;


    oscillator.frequency.setValueAtTime(
        frequency,
        audioContext.currentTime
    );


    gain.gain.setValueAtTime(
        volume,
        audioContext.currentTime
    );


    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime +
        duration
    );


    oscillator.connect(gain);

    gain.connect(masterGain);


    oscillator.start();


    oscillator.stop(
        audioContext.currentTime +
        duration
    );

}


/* =====================================================
   HORROR SOUND
===================================================== */

function horrorSound() {

    if (!audioContext) {

        return;

    }


    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();


    oscillator.type =
        "sawtooth";


    oscillator.frequency.setValueAtTime(
        80,
        audioContext.currentTime
    );


    oscillator.frequency.exponentialRampToValueAtTime(
        25,
        audioContext.currentTime +
        1.5
    );


    gain.gain.setValueAtTime(
        0.001,
        audioContext.currentTime
    );


    gain.gain.exponentialRampToValueAtTime(
        0.25,
        audioContext.currentTime +
        0.4
    );


    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime +
        1.5
    );


    oscillator.connect(gain);

    gain.connect(masterGain);


    oscillator.start();


    oscillator.stop(
        audioContext.currentTime +
        1.5
    );

}


/* =====================================================
   GAME STATE
===================================================== */

let running = false;

let gameWon = false;

let health = 100;

let battery = 100;

let hasKey = false;

let flashlightOn = true;


/* =====================================================
   WORLD
===================================================== */

const WORLD_WIDTH =
    2200;

const WORLD_HEIGHT =
    1500;


/* =====================================================
   PLAYER
===================================================== */

const player = {

    x: 300,

    y: 300,

    radius: 16,

    speed: 2.8,

    angle: 0

};


/* =====================================================
   MONSTER
===================================================== */

const monster = {

    x: 1800,

    y: 1100,

    radius: 24,

    speed: 0.65,

    active: true,

    detectionDistance: 500

};


/* =====================================================
   EXIT
===================================================== */

const exit = {

    x: 2050,

    y: 1300,

    width: 100,

    height: 140,

    open: false

};


/* =====================================================
   KEY
===================================================== */

const key = {

    x: 1600,

    y: 350,

    radius: 10,

    collected: false

};


/* =====================================================
   BATTERIES
===================================================== */

const batteries = [

    {
        x: 650,
        y: 500,
        collected: false
    },

    {
        x: 1100,
        y: 1100,
        collected: false
    },

    {
        x: 1750,
        y: 700,
        collected: false
    }

];


/* =====================================================
   WALLS
===================================================== */

const walls = [

    {
        x: 0,
        y: 0,
        width: WORLD_WIDTH,
        height: 40
    },

    {
        x: 0,
        y: WORLD_HEIGHT - 40,
        width: WORLD_WIDTH,
        height: 40
    },

    {
        x: 0,
        y: 0,
        width: 40,
        height: WORLD_HEIGHT
    },

    {
        x: WORLD_WIDTH - 40,
        y: 0,
        width: 40,
        height: WORLD_HEIGHT
    },


    {
        x: 400,
        y: 40,
        width: 40,
        height: 350
    },

    {
        x: 400,
        y: 520,
        width: 40,
        height: 400
    },


    {
        x: 800,
        y: 300,
        width: 40,
        height: 600
    },


    {
        x: 1200,
        y: 40,
        width: 40,
        height: 400
    },

    {
        x: 1200,
        y: 600,
        width: 40,
        height: 500
    },


    {
        x: 1500,
        y: 300,
        width: 400,
        height: 40
    },


    {
        x: 1500,
        y: 300,
        width: 40,
        height: 350
    },


    {
        x: 1850,
        y: 650,
        width: 40,
        height: 450
    },


    {
        x: 1000,
        y: 1300,
        width: 500,
        height: 40
    }

];


/* =====================================================
   KEYBOARD INPUT
===================================================== */

const keysPressed = {};


window.addEventListener(
    "keydown",
    event => {

        keysPressed[
            event.key.toLowerCase()
        ] = true;


        if (
            event.key === "Escape"
        ) {

            if (running) {

                if (paused) {

                    resumeGame();

                }
                else {

                    pauseGame();

                }

            }

        }

    }
);


window.addEventListener(
    "keyup",
    event => {

        keysPressed[
            event.key.toLowerCase()
        ] = false;

    }
);


/* =====================================================
   JOYSTICK
===================================================== */

let joystickActive =
    false;

let joystickX = 0;

let joystickY = 0;


function updateJoystick(
    clientX,
    clientY
) {

    const rect =
        joystick.getBoundingClientRect();


    const centerX =
        rect.left +
        rect.width / 2;


    const centerY =
        rect.top +
        rect.height / 2;


    let dx =
        clientX -
        centerX;


    let dy =
        clientY -
        centerY;


    const max =
        rect.width / 2 -
        27;


    const distance =
        Math.sqrt(
            dx * dx +
            dy * dy
        );


    if (distance > max) {

        dx =
            dx / distance *
            max;

        dy =
            dy / distance *
            max;

    }


    joystickX =
        dx / max;

    joystickY =
        dy / max;


    joystickKnob.style.left =
        `calc(50% + ${dx}px)`;


    joystickKnob.style.top =
        `calc(50% + ${dy}px)`;

}


function resetJoystick() {

    joystickActive =
        false;

    joystickX = 0;

    joystickY = 0;


    joystickKnob.style.left =
        "50%";

    joystickKnob.style.top =
        "50%";

}


joystick.addEventListener(
    "touchstart",
    event => {

        event.preventDefault();

        joystickActive =
            true;


        const touch =
            event.touches[0];


        updateJoystick(
            touch.clientX,
            touch.clientY
        );

    },
    {
        passive: false
    }
);


joystick.addEventListener(
    "touchmove",
    event => {

        event.preventDefault();


        if (!joystickActive) {

            return;

        }


        const touch =
            event.touches[0];


        updateJoystick(
            touch.clientX,
            touch.clientY
        );

    },
    {
        passive: false
    }
);


joystick.addEventListener(
    "touchend",
    resetJoystick
);


/* =====================================================
   FLASHLIGHT
===================================================== */

function toggleFlashlight() {

    if (battery <= 0) {

        flashlightOn =
            false;

        return;

    }


    flashlightOn =
        !flashlightOn;


    sound(
        flashlightOn
            ? 500
            : 120,

        0.08,

        "square",

        0.08
    );

}


flashlightBtn.addEventListener(
    "click",
    toggleFlashlight
);


/* =====================================================
   START GAME
===================================================== */

startBtn.addEventListener(
    "click",
    startGame
);


restartBtn.addEventListener(
    "click",
    startGame
);


againBtn.addEventListener(
    "click",
    startGame
);


function startGame() {

    initAudio();


    if (
        audioContext.state ===
        "suspended"
    ) {

        audioContext.resume();

    }


    menu.style.display =
        "none";


    gameOver.style.display =
        "none";


    winScreen.style.display =
        "none";


    game.style.display =
        "block";


    pauseMenu.style.display =
        "none";


    paused = false;


    resetGame();


    running = true;


    showMessage(
        "FIND THE KEY"
    );


    horrorSound();

}


/* =====================================================
   RESET GAME
===================================================== */

function resetGame() {

    player.x = 300;

    player.y = 300;

    player.angle = 0;


    monster.x = 1800;

    monster.y = 1100;

    monster.active = true;


    health = 100;

    battery = 100;


    hasKey = false;

    flashlightOn = true;


    key.collected =
        false;


    batteries.forEach(
        item => {

            item.collected =
                false;

        }
    );


    exit.open =
        false;


    updateHUD();

}


/* =====================================================
   PAUSE
===================================================== */

function pauseGame() {

    if (!running) {

        return;

    }


    paused = true;


    pauseMenu.style.display =
        "flex";

}


/* =====================================================
   RESUME
===================================================== */

function resumeGame() {

    paused = false;


    pauseMenu.style.display =
        "none";

}


/* =====================================================
   RESTART FROM PAUSE
===================================================== */

function restartFromPause() {

    paused = false;


    pauseMenu.style.display =
        "none";


    resetGame();


    running = true;


    showMessage(
        "FIND THE KEY"
    );

}


/* =====================================================
   EXIT TO MAIN MENU
===================================================== */

function exitToMenu() {

    paused = false;

    running = false;


    pauseMenu.style.display =
        "none";


    game.style.display =
        "none";


    gameOver.style.display =
        "none";


    winScreen.style.display =
        "none";


    menu.style.display =
        "flex";

}


/* =====================================================
   PAUSE BUTTON EVENTS
===================================================== */

pauseBtn.addEventListener(
    "click",
    pauseGame
);


resumeBtn.addEventListener(
    "click",
    resumeGame
);


pauseRestartBtn.addEventListener(
    "click",
    restartFromPause
);


exitBtn.addEventListener(
    "click",
    exitToMenu
);


/* =====================================================
   GAME OVER / WIN MENU BUTTONS
===================================================== */

gameOverMenuBtn.addEventListener(
    "click",
    exitToMenu
);


winMenuBtn.addEventListener(
    "click",
    exitToMenu
);


/* =====================================================
   HUD
===================================================== */

function updateHUD() {

    healthBar.style.width =
        health + "%";


    batteryBar.style.width =
        battery + "%";


    keyStatus.textContent =
        hasKey
            ? "🔑 KEY FOUND"
            : "🔑 NO KEY";

}


/* =====================================================
   MESSAGE
===================================================== */

let messageTimer = null;


function showMessage(
    text,
    duration = 2000
) {

    message.textContent =
        text;


    message.style.opacity =
        "1";


    clearTimeout(
        messageTimer
    );


    messageTimer =
        setTimeout(
            () => {

                message.style.opacity =
                    "0";

            },
            duration
        );

}


/* =====================================================
   DISTANCE
===================================================== */

function distance(
    x1,
    y1,
    x2,
    y2
) {

    return Math.sqrt(
        Math.pow(
            x2 - x1,
            2
        ) +
        Math.pow(
            y2 - y1,
            2
        )
    );

}


/* =====================================================
   COLLISION
===================================================== */

function circleRectCollision(
    cx,
    cy,
    radius,
    rect
) {

    const nearestX =
        Math.max(
            rect.x,
            Math.min(
                cx,
                rect.x +
                rect.width
            )
        );


    const nearestY =
        Math.max(
            rect.y,
            Math.min(
                cy,
                rect.y +
                rect.height
            )
        );


    const dx =
        cx -
        nearestX;


    const dy =
        cy -
        nearestY;


    return (
        dx * dx +
        dy * dy
    ) <
        radius * radius;

}


/* =====================================================
   PLAYER MOVEMENT
===================================================== */

function canMoveTo(
    x,
    y
) {

    for (
        const wall of walls
    ) {

        if (
            circleRectCollision(
                x,
                y,
                player.radius,
                wall
            )
        ) {

            return false;

        }

    }


    return (
        x > 50 &&
        x <
            WORLD_WIDTH -
            50 &&

        y > 50 &&
        y <
            WORLD_HEIGHT -
            50
    );

}


/* =====================================================
   UPDATE PLAYER
===================================================== */

function updatePlayer() {

    let dx = 0;

    let dy = 0;


    if (
        keysPressed["w"] ||
        keysPressed["arrowup"]
    ) {

        dy -= 1;

    }


    if (
        keysPressed["s"] ||
        keysPressed["arrowdown"]
    ) {

        dy += 1;

    }


    if (
        keysPressed["a"] ||
        keysPressed["arrowleft"]
    ) {

        dx -= 1;

    }


    if (
        keysPressed["d"] ||
        keysPressed["arrowright"]
    ) {

        dx += 1;

    }


    if (joystickActive) {

        dx += joystickX;

        dy += joystickY;

    }


    const length =
        Math.sqrt(
            dx * dx +
            dy * dy
        );


    if (length > 0) {

        dx /= length;

        dy /= length;


        const newX =
            player.x +
            dx *
            player.speed;


        const newY =
            player.y +
            dy *
            player.speed;


        if (
            canMoveTo(
                newX,
                player.y
            )
        ) {

            player.x =
                newX;

        }


        if (
            canMoveTo(
                player.x,
                newY
            )
        ) {

            player.y =
                newY;

        }


        player.angle =
            Math.atan2(
                dy,
                dx
            );

    }

}


/* =====================================================
   BATTERY
===================================================== */

let lastBatteryTime =
    0;


function updateBattery() {

    if (!flashlightOn) {

        return;

    }


    const now =
        performance.now();


    if (
        now -
        lastBatteryTime <
        100
    ) {

        return;

    }


    lastBatteryTime =
        now;


    battery -=
        0.03;


    if (battery <= 0) {

        battery = 0;

        flashlightOn =
            false;


        showMessage(
            "THE FLASHLIGHT DIED"
        );


        horrorSound();

    }


    updateHUD();

}


/* =====================================================
   KEY
===================================================== */

function checkKey() {

    if (key.collected) {

        return;

    }


    const d =
        distance(
            player.x,
            player.y,
            key.x,
            key.y
        );


    if (d < 45) {

        key.collected =
            true;


        hasKey =
            true;


        updateHUD();


        sound(
            700,
            0.3,
            "sine",
            0.15
        );


        showMessage(
            "YOU FOUND THE KEY"
        );


        exit.open =
            true;


        setTimeout(
            () => {

                if (running) {

                    showMessage(
                        "THE EXIT IS OPEN"
                    );

                }

            },
            1800
        );

    }

}


/* =====================================================
   BATTERIES
===================================================== */

function checkBatteries() {

    batteries.forEach(
        item => {

            if (
                item.collected
            ) {

                return;

            }


            const d =
                distance(
                    player.x,
                    player.y,
                    item.x,
                    item.y
                );


            if (d < 40) {

                item.collected =
                    true;


                battery +=
                    35;


                if (
                    battery > 100
                ) {

                    battery =
                        100;

                }


                updateHUD();


                sound(
                    900,
                    0.2,
                    "sine",
                    0.12
                );


                showMessage(
                    "BATTERY +35"
                );

            }

        }
    );

}


/* =====================================================
   MONSTER AI
===================================================== */

function updateMonster() {

    if (
        !monster.active
    ) {

        return;

    }


    const d =
        distance(
            monster.x,
            monster.y,
            player.x,
            player.y
        );


    let speed =
        monster.speed;


    if (!flashlightOn) {

        speed *=
            1.35;

    }


    if (
        d <
        monster.detectionDistance
    ) {

        const dx =
            player.x -
            monster.x;


        const dy =
            player.y -
            monster.y;


        const length =
            Math.sqrt(
                dx * dx +
                dy * dy
            );


        if (length > 0) {

            monster.x +=
                (
                    dx /
                    length
                ) *
                speed;


            monster.y +=
                (
                    dy /
                    length
                ) *
                speed;

        }


        if (
            d < 300 &&
            Math.random() < 0.01
        ) {

            horrorSound();

        }

    }


    if (d < 45) {

        health -=
            0.25;


        if (health < 0) {

            health = 0;

        }


        updateHUD();


        if (
            Math.random() <
            0.015
        ) {

            horrorSound();

        }


        if (
            health <= 0
        ) {

            loseGame();

        }

    }

}


/* =====================================================
   EXIT
===================================================== */

function checkExit() {

    const centerX =
        exit.x +
        exit.width / 2;


    const centerY =
        exit.y +
        exit.height / 2;


    const d =
        distance(
            player.x,
            player.y,
            centerX,
            centerY
        );


    if (d < 90) {

        if (hasKey) {

            winGame();

        }
        else {

            showMessage(
                "THE DOOR IS LOCKED"
            );

        }

    }

}


/* =====================================================
   INTERACT
===================================================== */

interactBtn.addEventListener(
    "click",
    () => {

        checkKey();

        checkBatteries();

        checkExit();

    }
);


/* =====================================================
   DESKTOP INTERACTION
===================================================== */

window.addEventListener(
    "keydown",
    event => {

        if (
            event.key.toLowerCase()
            === "e"
        ) {

            checkKey();

            checkBatteries();

            checkExit();

        }


        if (
            event.key.toLowerCase()
            === "f"
        ) {

            toggleFlashlight();

        }

    }
);


/* =====================================================
   CAMERA
===================================================== */

function getCamera() {

    let cameraX =
        player.x -
        canvas.width / 2;


    let cameraY =
        player.y -
        canvas.height / 2;


    cameraX =
        Math.max(
            0,
            Math.min(
                cameraX,
                WORLD_WIDTH -
                canvas.width
            )
        );


    cameraY =
        Math.max(
            0,
            Math.min(
                cameraY,
                WORLD_HEIGHT -
                canvas.height
            )
        );


    return {

        x: cameraX,

        y: cameraY

    };

}


/* =====================================================
   FLOOR
===================================================== */

function drawFloor(
    camera
) {

    ctx.fillStyle =
        "#0b0b0b";


    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.strokeStyle =
        "#111";


    ctx.lineWidth =
        1;


    const gridSize =
        80;


    const startX =
        -(
            camera.x %
            gridSize
        );


    const startY =
        -(
            camera.y %
            gridSize
        );


    for (
        let x = startX;
        x < canvas.width;
        x += gridSize
    ) {

        ctx.beginPath();


        ctx.moveTo(
            x,
            0
        );


        ctx.lineTo(
            x,
            canvas.height
        );


        ctx.stroke();

    }


    for (
        let y = startY;
        y < canvas.height;
        y += gridSize
    ) {

        ctx.beginPath();


        ctx.moveTo(
            0,
            y
        );


        ctx.lineTo(
            canvas.width,
            y
        );


        ctx.stroke();

    }

}


/* =====================================================
   WALLS
===================================================== */

function drawWalls(
    camera
) {

    walls.forEach(
        wall => {

            ctx.fillStyle =
                "#181818";


            ctx.fillRect(
                wall.x -
                    camera.x,

                wall.y -
                    camera.y,

                wall.width,

                wall.height
            );


            ctx.strokeStyle =
                "#292929";


            ctx.strokeRect(
                wall.x -
                    camera.x,

                wall.y -
                    camera.y,

                wall.width,

                wall.height
            );

        }
    );

}


/* =====================================================
   EXIT DRAW
===================================================== */

function drawExit(
    camera
) {

    const x =
        exit.x -
        camera.x;


    const y =
        exit.y -
        camera.y;


    ctx.fillStyle =
        exit.open
            ? "#444"
            : "#161616";


    ctx.fillRect(
        x,
        y,
        exit.width,
        exit.height
    );


    ctx.strokeStyle =
        exit.open
            ? "#aaa"
            : "#333";


    ctx.lineWidth =
        3;


    ctx.strokeRect(
        x,
        y,
        exit.width,
        exit.height
    );


    ctx.fillStyle =
        exit.open
            ? "#ccc"
            : "#555";


    ctx.font =
        "12px Arial";


    ctx.textAlign =
        "center";


    ctx.fillText(
        exit.open
            ? "EXIT"
            : "LOCKED",

        x +
            exit.width / 2,

        y +
            exit.height / 2
    );

}


/* =====================================================
   KEY DRAW
===================================================== */

function drawKey(
    camera
) {

    if (key.collected) {

        return;

    }


    const x =
        key.x -
        camera.x;


    const y =
        key.y -
        camera.y;


    ctx.save();


    ctx.translate(
        x,
        y
    );


    ctx.rotate(
        performance.now() /
        700
    );


    ctx.strokeStyle =
        "#ddd";


    ctx.lineWidth =
        4;


    ctx.beginPath();


    ctx.arc(
        0,
        0,
        8,
        0,
        Math.PI * 2
    );


    ctx.stroke();


    ctx.beginPath();


    ctx.moveTo(
        7,
        0
    );


    ctx.lineTo(
        22,
        0
    );


    ctx.lineTo(
        22,
        7
    );


    ctx.moveTo(
        16,
        0
    );


    ctx.lineTo(
        16,
        6
    );


    ctx.stroke();


    ctx.restore();

}


/* =====================================================
   BATTERY DRAW
===================================================== */

function drawBatteries(
    camera
) {

    batteries.forEach(
        item => {

            if (
                item.collected
            ) {

                return;

            }


            const x =
                item.x -
                camera.x;


            const y =
                item.y -
                camera.y;


            ctx.fillStyle =
                "#aaa";


            ctx.fillRect(
                x - 8,
                y - 14,
                16,
                28
            );


            ctx.fillStyle =
                "#222";


            ctx.fillRect(
                x - 5,
                y - 8,
                10,
                16
            );


            ctx.fillStyle =
                "#ddd";


            ctx.fillRect(
                x - 4,
                y - 18,
                8,
                4
            );

        }
    );

}


/* =====================================================
   MONSTER DRAW
===================================================== */

function drawMonster(
    camera
) {

    if (
        !monster.active
    ) {

        return;

    }


    const x =
        monster.x -
        camera.x;


    const y =
        monster.y -
        camera.y;


    ctx.save();


    ctx.translate(
        x,
        y
    );


    ctx.fillStyle =
        "rgba(0,0,0,0.8)";


    ctx.beginPath();


    ctx.ellipse(
        0,
        22,
        32,
        12,
        0,
        0,
        Math.PI * 2
    );


    ctx.fill();


    ctx.fillStyle =
        "#050505";


    ctx.beginPath();


    ctx.arc(
        0,
        5,
        25,
        0,
        Math.PI * 2
    );


    ctx.fill();


    ctx.beginPath();


    ctx.arc(
        0,
        -20,
        19,
        0,
        Math.PI * 2
    );


    ctx.fill();


    ctx.fillStyle =
        "#aaa";


    ctx.beginPath();


    ctx.arc(
        -7,
        -22,
        3,
        0,
        Math.PI * 2
    );


    ctx.arc(
        7,
        -22,
        3,
        0,
        Math.PI * 2
    );


    ctx.fill();


    ctx.strokeStyle =
        "#777";


    ctx.lineWidth =
        2;


    ctx.beginPath();


    ctx.arc(
        0,
        -12,
        8,
        0,
        Math.PI
    );


    ctx.stroke();


    ctx.restore();

}


/* =====================================================
   PLAYER DRAW
===================================================== */

function drawPlayer(
    camera
) {

    const x =
        player.x -
        camera.x;


    const y =
        player.y -
        camera.y;


    ctx.save();


    ctx.translate(
        x,
        y
    );


    ctx.fillStyle =
        "#ccc";


    ctx.beginPath();


    ctx.arc(
        0,
        0,
        player.radius,
        0,
        Math.PI * 2
    );


    ctx.fill();


    ctx.strokeStyle =
        "#fff";


    ctx.lineWidth =
        3;


    ctx.beginPath();


    ctx.moveTo(
        0,
        0
    );


    ctx.lineTo(
        Math.cos(
            player.angle
        ) * 25,

        Math.sin(
            player.angle
        ) * 25
    );


    ctx.stroke();


    ctx.restore();

}


/* =====================================================
   FLASHLIGHT
===================================================== */

function drawFlashlight(
    camera
) {

    if (!flashlightOn) {

        return;

    }


    const px =
        player.x -
        camera.x;


    const py =
        player.y -
        camera.y;


    ctx.save();


    ctx.fillStyle =
        "rgba(0,0,0,0.93)";


    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    const gradient =
        ctx.createRadialGradient(
            px,
            py,
            30,
            px,
            py,
            280
        );


    gradient.addColorStop(
        0,
        "rgba(0,0,0,1)"
    );


    gradient.addColorStop(
        0.4,
        "rgba(0,0,0,0.85)"
    );


    gradient.addColorStop(
        1,
        "rgba(0,0,0,0)"
    );


    ctx.globalCompositeOperation =
        "destination-out";


    ctx.fillStyle =
        gradient;


    ctx.beginPath();


    ctx.arc(
        px,
        py,
        300,
        0,
        Math.PI * 2
    );


    ctx.fill();


    ctx.globalCompositeOperation =
        "destination-out";


    ctx.beginPath();


    ctx.moveTo(
        px,
        py
    );


    const spread =
        0.45;


    ctx.arc(
        px,
        py,
        500,

        player.angle -
            spread,

        player.angle +
            spread
    );


    ctx.closePath();


    ctx.fill();


    ctx.restore();

}


/* =====================================================
   DRAW
===================================================== */

function draw() {

    if (!running) {

        return;

    }


    const camera =
        getCamera();


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    drawFloor(
        camera
    );


    drawWalls(
        camera
    );


    drawExit(
        camera
    );


    drawKey(
        camera
    );


    drawBatteries(
        camera
    );


    drawMonster(
        camera
    );


    drawPlayer(
        camera
    );


    drawFlashlight(
        camera
    );

}


/* =====================================================
   GAME LOOP
===================================================== */

function gameLoop() {

    if (
        running &&
        !paused
    ) {

        updatePlayer();

        updateBattery();

        checkKey();

        checkBatteries();

        checkExit();

        updateMonster();

        draw();

    }


    requestAnimationFrame(
        gameLoop
    );

}


gameLoop();


/* =====================================================
   LOSE
===================================================== */

function loseGame() {

    if (!running) {

        return;

    }


    running = false;

    paused = false;


    pauseMenu.style.display =
        "none";


    horrorSound();


    game.style.display =
        "none";


    gameOver.style.display =
        "flex";

}


/* =====================================================
   WIN
===================================================== */

function winGame() {

    if (!running) {

        return;

    }


    running = false;

    paused = false;

    gameWon = true;


    pauseMenu.style.display =
        "none";


    sound(
        800,
        0.5,
        "sine",
        0.2
    );


    game.style.display =
        "none";


    winScreen.style.display =
        "flex";

}