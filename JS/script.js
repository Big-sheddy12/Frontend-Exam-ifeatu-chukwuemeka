const burger = document.getElementById("hamburger");
const links = document.getElementsByClassName(".nav-links");

burger.addEventListener( "click", ()=>{
    links.className.toggle(".active");
});