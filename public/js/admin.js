document.addEventListener('DOMContentLoaded', async () => {
    const tableBody = document.getElementById('userTableBody');

    // 1. Check if the element exists to avoid errors
    if (!tableBody) {
        console.error("Could not find userTableBody in the HTML");
        return;
    }

    try {
        // 2. Fetch data from the admin API
        const res = await fetch('/api/admin/users');
        
        if (!res.ok) {
            throw new Error("Not authorized or server error");
        }

        const users = await res.json();
        
        if (users.length === 0) {
            tableBody.innerHTML = "<tr><td colspan='4'>No users found in database.</td></tr>";
            return;
        }

        // 3. Build the table rows
        // Note: No backslashes before the $ or the `
        tableBody.innerHTML = users.map(user => `
            <tr>
                <td>${user.firstname} ${user.lastname}</td>
                <td>${user.email}</td>
                <td>$${Number(user.balance).toFixed(2)}</td>
                <td>${user.role}</td>
            </tr>
        `).join('');

    } catch (err) {
        console.error("Admin Fetch Error:", err);
        tableBody.innerHTML = `<tr><td colspan='4' style='color:red;'>Error: ${err.message}. Are you logged in as Admin?</td></tr>`;
    }
});

// Add this inside your DOMContentLoaded block
async function loadWithdrawals() {
    const withdrawBody = document.getElementById('withdrawalTableBody');
    if (!withdrawBody) return; // Safety check

    try {
        const res = await fetch('/api/admin/withdrawals');
        const requests = await res.json();

        if (requests.length === 0) {
            withdrawBody.innerHTML = "<tr><td colspan='5'>No pending requests.</td></tr>";
            return;
        }

        withdrawBody.innerHTML = requests.map(req => `
            <tr>
                <td>User #${req.user_id}</td>
                <td>GH₵${Number(req.amount).toFixed(2)}</td>
                <td>${req.method}</td>
                <td style="color: orange;">${req.status}</td>
                <td>
                    <button onclick="approveWithdraw(${req.id})" class="approve-btn">Mark Paid</button>
                </td>
            </tr>
        `).join('');
    } catch (err) {
        console.error("Withdrawal fetch error:", err);
    }
}

// Function to handle the button click (Defined globally)
window.approveWithdraw = async (id) => {
    if(!confirm("Mark this as paid?")) return;
    
    // Notice: NO backslashes here
    const res = await fetch(`/api/admin/approve-withdraw/${id}`, { method: 'POST' });
    if (res.ok) {
        alert("Payment Confirmed!");
        location.reload(); 
    } else {
        alert("Failed to update status.");
    }
};

// Start the loading process
loadWithdrawals();

async function getWalletBalance() {
    const balanceText = document.getElementById('wallet-balance');
    try {
        const res = await fetch('/api/admin/paystack-balance');
        const data = await res.json();
        
        if (res.ok) {
            balanceText.innerText = `GH₵ ${data.balance.toFixed(2)}`;
            balanceText.style.color = "#00ff00";
        } else {
            // This will show the EXACT error message from Paystack on your screen
            balanceText.innerText = "Error: " + (data.error || "Unknown Error");
            balanceText.style.color = "orange";
        }
    } catch (err) {
        balanceText.innerText = "Server Unreachable";
        balanceText.style.color = "red";
    }
}