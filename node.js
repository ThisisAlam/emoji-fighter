const showPlayerOne = document.getElementById("player1")
const showPlayerTwo = document.getElementById("player2")
const pickPlayerBtn = document.getElementById("pick-btn")
const showImage = document.getElementById("img-vs")
            
let players = ["🐉","🐥","🐊","💩","🐺","🦖","🐙","🐦","🦀","🐝","🤖","🦍","🐸","🕷","🐆","🐬","🐯"]
            
let index = 0
showImage.style.display = "none";
            
function pick() {
            	
    index1 = Math.floor(Math.random()*players.length)
    index2 = Math.floor(Math.random()*players.length)
                
    if (index1 === index2) {
        index1 = Math.floor(Math.random()*players.length)
    } 
                
    showPlayerOne.textContent = players[index1]
    showPlayerTwo.textContent = players[index2]
    showImage.style.display = "block"
                
    //if (showImage.style.display === "none") {
    //	showImage.style.display = "block"; // or "inline", "inline-block", etc.
    //} else {
    //	showImage.style.display = "none";
    //}
                
}