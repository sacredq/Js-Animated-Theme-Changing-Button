// const
const circle = document.querySelector(".circle");
const button = document.getElementById("btn");
let body = document.querySelector("body");
// check current theme
let dark = false;
button.addEventListener("click", function(){
    if(!dark){
        body.style.background = "#000";
        button.style.background = "#fff";
        circle.style.background = "#000";
        circle.classList.add("activeCircle");
        circle.classList.remove("returnCircle");
        dark = true;
    }else{
        button.style.background = "lightgrey";
        body.style.background = "#fff"
        circle.style.background = "#fff";
        circle.classList.remove("activeCircle");
        circle.classList.add("returnCircle");
        dark = false;
    }
});