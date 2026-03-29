document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('play-pause');
    const transcriptBox = document.getElementById('transcript-box');
    let isPlaying = false;

    playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        playBtn.innerText = isPlaying ? "⏸" : "▶";
    });

    fetch('listening.json')
        .then(res => res.json())
        .then(data => {
            // Load the first track transcript as example
            const firstTrack = data[0];
            firstTrack.transcript.forEach(line => {
                const p = document.createElement('p');
                p.innerText = line;
                transcriptBox.appendChild(p);
            });
        });
});
