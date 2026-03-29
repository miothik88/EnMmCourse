document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.buy-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Logic to trigger Android Native Payment
            if (window.Android) {
                window.Android.startPurchase(); 
            } else {
                alert("Redirecting to secure payment gateway...");
            }
        });
    });
});
