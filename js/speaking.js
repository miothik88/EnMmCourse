document.addEventListener('DOMContentLoaded', () => {
    const micBtn = document.getElementById('mic-btn');
    const statusText = document.getElementById('status-text');
    const topicsContainer = document.getElementById('topics-container');

    let isRecording = false;

    micBtn.addEventListener('click', () => {
        isRecording = !isRecording;
        if (isRecording) {
            micBtn.classList.add('active');
            statusText.innerText = "Listening... Speak now!";
            statusText.style.color = "var(--neon-cyan)";
        } else {
            micBtn.classList.remove('active');
            statusText.innerText = "Tap to start practicing...";
            statusText.style.color = "white";
        }
    });

    fetch('speaking.json')
        .then(res => res.json())
        .then(data => {
            data.forEach(topic => {
                const card = document.createElement('div');
                card.className = 'topic-card';
                card.innerHTML = `
                    <h3>${topic.title}</h3>
                    <p>${topic.level}</p>
                `;
                topicsContainer.appendChild(card);
            });
        });
});
