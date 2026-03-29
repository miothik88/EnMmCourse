document.addEventListener('DOMContentLoaded', () => {
    const translateBtn = document.getElementById('translate-btn');
    const englishInput = document.getElementById('english-input');
    const myanmarOutput = document.getElementById('myanmar-output');
    const copyBtn = document.getElementById('copy-btn');

    translateBtn.addEventListener('click', async () => {
        const text = englishInput.value;
        if (!text) return;

        // Visual feedback
        myanmarOutput.innerText = "Translating...";
        translateBtn.style.transform = "rotate(180deg)";

        try {
            // Here you would fetch from your Gemini API or another translation service
            // fetch('/api/translate', { method: 'POST', body: JSON.stringify({text}) })
            
            setTimeout(() => {
                myanmarOutput.innerText = "မင်္ဂလာပါ၊ သင်ယူမှုပျော်ရွှင်ပါစေ။"; // Placeholder
                myanmarOutput.style.color = "#fff";
                translateBtn.style.transform = "rotate(0deg)";
            }, 800);
        } catch (error) {
            myanmarOutput.innerText = "Error connecting to server.";
        }
    });

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(myanmarOutput.innerText);
        copyBtn.innerText = "Copied!";
        setTimeout(() => copyBtn.innerText = "Copy", 2000);
    });
});
