document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('main-editor');
    const countDisplay = document.getElementById('count');
    const promptList = document.getElementById('prompt-list');
    const topicTitle = document.getElementById('topic-title');

    // Word Count Logic
    editor.addEventListener('input', () => {
        const text = editor.value.trim();
        const words = text ? text.split(/\s+/).length : 0;
        countDisplay.innerText = words;
    });

    // Load Prompts
    fetch('writing.json')
        .then(res => res.json())
        .then(data => {
            data.forEach(item => {
                const li = document.createElement('li');
                li.innerText = item.topic;
                li.onclick = () => {
                    topicTitle.innerText = item.topic;
                    editor.placeholder = `Write about: ${item.hint}`;
                };
                promptList.appendChild(li);
            });
        });

    document.getElementById('analyze-btn').onclick = () => {
        alert("AI is analyzing your grammar and vocabulary...");
    };
});
