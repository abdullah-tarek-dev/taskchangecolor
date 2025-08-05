const redcolor = document.getElementById("red");
const blackcolor = document.getElementById("black");
const whitecolor = document.getElementById("white");
const yellowcolor = document.getElementById("yellow");

redcolor.addEventListener("click", function() {
    document.body.style.backgroundColor = "red";
    localStorage.setItem("backgroundColor ", "red");
});
blackcolor.addEventListener("click", function() {
    document.body.style.backgroundColor = "black";
    localStorage.setItem("backgroundColor ", "black");
});
whitecolor.addEventListener("click", function() {
    document.body.style.backgroundColor = "white";
    localStorage.setItem("backgroundColor ", "white");
});
yellowcolor.addEventListener("click", function() {
    document.body.style.backgroundColor = "yellow";
    localStorage.setItem("backgroundColor ", "yellow");
});
// Load the saved background color from localStorage
window.addEventListener("load", function() {
    const savedColor = localStorage.getItem("backgroundColor ");
    if (savedColor) {
        document.body.style.backgroundColor = savedColor;
    }
});
