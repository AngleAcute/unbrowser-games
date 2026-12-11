// Most basic of the basic
const canvas = document.getElementById("gameCanvas")
const context = canvas.getContext('2d');

// Canvas location
const canvasLeft = canvas.offsetLeft + canvas.clientLeft;
const canvasTop = canvas.offsetTop + canvas.clientTop;

// Audio
const ouch = document.getElementById("deathPlay")
const boom = document.getElementById("audioPlay")
  	

if (localStorage.getItem("alert") === null) {
	alert("PRESS THE FULLSCREEN BUTTON ON THE WEBSITE FOR THE INTENDED EXPERIENCE")	
	alert("SERIOUSLY, PLAY FULLSCREEN USING THE BUTTON ON THE SITE")	
	localStorage.setItem("alert", "alerted");  
}

// Configs
let configHard = {
	startingPlayer: {a:300, b:400, c:40},
	player: {x:300, y:400, size:50},
	startingForce: -10,
	jumpForce: -6,
	bounceForceRange: [5, 7],
	downForceModifier: 0.35,
	sideForce: 5,
}

let configMedium = {
	startingPlayer: {a:300, b:400, c:50},
	player: {x:300, y:400, size:50},
	startingForce: -8,
	jumpForce: -8,
	bounceForceRange: [3, 9],
	downForceModifier: 0.3,
	sideForce: 4,
}

let configEasy = {
	startingPlayer: {a:300, b:300, c:60},
	player: {x:300, y:300, size:60},
	startingForce: -6,
	jumpForce: -8,
	bounceForceRange: [2, 6],
	downForceModifier: 0.2,
	sideForce: 3,
}

let configBrick = {
	startingPlayer: {a:300, b:300, c:55},
	player: {x:300, y:300, size:55},
	startingForce: -20,
	jumpForce: -20,
	bounceForceRange: [1, 4],
	downForceModifier: 1,
	sideForce: 2,
}

let configMoon = {
	startingPlayer: {a:300, b:300, c:70},
	player: {x:300, y:300, size:60},
	startingForce: -5,
	jumpForce: -5,
	bounceForceRange: [5, 6],
	downForceModifier: 0.1,
	sideForce: 2,
}

let configLine = {
	startingPlayer: {a:300, b:400, c:50},
	player: {x:300, y:400, size:50},
	startingForce: -8,
	jumpForce: -8,
	bounceForceRange: [4, 7],
	downForceModifier: 0.3,
	sideForce: 0,
}

let configAntigrav = {
	startingPlayer: {a:300, b:400, c:50},
	player: {x:300, y:400, size:50},
	startingForce: 8,
	jumpForce: 10,
	bounceForceRange: [10, 20],
	downForceModifier: -0.3,
	sideForce: -4,
}

let configPinpoint = {
	startingPlayer: {a:300, b:400, c:20},
	player: {x:300, y:400, size:50},
	startingForce: -8,
	jumpForce: -8,
	bounceForceRange: [3, 9],
	downForceModifier: 0.3,
	sideForce: 4,
}

let configZigZag = {
	startingPlayer: {a:300, b:400, c:50},
	player: {x:300, y:400, size:50},
	startingForce: -8,
	jumpForce: -16,
	bounceForceRange: [10, 10],
	downForceModifier: 0.2,
	sideForce: 11,
}

let gameConfig = configMedium


// Let the games begin
let gameStatus = false



//------------------- CORE GAME -------------------

// Main game loop, needs gameStatus
function gameLoop(){
	drawPlayer()
	// console.log("Player drawn")
	if (gameStatus) {
		// console.log("starter")
		requestAnimationFrame(gameLoop);
	} else {
		// console.log("stopped")
	}
}


// Resets game to config and enables it to start
function reset(){
	downForce = gameConfig.startingForce
	gameConfig.player.x = gameConfig.startingPlayer.a
	gameConfig.player.y = gameConfig.startingPlayer.b
	gameConfig.player.size = gameConfig.startingPlayer.c
}


