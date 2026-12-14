const slider = document.getElementById("rotationOne")
const display = document.getElementById("rotationOneDisplay")
const spinny = document.getElementById("spinny")

slider.addEventListener("input", (e)=>{
	const degrees = e.target.value;
	display.textContent = degrees
	spinny.style.transform = "rotate(" + degrees + "deg)"
});