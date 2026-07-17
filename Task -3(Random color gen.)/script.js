const page = document.getElementById("page");
const btn = document.getElementById("btn");
const colorCode = document.getElementById("colorCode");


function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}


btn.addEventListener("click", function () {
    const randomColor = getRandomColor();

    page.style.backgroundColor = randomColor;
    colorCode.innerText = randomColor;
});