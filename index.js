let stats = JSON.parse(localStorage.getItem("stats")) || {
    coins: 0,
    coinsPerClick: 1,
    username: ""
};


// ---- LOAD SAVE IF IT EXISTS ----
function loadSave() {
    const saved = localStorage.getItem("stats");
    if (saved) {
        stats = JSON.parse(saved);

        // Update coins display
        document.getElementById("coins").textContent = `$${stats.coins}`;
        document.getElementById("currentcoins").textContent = `coins: ${stats.coins}`

        // Update username display if it exists
        if (stats.username) {
            document.getElementById("name").textContent = `user: ${stats.username}`;
        }
    }
}


// ---- SAVE GAME ----
function saveGame() {
    localStorage.setItem("stats", JSON.stringify(stats));
}

function resetGame() {
    if (confirm("Are you sure you want to reset your game?")) {
        // Clear saved data
        localStorage.removeItem("stats");

        // Reset stats object
        stats.coins = 0;
        stats.coinsPerClick = 1;
        stats.username = "";

        // Update display
        document.getElementById("coins").textContent = `$${stats.coins}`;
        document.getElementById("currentcoins").textContent = `coins: ${stats.coins}`
        document.getElementById("name").textContent = `user: ${stats.username}`;
    }
}

function button() {
    stats.coins += stats.coinsPerClick;
    document.getElementById("coins").textContent = `$${stats.coins}`;
    document.getElementById("currentcoins").textContent = `coins: ${stats.coins}`
    saveGame();
}

function upgrade1() {
    if (stats.coins >= 1) {
        stats.coins -= 1;
        stats.coinsPerClick += 0.5;
        document.getElementById("coins").textContent = `$${stats.coins}`;
        document.getElementById("currentcoins").textContent = `coins: ${stats.coins}`
        saveGame();
    }
}

function upgrade2() {
    if (stats.coins >= 100) {
        stats.coins -= 100;
        stats.coinsPerClick *= 1.2;
        document.getElementById("coins").textContent = `$${stats.coins}`;
        document.getElementById("currentcoins").textContent = `coins: ${stats.coins}`
        saveGame();
    }
}

function cheatButton() {
    let name = prompt("type in your user:");
    if (name == "sam") {
        stats.coins = 1000000
        stats.coinsPerClick = 1000000
        document.getElementById("coins").textContent = `$${stats.coins}`;
        document.getElementById("currentcoins").textContent = `coins: ${stats.coins}`
        saveGame()
    }
    if (name == "mikel") {
        stats.coins = 1000000000
        stats.coinsPerClick = 1000000000
        document.getElementById("coins").textContent = `$${stats.coins}`;
        document.getElementById("currentcoins").textContent = `coins: ${stats.coins}`
        saveGame()
    }
    if (name == "funtime") {
        document.getElementById("container").innerHTML += `
        <div class="tab" onclick="cheat()">! COINS !</div>
        `;
        saveGame()
    }
    if (name) {
        stats.username = name
        document.getElementById("name").textContent = `user: ${stats.username}`
        saveGame()
    }
}

function cheat() {
    let amount = prompt("type the amount of coins you want:")
    stats.coins = amount
    document.getElementById("coins").textContent = `$${stats.coins}`;
    document.getElementById("currentcoins").textContent = `coins: ${stats.coins}`
    saveGame()
}

function upgrade() {
    location.replace("/upgradesTab/index.html");
}

// Load saved data as soon as the page opens
loadSave();