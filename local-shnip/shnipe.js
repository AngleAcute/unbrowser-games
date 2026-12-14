const slider = document.getElementById("rotationOne")
const slider2 = document.getElementById("rotationTwo")
const display = document.getElementById("rotationOneDisplay")
const spinny = document.getElementById("spinny")
const spinny2 = document.getElementById("spinny2")

slider.addEventListener("input", (e)=>{
	const degrees = e.target.value;
	display.textContent = degrees
	spinny.style.transform = "rotate(" + degrees + "deg)"
});

slider2.addEventListener("input", (e)=>{
	const degrees = e.target.value;
	spinny2.style.transform = "rotate(" + degrees + "deg)"
});