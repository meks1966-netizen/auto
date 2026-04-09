setTimeout(wakeUpUser, 5000);
	function wakeUpUser() {
		alert("Are you going to stare at this boring page forever\
		Ты собираешься вечно пялиться на эту скучную страницу\
		Нажмите ОК, если все правильно.");
	}
	var price = 230;
	var discount = 10;
	var total = price - (price * (discount / 100));
	document.write("Цена без скидки равна: " + price);
	document.write(" Цена со скидкой будет равна: " + total);
	console.log(total);
	var word = "bottles";
	var count = 5;
	while (count > 0) {
		console.log(count + " " + word + " of beer on the wall");
		console.log(count + " " + word + " of beer,");
		console.log("Take one down, pass it around,");
		count = count - 1;
		if (count > 0) {
			console.log(count + " " + word + " of beer on the wall");
			
		} else {
			console.log("No more " + word + " of beer on the wall.");
		}
	}
	var age = 25;
	var name = "Owen";
	if (age > 14) {
		console.log("Sorry this page is for kids only");
		console.log(age);
		document.write(" Привет Овен! Тебе " + age + " лет.")
		alert("Все хорошо!!! Максим");
		} else {
		console.log("Welcome" + name + "!");
	}
	var message = "Howdy" + " " + "partner";
	console.log(message);
	
	function bark (name, weight) {
		if (weight > 20) {
			console.log(name + " says WOOF WOOF");
		} else {
			console.log(name + " says woof wooof");
		}
	}
	bark("rover", 23);
	bark("spot", 13);
	bark("spike", 53);
	bark("lady", 17);
	
	function calculateArea(r) {
		var area;
		if (r <= 0) {
			return 0;
		} else {
			area = Math.PI * r * r;
			return area;
		}
	}
	var radius = 5.2;
	var theArea = calculateArea(radius);
	
	console.log("The area is: " + theArea);
	
	var canvas = document.getElementById("canvasId");
	var ctx = canvas.getContext("2d");
	canvas.width = 200;
	canvas.height = 90;
	ctx.strokeStyle = "green";
	ctx.fillStyle = "blue";
	ctx.shadowBlur = 10;
	ctx.shadowColor = "red";
	ctx.rect(10, 30, 80, 40);
	ctx.fill();
	ctx.stroke();
	
	var scores = [60, 50, 60, 58, 54, 60, 58, 60, 52, 54];
	var solution2 = scores[7];
	
	var genres = [];
	function printAndGetHighScore(scores) {
	var highScore = 0;
	var output;
	
	for (var i = 0; i < scores.length; i++) {
	
	
	output = "Bubble solution # " + i + " score: " + scores[i];
	console.log(output);
	
	if (scores[i] > highScore) {
		highScore = scores[i];
	}
	}
	return highScore;
	}
	var highScore = printAndGetHighScore(scores);
	console.log("Bubble tests: " + scores.length);
	console.log("Highest bubble score: " + highScore);
	alert("solution 2 prodeced " + solution2 + " bubbles.");
	
	function getBestResults(scores, highScore) {
	var bestSolutions = [];
	for (var i = 0; i < scores.length; i++) {
		if (scores[i] == highScore) {
			bestSolutions.push(i);
		}
	}
	return bestSolutions;
	}
	var bestSolutions = getBestResults(scores, highScore);
	console.log("Наибольшее количество баллов набрали номера: " + bestSolutions);
	
	var costs = [.25, .27, .25, .25, .25, .25, .33, .31, .25, .29];
	function getMostCostEffectiveSolution(scores, costs, highScore) {
		var cost = 100;
		var index;
		
		for (var i = 0; i < scores.length; i++) {
			if (scores[i] == highScore) {
				if (cost > costs[i]) {
					index = i;
					cost = costs[i];
				}
			}
		}
		return index;
		
	}
	var mostCostEffective = getMostCostEffectiveSolution(scores, costs, highScore);
	console.log("Bubble Solution #" + mostCostEffective + " is the most cost effective.");
	
	var flavors = ["ванильный", "шоколадный", "клубничный", "смородиновый", "малиновый"];
	var vcus = flavors[2];
	for (var a = 0; a < flavors.length; a++) {
		var b = a + 1;
		nazvania = "Вкус под номером " + b + 
		" будет " + flavors[a];
		console.log(nazvania);
	}
	alert("Вы выбрали " + vcus + " вкус.");
	
	var chevy = {
		make: "Chevy",
		model: "Bel Air",
		year: 1957,
		color: "red",
		passenger: 2,
		convertible: false,
		mileage: 1021
	};
	var cadi = {
		make: "Cadillac",
		model: "GM",
		year: 1955,
		color: "tan",
		passenger: 5,
		convertible: false,
		mileage: 12892
	};
	var fiat = {
		make: "Fiat",
		model: "500",
		year: 1957,
		color: "Medium Blue",
		passenger: 2,
		convertible: false,
		mileage: 88000
	};
	fiat.mileage = 10000;
	fiat.needsWashing = true;
	cadi.needsWashing = true;
	chevy.needsWashing = true;
	var dog = {
		name: "Fido",
		weight: 20.2,
		age: 4,
		breed: "mixed",
		activity: "fetch balls",
		bark: ""
	};
	var bark;
	if (dog.weight > 20) {
		dog.bark = "WOOF WOOF";
	} else {
		dog.bark = "woof woof";
	}
	var speak = dog.name + " says " + dog.bark + " when he want to " + dog.activity;
	console.log(speak);
	console.log(cadi);
	console.log(fiat);
	console.log(chevy);
	console.log(dog);
	
	var taxi = {
		make: "Webville Motors",
		model: "Taxi",
		year: 1955,
		color: "yellow",
		passengers: 4,
		convertible: false,
		mileage: 381341
	};
	
	function prequal(car) {
		if (car.mileage > 10000) {
			return false;
		} else if (car.year > 1960) {
			return false;
		}
		return true;
	}
	
	var worthALook = prequal(taxi); 
	if (worthALook) {
		console.log("Ты должен это проверить" + taxi.make + " " + taxi.model);
	} else {
		console.log("Вам действительно следует отказаться от " + taxi.make + " " + taxi.model);
	}
	
	loseWeight(dog, 10);
	function loseWeight(dog, amount) {
		dog.weight = dog.weight - amount;
	}
	console.log(dog.name + " сейчас весит " + dog.weight + " кг.");
	alert(dog.name + " сейчас весит " + dog.weight + " кг.");
	
	function getSecret(file, secretPassword) {
		file.opened = file.opened + 1;
		if (secretPassword == file.Password) {
			return file.contents;
		}
		else {
			return "Неверный пароль! Для вас это не секрет."
		}
	}
	function setSecret(file, secretPassword, secret) {
		if (secretPassword == file.password) {
			file.opened = 0;
			file.contents = secret;
		}
	}
	var superSecretFile = {
		level: "classified",
		opened: 0,
		password: 2,
		contents: "Следующая встреча доктора Эвела состоится в Детройте."
	};
	var secret = getSecret( superSecretFile, 2);
	console.log(secret)
	
	setSecret( superSecretFile, 2 , "Следующая встреча доктора Эвела состоится в Филадельфии.");
	secret = getSecret(superSecretFile, 2 );
	console.log(secret);