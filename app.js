const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");
const timer = document.getElementById("timer");

let timeLeft = 1500;
let interval;
const totalTime = 1500;

const updateTimer = () => {
	const minutes = Math.floor(timeLeft / 60);
	const seconds = timeLeft % 60;

	timer.innerHTML = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};

const startTime = () => {
	clearInterval(interval);

	interval = setInterval(() => {
		if (timeLeft > 0) {
			timeLeft--;
			updateTimer();
		} else {
			clearInterval(interval);
			alert("Time's up!");
			timeLeft = totalTime;
			updateTimer();
		}
	}, 1000);
};

const stopTime = () => {
	clearInterval(interval);
};

const resetTime = () => {
	clearInterval(interval);
	timeLeft = totalTime;
	updateTimer();
};

start.addEventListener("click", startTime);
stop.addEventListener("click", stopTime);
reset.addEventListener("click", resetTime);

updateTimer();
