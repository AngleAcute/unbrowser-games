welcomeMessages = [
	"Human slop perfected",
	"The bestest games",
	"What can I say, I guess I'm just awesome",
	"When the fajitas come out *SIZZLING*",
	"Who are you?",
	"Unbrowser? More like uncool >:)",
	"Wassup fam",
	"I'm thinking pizza, how 'bout you?",
	"GRAAAHHHH",
	"GTA 6 rigged GOTY away from Unbrowser tbh",
	"Mamma mia!",
	"Big thanks to the contributors",
	"All my homies hate AI",
	"Entirely AI-free!",
	"Welcome to the Unbrowser!",
	"Unblocked browser? Unbrowser blocked.",
	"I love eating food",
	"Hello there",
	"It's a brand risk to work with me",
	"Music is cool",
	"*dies of cringe*",
	"Am I still alive?",
	"How's the weather?",
	"Add more welcome messages if you contribute!"
];

const randomMessage = Math.floor(Math.random() * welcomeMessages.length);

document.getElementById("subtitle").textContent = welcomeMessages[randomMessage]