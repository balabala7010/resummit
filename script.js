function sendMessage() {

let input = document.getElementById("userInput").value.toLowerCase();
let chatBox = document.getElementById("chatBox");

if(input === "") return;

chatBox.innerHTML += `<div class="user message">${input}</div>`;

let response = getBotResponse(input);

setTimeout(() => {
chatBox.innerHTML += `<div class="bot message">${response}</div>`;
chatBox.scrollTop = chatBox.scrollHeight;
}, 500);

document.getElementById("userInput").value = "";
}


function getBotResponse(input) {

if(input.includes("hello") || input.includes("hi")) {
return "Hello! 👋 I can help with water intake, sleep, exercise, and diet.";
}

else if(input.includes("water") || input.includes("hydration")) {
return "You should drink about 2–3 liters of water daily 💧 depending on activity level.";
}

else if(input.includes("exercise") || input.includes("workout")) {
return "Try at least 30 minutes of exercise daily 🏃 or 150 minutes weekly.";
}

else if(input.includes("sleep")) {
return "Adults need 7–9 hours of sleep each night 😴 for good health.";
}

else if(input.includes("diet") || input.includes("food") || input.includes("meal")) {
return "Eat fruits 🍎, vegetables 🥦, proteins 🍗, and whole grains 🌾 for a balanced diet.";
}

else {
return "Sorry, I didn't understand that. Ask me about water, sleep, exercise, or diet 😊";
}

}