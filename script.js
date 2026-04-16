const timeEl = document.getElementById("time");

function updateTime() {
  const now = new Date();
  timeEl.textContent = now.toLocaleTimeString();
}

updateTime();
setInterval(updateTime, 1000);