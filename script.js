let score = 0;
let level = 1;
let lives = 5;
let leftValue, rightValue;
let opSymbol, resultLeft, resultRight;
let gameActive = false;
let timer = 50;
let countdown;

const leftBox = document.getElementById("left");
const rightBox = document.getElementById("right");
const scoreEl = document.getElementById("score");
const levelEl = document.getElementById("level");
const livesEl = document.getElementById("lives");
const messageEl = document.getElementById("message");
const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");

startBtn.addEventListener("click", startGame);
document.addEventListener("keydown", handleKeyPress);

function startGame() {
    gameActive = true;
    startBtn.style.display = "none";
    resetStats();
    generateValues();
}

function resetStats() {
    score = 0;
    level = 1;
    lives = 5;
    updateLives();
    scoreEl.textContent = score;
    levelEl.textContent = level;
}

function generateValues() {
    let max = 10 + level * 3;

    // Choisir le type d’opération selon le niveau
    let operations = ["compare"];
    if (level >= 4) operations.push("+", "-");
    if (level >= 8) operations.push("*");
    if (level >= 13) operations.push("÷");

    opSymbol = operations[Math.floor(Math.random() * operations.length)];

    leftValue = Math.floor(Math.random() * max) + 1;
    rightValue = Math.floor(Math.random() * max) + 1;

    // Calcul des résultats
    switch (opSymbol) {
        case "+": resultLeft = leftValue + rightValue; break;
        case "-": resultLeft = leftValue - rightValue; break;
        case "*": resultLeft = leftValue * rightValue; break;
        case "÷":
            // Division entière uniquement
            rightValue = Math.floor(Math.random() * 9) + 1;
            leftValue = rightValue * (Math.floor(Math.random() * 10) + 1);
            resultLeft = leftValue / rightValue;
            break;
        case "compare":
            resultLeft = leftValue;
            break;
    }

    // Même calcul pour la boîte droite
    let left2 = Math.floor(Math.random() * max) + 1;
    let right2 = Math.floor(Math.random() * max) + 1;

    switch (opSymbol) {
        case "+": resultRight = left2 + right2; break;
        case "-": resultRight = left2 - right2; break;
        case "*": resultRight = left2 * right2; break;
        case "÷":
            right2 = Math.floor(Math.random() * 9) + 1;
            left2 = right2 * (Math.floor(Math.random() * 10) + 1);
            resultRight = left2 / right2;
            break;
        case "compare":
            resultRight = left2;
            break;
    }

    if (opSymbol === "compare") {
        leftBox.textContent = leftValue;
        rightBox.textContent = left2;
    } else {
        leftBox.textContent = `${leftValue} ${opSymbol} ${rightValue}`;
        rightBox.textContent = `${left2} ${opSymbol} ${right2}`;
    }


    leftBox.style.background = "white";
    rightBox.style.background = "white";

    messageEl.textContent = "";
    resetTimer();
}

function resetTimer() {
    clearInterval(countdown);
    timer = 50 - Math.floor(level * 0.8);
    if (timer < 10) timer = 10;

    timerEl.textContent = timer;

    countdown = setInterval(() => {
        timer--;
        timerEl.textContent = timer;

        if (timer <= 0) {
            clearInterval(countdown);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    lives--;
    updateLives();
    messageEl.textContent = "⏳ Temps écoulé !";

    if (lives <= 0) {
        endGame();
    } else {
        setTimeout(generateValues, 1000);
    }
}

function handleKeyPress(event) {
    if (!gameActive) return;

    let correct = false;

    if (event.key === "ArrowLeft") correct = resultLeft > resultRight;
    if (event.key === "ArrowRight") correct = resultRight > resultLeft;
    if (event.key === "ArrowDown") correct = resultLeft === resultRight;

    highlight(correct);

    if (correct) {
        clearInterval(countdown);
        score += 10;
        level++;
        scoreEl.textContent = score;
        levelEl.textContent = level;
        messageEl.textContent = "✔ Bonne réponse !";

        setTimeout(generateValues, 800);
    } else {
        lives--;
        updateLives();
        messageEl.textContent = "❌ Mauvaise réponse !";

        if (lives <= 0) {
            endGame();
        } else {
            setTimeout(generateValues, 1200);
        }
    }
}

function highlight(correct) {
    let color = correct ? "#c8f7c5" : "#f7c5c5";
    leftBox.style.background = color;
    rightBox.style.background = color;
}

function updateLives() {
    let hearts = "";
    for (let i = 0; i < lives; i++) hearts += "❤";
    for (let i = lives; i < 5; i++) hearts += "🖤";
    livesEl.textContent = hearts;
}

function endGame() {
    gameActive = false;
    clearInterval(countdown);
    messageEl.textContent = "💀 Game Over";
    startBtn.textContent = "Rejouer";
    startBtn.style.display = "inline-block";
}
