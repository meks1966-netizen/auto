var randomLoc = Math.floor(Math.random() * 5);
var location1 = randomLoc;
var location2 = location1 + 1;
var location3 = location2 + 1;
var guess;
var hits = 0;
var guesses = 0;
var isSunk = false;
console.log("Корабль на позициях:", location1, location2, location3);
while (isSunk == false) {
	guess = parseInt(prompt("Ready, aim, fire! (enter a number 0-6): Пожалуйста, введите число 0 до 6"));
	if (isNaN(guess)|| guess < 0 || guess > 6) {
		alert("Please enter a valid cell number! Пожалуйста, введите число 0 до 6");
	} else {
		guesses++;
		
		if (guess === location1 || guess ===location2 || guess === location3) {
			alert("HIT! Попал");
			hits++;
			
			if (hits === 3) {
				isSunk = true;
				alert("You sank my battleship! Ты потопил мой боевой корабль");
			}
		} else {
			alert("MISS Мимо");
		}
	}
}
var stats = " Game over!!! You took " + guesses + " guesses to sink the battleship, " + 
				"which means your shooting accuracy was " + (3/guesses) + "--Игра закончилась... Ты произвел " + guesses + " выстрела" + 
				" ,что составило точность попаданий "  + (3/guesses) + " Примите наши поздравления!!!";
alert(stats);
