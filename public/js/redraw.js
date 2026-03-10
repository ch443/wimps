document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('redrawForm');

    if (!form) {
        console.error("Error: Could not find 'redrawForm' ID in HTML.");
        return;
    }

    form.onsubmit = async (e) => {
        e.preventDefault();

        // 1. Grab elements
        const amountEl = document.getElementById('amount');
        const phoneEl = document.getElementById('phone');
        const methodEl = document.getElementById('method');

        // 2. Check if any are null before asking for .value
        if (!amountEl || !phoneEl || !methodEl) {
            alert("Developer Error: One of the input IDs (amount, phone, or method) is missing in the HTML!");
            console.log({ amountEl, phoneEl, methodEl });
            return;
        }

        const payload = {
            amount: amountEl.value,
            phone: phoneEl.value,
            method: methodEl.value
        };

        try {
            const res = await fetch('/api/withdraw', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await res.json();

            if (res.ok) {
                alert("Success: " + data.msg);
                window.location.href = '/htmls/main.html';
            } else {
                alert("Error: " + (data.error || "Something went wrong"));
            }
        } catch (err) {
            console.error("Fetch error:", err);
            alert("Server connection failed.");
        }
    };
});