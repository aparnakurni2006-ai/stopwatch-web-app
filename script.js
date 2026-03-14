let timer=null;
let startTime=0;
let elapsedTime=0;
let running=false;

const display=document.getElementById("display");
const laps=document.getElementById("laps");

function formatTime(ms){

let totalSeconds=Math.floor(ms/1000);

let hours=Math.floor(totalSeconds/3600);
let minutes=Math.floor((totalSeconds%3600)/60);
let seconds=totalSeconds%60;

return(
String(hours).padStart(2,'0')+":"+
String(minutes).padStart(2,'0')+":"+
String(seconds).padStart(2,'0')
);

}

function updateDisplay(){
display.textContent=formatTime(elapsedTime);
}

document.getElementById("start").onclick=function(){

if(!running){

running=true;

startTime=Date.now()-elapsedTime;

timer=setInterval(function(){

elapsedTime=Date.now()-startTime;

updateDisplay();

},1000);

}

};

document.getElementById("pause").onclick=function(){

running=false;
clearInterval(timer);

};

document.getElementById("reset").onclick=function(){

running=false;
clearInterval(timer);
elapsedTime=0;
updateDisplay();
laps.innerHTML="";

};

document.getElementById("lap").onclick=function(){

let li=document.createElement("li");

li.textContent="Lap : "+formatTime(elapsedTime);

laps.appendChild(li);

};

document.getElementById("startTimer").onclick=function(){

let minutes=document.getElementById("minutesInput").value;

if(minutes===""||minutes<=0){

alert("Enter valid minutes");

return;

}

let totalSeconds=minutes*60;

clearInterval(timer);

timer=setInterval(function(){

let h=Math.floor(totalSeconds/3600);
let m=Math.floor((totalSeconds%3600)/60);
let s=totalSeconds%60;

display.textContent=
String(h).padStart(2,'0')+":"+
String(m).padStart(2,'0')+":"+
String(s).padStart(2,'0');

totalSeconds--;

if(totalSeconds<0){

clearInterval(timer);

alert("⏰ Time Finished!");

}

},1000);

};

document.getElementById("modeToggle").onclick=function(){

document.body.classList.toggle("dark");

};