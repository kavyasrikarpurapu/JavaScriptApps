//dom manuplation methods
document.getElementById("first").innerHTML = "hello world";
document.getElementById("second").style.color = "red";
const element = document.createElement("h2");
element.innerText = "welcome to CAI";
document.body.appendChild(element);
document.getElementById("second").setAttribute("class", "highlited");