// Creating the player
function drawPlayer() {
	context.clearRect(0,0,canvas.width,canvas.height)
    context.beginPath()
    context.arc(gameConfig.player.x, gameConfig.player.y, gameConfig.player.size, 0, 2 * Math.PI)
    context.fillStyle = "white"
    context.strokeStyle = "black"
    context.lineWidth = 6
    context.stroke()
    context.fill()
    if (gameConfig.player.y > 800 - gameConfig.player.size){
    	document.getElementById("deathScreen").style.display = "grid"
    	ouch.play()
    	gameStatus = false
    } else{
    	gameConfig.player.y += downForce
		downForce += gameConfig.downForceModifier
		if (gameConfig.player.x < 0 + gameConfig.player.size) {
			gameConfig.sideForce *= -1
			downForce = Math.floor(Math.random() * (gameConfig.bounceForceRange[1] - gameConfig.bounceForceRange[0]) + gameConfig.bounceForceRange[0] - 10)
			console.log(downForce)
			boom.play()
		} else if (gameConfig.player.x > 600 - gameConfig.player.size) {
			gameConfig.sideForce *= -1
			downForce = Math.floor(Math.random() * (gameConfig.bounceForceRange[1] - gameConfig.bounceForceRange[0]) + gameConfig.bounceForceRange[0] - 10)
			boom.play()
		}
		gameConfig.player.x += gameConfig.sideForce
    }
}


// Clicking the circle
canvas.addEventListener('mousedown', function(event) {
    let x = event.pageX - canvasLeft, y = event.pageY - canvasTop;
    // Collision detection between clicked offset and element.
    if (y > gameConfig.player.y - gameConfig.player.size && y < gameConfig.player.y + gameConfig.player.size && x > gameConfig.player.x - gameConfig.player.size && x < gameConfig.player.x + gameConfig.player.size) {
        /*alert('clicked an element'); console.log("girjgi")*/
    	downForce = gameConfig.jumpForce
    	new Audio('./assets/boom.mp3').play()
    } else {console.log("didnt click")}
}, false);



//------------------- BUTTONS -------------------

// Restart game button
document.getElementById("restartButton").addEventListener('click', ()=>{
	timeSpent = 0
	gameStatus = true
	console.log("worked")
	document.getElementById("deathScreen").style.display = "none"
	reset()
	gameLoop()
})

// Start button
document.getElementById("startButton").addEventListener('click', ()=>{
	timeSpent = 0
	gameStatus = true
	console.log("worked")
	document.getElementById("mainMenu").style.display = "none"
	reset()
	gameLoop()
})

// Return to menu button
document.getElementById("menuButton").addEventListener('click', ()=>{
	console.log("worked")
	document.getElementById("mainMenu").style.display = "grid"
	document.getElementById("deathScreen").style.display = "none"
	reset()
})

// Difficulty buttons
document.getElementById("difHard").addEventListener("click", ()=>{gameConfig = configHard; document.getElementById("selectedMode").textContent = "Hard"});
document.getElementById("difMedium").addEventListener("click", ()=>{gameConfig = configMedium; document.getElementById("selectedMode").textContent = "Medium"});
document.getElementById("difEasy").addEventListener("click", ()=>{gameConfig = configEasy; document.getElementById("selectedMode").textContent = "Easy"});
document.getElementById("difBrick").addEventListener("click", ()=>{gameConfig = configBrick; document.getElementById("selectedMode").textContent = "Brick"});
document.getElementById("difMoon").addEventListener("click", ()=>{gameConfig = configMoon; document.getElementById("selectedMode").textContent = "Moon"});
document.getElementById("difLine").addEventListener("click", ()=>{gameConfig = configLine; document.getElementById("selectedMode").textContent = "1D"});
document.getElementById("difAntigrav").addEventListener("click", ()=>{gameConfig = configAntigrav; document.getElementById("selectedMode").textContent = "AntiGrav"});
document.getElementById("difPinpoint").addEventListener("click", ()=>{gameConfig = configPinpoint; document.getElementById("selectedMode").textContent = "Pinpoint"});
document.getElementById("difZigZag").addEventListener("click", ()=>{gameConfig = configZigZag; document.getElementById("selectedMode").textContent = "ZigZag"});


// vjigfsiogjsieo

let timeSpent = 0
let timerContent = document.getElementById("timer")

function tick(){
	if (gameStatus) {
		timeSpent++
		hoursSpent = Math.floor(timeSpent / 3600)
		minutesSpent = Math.floor(timeSpent / 60) - hoursSpent
		secondsSpent = timeSpent - minutesSpent * 60

		timerContent.textContent = String(hoursSpent).padStart(2,0) + ":" + String(minutesSpent).padStart(2,0) + ":" + String(secondsSpent).padStart(2,0)
	}
}
setInterval(tick, 1000)
