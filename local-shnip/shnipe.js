
const spinny3 = document.getElementById("sideGaugeArrow")
const input = document.getElementById("sideGaugeInput")


input.addEventListener("input", (e)=>{
	const degrees = e.target.value;
	spinny3.style.transform = "rotate(" + degrees + "deg)"
})