document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('lesson-grid');

    fetch('grammar.json')
        .then(res => res.json())
        .then(data => {
            data.forEach(lesson => {
                const card = document.createElement('div');
                card.className = 'lesson-card';
                card.innerHTML = `
                    <div class="meta">${lesson.category} • ${lesson.duration}</div>
                    <h3>${lesson.title}</h3>
                    <p>${lesson.description}</p>
                    <button class="start-btn">${lesson.status === 'done' ? 'Review' : 'Start Lesson'}</button>
                `;
                grid.appendChild(card);
            });
        });
});
