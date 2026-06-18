let homeScoreElement = document.getElementById("home-score");
let guestScoreElement = document.getElementById("guest-score");

function homeScore(n){
    homeScoreElement.textContent = parseInt(homeScoreElement.textContent) + n;
}

function guestScore(n){
    guestScoreElement.textContent = parseInt(guestScoreElement.textContent) + n;
}