//step 1- all the element

const page = document.getElementById("page");
const heading = document.getElementById("heading");
const redbtn = document.getElementById("redbtn");
const greenbtn = document.getElementById("greenbtn");
const bluebtn = document.getElementById("bluebtn");
const yellowbtn = document.getElementById("yellowbtn");


//console.log("page",page);
//step 2
function changecolor(color,message){
    page.style.backgroundColor = color;
    heading.innerHTML =message;
}

//step 3
redbtn.addEventListener("click",function(){
    changecolor('red','red secleted');
})

bluebtn.addEventListener("click",function(){
    changecolor('blue','blue secleted');
})

greenbtn.addEventListener("click",function(){
    changecolor('green','green secleted');
})

yellowbtn.addEventListener("click",function(){
    changecolor('yellow','yellow secleted');
})

const resetbtn = document.getElementById('resetbtn');

resetbtn.addEventListener('click',function(){
    changecolor('white','choose a color');
})

