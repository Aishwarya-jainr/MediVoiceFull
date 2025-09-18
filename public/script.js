const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

function addMessage(text, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;
  addMessage(msg, "user");
  userInput.value = "";

const response = await fetch("/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message: msg })
});
  const data = await response.json();
  addMessage(data.reply, "bot");

  // Speak response
  const utter = new SpeechSynthesisUtterance(data.reply);
  speechSynthesis.speak(utter);
}

// 🎤 Voice input
function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "hi-IN"; // Default to Hindi, can switch
  recognition.onresult = function(event) {
    const msg = event.results[0][0].transcript;
    userInput.value = msg;
    sendMessage();
  };
  recognition.start();
}

// 🚨 Emergency modal
function openEmergency() {
  document.getElementById("emergency-modal").style.display = "block";
}
function closeEmergency() {
  document.getElementById("emergency-modal").style.display = "none";
}
