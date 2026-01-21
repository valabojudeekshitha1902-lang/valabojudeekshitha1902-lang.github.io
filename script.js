
// Reveal fade-in sections on scroll
const fadeElems = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
  fadeElems.forEach(elem => {
    const rect = elem.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      elem.classList.add("visible");
    }
  });
});<script>
  const chatIcon = document.getElementById("chat-icon");
  const chatWindow = document.getElementById("chat-window");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const chatBody = document.getElementById("chat-body");
  const userInput = document.getElementById("user-input");

  chatIcon.addEventListener("click", () => {
    chatWindow.style.display = "flex";
    chatIcon.style.display = "none";
  });

  closeChat.addEventListener("click", () => {
    chatWindow.style.display = "none";
    chatIcon.style.display = "flex";
  });

  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
  });

  function sendMessage() {
    const userText = userInput.value.trim();
    if (userText === "") return;

    appendMessage(userText, "user");
    userInput.value = "";

    setTimeout(() => {
      const botReply = getBotResponse(userText.toLowerCase());
      appendMessage(botReply, "bot");
    }, 500);
  }

  function appendMessage(message, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add(sender === "user" ? "user-message" : "bot-message");
    msgDiv.innerHTML = message;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function getBotResponse(input) {
    if (input.includes("skill")) {
      return "I'm skilled in Web Development, Python, and AI integration.";
    } 
    else if (input.includes("project")) {
      return "I've worked on projects like an Academic Material Repository, Fashion Shopping Site, and CCTV Detection System.";
    } 
    else if (input.includes("contact")) {
      return "You can reach me via email at <b>deeksh@example.com</b> or through my Contact section.";
    } 
    else if (input.includes("education")) {
      return "I’m pursuing my studies in Computer Science, focusing on AI and Web Development.";
    } 
    else if (input.includes("experience")) {
      return "I’ve gained experience through academic projects and real-world web design work.";
    } 
    else if (input.includes("hello") || input.includes("hi")) {
      return "Hello there! 👋 How can I assist you today?";
    } 
    else {
      return "I’m not sure about that, but you can check the portfolio sections for more info!";
    }
  }
</script>

