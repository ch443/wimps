async function refreshBalance() {
    const res = await fetch('/api/user-data');
    if (res.ok) {
        const data = await res.json();
        document.querySelectorAll('.balance').forEach(el => {
            el.innerText = `$${data.balance.toFixed(2)}`;
        });
    }
}
document.addEventListener('DOMContentLoaded', refreshBalance);