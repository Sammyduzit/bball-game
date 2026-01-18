// document.getElementById("count").innerText = 5

// let count = 5
// count = count + 1
// console.log(count)

// intialize the count as 0
// listen for clicks on the increment button
// increment the count variable when the button is clicked (log it out)
// change the count-el in the HTML to reflect the new count

// let count1 = 0
// let count2 = 0

// let countEl1 = document.getElementById("count-el1")
// let countEl2 = document.getElementById("count-el2")


let teamA = {
    name: "Team A",
    score: 0,
    scoreDisplayEl: document.getElementById("count-elA"),
    lastScore: 0,
    prevScoreDisplayEl: document.getElementById("previous-scoresA")
}

let teamB = {
    name: "Team B",
    score: 0,
    scoreDisplayEl: document.getElementById("count-elB"),
    lastScore: 0,
    prevScoreDisplayEl: document.getElementById("previous-scoresB")
}


function increment(team) {
    team.score += 1
    team.scoreDisplayEl.textContent = team.score
}

function decrement(team) {
    team.score -= 1
    team.scoreDisplayEl.textContent = team.score
}

function twopointer(team) {
    team.score += 2
    team.scoreDisplayEl.textContent = team.score
}

function threepointer(team) {
    team.score += 3
    team.scoreDisplayEl.textContent = team.score
}

function save(team) {
    team.lastScore = team.score
    team.prevScoreDisplayEl.textContent += team.lastScore + " - "
    console.log("saved score: " + team.name + " - " + team.lastScore + " Points")
    team.score = 0
    team.scoreDisplayEl.textContent = 0
}

function reset(team) {
    team.score = 0
    team.scoreDisplayEl.textContent = 0
    team.prevScoreDisplayEl.textContent = "Previous scores:  " 
}


// let saveEl = document.getElementById("save-el")
// function save() {
//     let countStr = count + " - "
//     console.log(count)
//     saveEl.textContent += countStr
//     countEl.innerText = 0
//     count = 0
// }



// Grab the welcome-el paragraph and store it in a variable called welcomeEl

// Create two variables (name & greeting) that contains your name
// and the greeting we want to render on the page

// Render the welcome message using welcomeEl.innerText

// let welcomeEl = document.getElementById("welcome-el")

// let name = "Sam"
// let greeting = "Welcome back "

// welcomeEl.innerText = greeting + name

// welcomeEl.innerText += " 👋"