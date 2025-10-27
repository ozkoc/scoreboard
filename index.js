const homeScoreEl = document.getElementById("home-score-el") 
const guestScoreEl = document.getElementById("guest-score-el")

let homeScore = Number(homeScoreEl.textContent);
let guestScore = Number(guestScoreEl.textContent);

function render() {
  homeScoreEl.textContent = homeScore;
  guestScoreEl.textContent = guestScore;
}

function home1() { homeScore += 1; render(); }
function home2() { homeScore += 2; render(); }
function home3() { homeScore += 3; render(); }

function guest1() { guestScore += 1; render(); }
function guest2() { guestScore += 2; render(); }
function guest3() { guestScore += 3; render(); }