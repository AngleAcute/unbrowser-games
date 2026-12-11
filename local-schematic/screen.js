const button = document.getElementById("fullscreenButton");
const doc = document.documentElement;


function fullscreen(){
	if (doc.requestFullscreen){
		doc.requestFullscreen()
	} else if (doc.webkitRequestFullscreen){
		doc.webkitRequestFullscreen()
	} else{
		console.log("No compatible browser detected")
		return("JIFEJFJEISF")
	}
}


document.getElementById("fullscreenButton").addEventListener("click", ()=>{fullscreen()});