let startTime;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateTime(){

    const time = Date.now() - startTime + elapsedTime;

    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = time % 1000;

    display.innerHTML =
        `${String(hours).padStart(2,'0')} :
         ${String(minutes).padStart(2,'0')} :
         ${String(seconds).padStart(2,'0')} :
         ${String(milliseconds).padStart(3,'0')}`;

}

document.getElementById("start").onclick = function(){

    if(!timerInterval){

        startTime = Date.now();

        timerInterval = setInterval(updateTime,10);

    }

}

document.getElementById("pause").onclick = function(){

    clearInterval(timerInterval);

    timerInterval = null;

    elapsedTime += Date.now() - startTime;

}

document.getElementById("reset").onclick = function(){

    clearInterval(timerInterval);

    timerInterval = null;

    elapsedTime = 0;

    display.innerHTML = "00 : 00 : 00 : 000";

    laps.innerHTML = "";

}

document.getElementById("lap").onclick = function(){

    if(timerInterval){

        const li = document.createElement("li");

        li.textContent = display.innerHTML;

        laps.appendChild(li);

    }

}