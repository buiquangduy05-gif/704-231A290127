const bg = document.getElementById("bg");
const mid = document.getElementById("mid");
const front = document.getElementById("front");

// PARALLAX SCROLL
window.addEventListener("scroll", () => {

    let scroll = window.scrollY;

    // tốc độ khác nhau cho mỗi layer
    bg.style.transform = `translateY(${scroll * 0.2}px)`;
    mid.style.transform = `translateY(${scroll * 0.4}px)`;
    front.style.transform = `translateY(${scroll * 0.6}px)`;

    fadeIn();
});


// FADE ANIMATION
const faders = document.querySelectorAll(".content");

function fadeIn(){
    let trigger = window.innerHeight * 0.85;

    faders.forEach(el=>{
        let top = el.getBoundingClientRect().top;
        if(top < trigger){
            el.classList.add("show");
        }
    });
}
