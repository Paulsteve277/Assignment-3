const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");
const icon = hamburger.querySelector("i");

hamburger.addEventListener("click", function(){
    nav.classList.toggle("show");

    if (icon.classList.contains("fa-bars")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-bars");
    } else{
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-bars");
    }
});