const balanceEl = document.getElementById("balance");
const token = localStorage.getItem("token");

// Function to fetch balance from backend
async function fetchBalance() {
  if (!token) return;
  try {
    const res = await fetch("http://localhost:5000/api/wallet/balance", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.balance !== undefined) {
      balanceEl.textContent = `$${data.balance.toFixed(2)}`;
      localStorage.setItem("balance", data.balance);
    }
  } catch (err) {
    console.error("Failed to fetch balance:", err);
  }
}

// Initialize dashboard balance
if (localStorage.getItem("balance")) {
  balanceEl.textContent = `$${parseFloat(localStorage.getItem("balance")).toFixed(2)}`;
} else {
  fetchBalance();
}

// Listen to `storage` events (when localStorage changes in another tab/page)
window.addEventListener("storage", (event) => {
  if (event.key === "balance") {
    balanceEl.textContent = `$${parseFloat(event.newValue).toFixed(2)}`;
  }
});

// Also listen to custom event from video page (if on same tab)
window.addEventListener("balanceUpdated", () => {
  if (localStorage.getItem("balance")) {
    balanceEl.textContent = `$${parseFloat(localStorage.getItem("balance")).toFixed(2)}`;
  }
});

// Optional: periodic refresh in case something is missed
setInterval(fetchBalance, 10000);