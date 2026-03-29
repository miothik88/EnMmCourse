document.addEventListener('DOMContentLoaded', () => {
    fetch('index.json')
        .then(response => response.json())
        .then(data => {
            const menuContainer = document.getElementById('main-menu');
            data.forEach(item => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <div class="icon">${item.icon}</div>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                `;
                card.onclick = () => window.location.href = item.link;
                menuContainer.appendChild(card);
            });
        });
});
