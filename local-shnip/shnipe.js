
const spinny3 = document.getElementById("sideGaugeArrow")
const input = document.getElementById("sideGaugeInput")

const statusIndicator = document.getElementById("eofkseopfkseopk")


input.addEventListener("input", (e)=>{
	const degrees = e.target.value;
	spinny3.style.transform = "rotate(" + degrees + "deg)"
	if (degrees == -90){
		statusIndicator.classList.add("shaking")
	} else{
		statusIndicator.classList.remove("shaking")
	}
})