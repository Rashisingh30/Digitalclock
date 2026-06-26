function showTime(){
const now = new Date();

let h = String(now.getHours()).padStart(2,'0');
let m = String(now.getMinutes()).padStart(2,'0');
let s = String(now.getSeconds()).padStart(2,'0');

document.getElementById("time").innerHTML = `${h}:${m}:${s}`;
}

setInterval(showTime,1000);
showTime();