// Function to check if videos should be locked on page load
async function checkLockedVideos() {
    try {
        const res = await fetch('/api/video-status');
        const data = await res.json();
        
        const now = new Date();

        data.forEach(view => {
            const lastWatched = new Date(view.last_watched);
            const hoursPassed = (now - lastWatched) / (1000 * 60 * 60);

            if (hoursPassed < 24) {
                // Find the video by its ID (e.g., video_slot_0)
                const videoElement = document.getElementById(view.video_id);
                if (videoElement) {
                    lockVideoUI(videoElement, 24 - hoursPassed);
                }
            }
        });
    } catch (err) {
        console.error("Error checking video status:", err);
    }
}

// Helper function to apply the lock UI
function lockVideoUI(videoElement, hoursLeft) {
    const container = videoElement.parentElement; // Assumes video is inside a div
    container.classList.add('locked');
    
    // Disable the video controls so they can't click play
    videoElement.controls = false;
    videoElement.pause();

    // Set the click alert
    container.onclick = (e) => {
        e.preventDefault();
        alert(`This video is currently locked. Available in ${hoursLeft.toFixed(1)} hours.`);
    };
}

// Logic for when a video finishes
document.querySelectorAll('video').forEach((vid, i) => {
    // 1. Give the video a unique ID so we can find it later
    const vId = `video_slot_${i}`;
    vid.id = vId;

    vid.onended = async () => {
        try {
            const res = await fetch('/api/earn', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ videoId: vId })
            });
            
            const data = await res.json();
            
            if (data.success) {
                // Update balance on screen
                const balanceDisplay = document.querySelectorAll('.balance');
                if (data.newBalance) {
                    balanceDisplay.forEach(el => el.innerText = `$${data.newBalance.toFixed(2)}`);
                }

                alert("Congrats! You earned $5.00");
                
                // Lock it immediately
                lockVideoUI(vid, 24);
            }
        } catch (err) {
            console.error("Earn error:", err);
        }
    };
});

// Run check on load
document.addEventListener('DOMContentLoaded', checkLockedVideos);