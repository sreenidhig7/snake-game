var canvas= document.getElementById("snake_bg")
var CTX= canvas.getContext("2d")
const box=32
var snake_array=[]
snake_array[0]={x:9*box, y:10*box}
var food={x: Math.floor(Math.random() * 17 + 1) * box,
    y: Math.floor(Math.random() * 15 + 3) * box}

var score =0    
var dir 
document.addEventListener("keydown", direction)
function direction(event){
var key= event.keyCode
if (key == 37 && dir != "RIGHT") {

        left.play();

        dir = "LEFT";

    } else if (key == 38 && dir != "DOWN") {

        up.play();

        dir = "UP";

    } else if (key == 39 && dir != "LEFT") {

        right.play();

        dir = "RIGHT";

    } else if (key == 40 && dir != "UP") {

        down.play();

        dir = "DOWN";

    }

}

var right = new Audio()
var left = new Audio()
var up = new Audio()
var down = new Audio()

var dead_sound = new Audio()
var eating_sound = new Audio()
 

