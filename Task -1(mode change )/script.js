const page = document.getElementById("page");
const changecol = document.getElementById("changecol");
let currMode = "light";

changecol.addEventListener("click",() =>{
    console.log("you are trying to change the mode");
    if(currMode === "light"){
        currMode = "dark";
        page.style.backgroundColor = "black";
    }else{
        currMode = "light";
page.style.backgroundColor = "white"
    }
    
})