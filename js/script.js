// Toggle navigation menu
function toggleMenu() {
    const nav = document.getElementById("nav-menu");

    if (nav.style.display === "block") {
        nav.style.display = "none";
    } else {
        nav.style.display = "block";
    }
}

// Show featured activity
function showActivity() {
    const text = document.getElementById("activity-text");
    text.textContent = "Try our guided hiking tours this weekend!";
}