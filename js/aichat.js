document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    function addMessage(text, type) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${type}-msg`;
        msgDiv.innerText = text;
        chatBox.appendChild(msgDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Initial AI Greeting
    setTimeout(() => {
        addMessage("Mingalaba! I'm your AI English tutor. How can I help you today?", "ai");
    }, 500);

    sendBtn.addEventListener('click', () => {
        if (userInput.value.trim() !== "") {
            addMessage(userInput.value, "user");
            userInput.value = "";
            
            // Simulate AI response
            setTimeout(() => {
                addMessage("That's a great question! Let me check that for you...", "ai");
            }, 1000);
        }
    });

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendBtn.click();
    });
});
