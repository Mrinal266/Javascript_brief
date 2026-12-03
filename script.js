function show() {

// Variables

let name = "Alex";

let score = 75;

let highScore = 100;

let bonus = null;

let team;

// Comparison Operator

let isTopScore = score == highScore;

// if / else — Rank

let rank;

if (score >= 80) {

rank = "Gold";

} else if (score >= 50) {

rank = "Silver";

} else {

rank = "Bronze";

}

// Date Object — Greeting

let hour = new Date().getHours();

let greeting;

if (hour < 12) {

greeting = "Good Morning!";

} else if (hour < 17) {

greeting = "Good Afternoon!";

} else {

greeting = "Good Evening!";

}

// While Loop — Stars

let stars = "";

let count = 0;

while (count < 5) {

stars = stars + "* ";

count = count + 1;

}

// String Concatenation — Show on Page

document.getElementById("name").innerHTML = name;

document.getElementById("score").innerHTML = score + " out of " + highScore;

document.getElementById("topScore").innerHTML = isTopScore;

document.getElementById("rank").innerHTML = rank;

document.getElementById("greeting").innerHTML = greeting;

document.getElementById("stars").innerHTML = stars;

document.getElementById("bonus").innerHTML = bonus;

document.getElementById("team").innerHTML = team;

}