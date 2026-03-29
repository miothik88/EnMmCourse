document.addEventListener('DOMContentLoaded', () => {
    const wordGrid = document.getElementById('word-grid');
    const searchInput = document.getElementById('word-search');
    let wordsData = [];

    // Load word data
    fetch('oxford.json')
        .then(res => res.json())
        .then(data => {
            wordsData = data;
            displayWords(wordsData);
        });

    function displayWords(words) {
        wordGrid.innerHTML = '';
        words.forEach(item => {
            const card = document.createElement('div');
            card.className = 'word-card';
            card.innerHTML = `
                <h2>${item.word}</h2>
                <span class="pos">${item.type}</span>
                <p>${item.definition}</p>
            `;
            wordGrid.appendChild(card);
        });
    }

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = wordsData.filter(w => 
            w.word.toLowerCase().includes(term)
        );
        displayWords(filtered);
    });
});
