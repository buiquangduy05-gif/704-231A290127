const track = document.getElementById("track");
let slides = track.querySelectorAll("img");

let index = 1;
let width;
let auto;
let isMoving = false;

//// CLONE
const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slides.length-1].cloneNode(true);

track.appendChild(firstClone);
track.insertBefore(lastClone, slides[0]);

slides = track.querySelectorAll("img");

//// SET POSITION
function setPosition(){
  width = slides[0].clientWidth;
  track.style.transform = `translateX(-${index * width}px)`;
}

//// RESIZE
let resizeTimer;
window.addEventListener("resize",()=>{
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(()=>{
    setPosition();
  },200);
});

//// MOVE
function move(){
  if(isMoving) return;
  isMoving = true;

  track.style.transition = "transform .5s";
  track.style.transform = `translateX(-${index * width}px)`;
  updateDots();
}

function next(){
  index++;
  move();
}

function prev(){
  index--;
  move();
}

track.addEventListener("transitionend",()=>{
  isMoving = false;

  if(slides[index] === firstClone){
    track.style.transition = "none";
    index = 1;
    setPosition();
  }

  if(slides[index] === lastClone){
    track.style.transition = "none";
    index = slides.length-2;
    setPosition();
  }
});

document.querySelector(".next").onclick = next;
document.querySelector(".prev").onclick = prev;

//// DOTS
const dotsWrap = document.getElementById("dots");

for(let i=0;i<slides.length-2;i++){
  const d = document.createElement("div");
  d.className="dot";
  if(i===0) d.classList.add("active");

  d.onclick = ()=>{
    index = i+1;
    move();
  };

  dotsWrap.appendChild(d);
}

function updateDots(){
  const dots = document.querySelectorAll(".dot");
  dots.forEach(d=>d.classList.remove("active"));

  let dotIndex = index-1;
  if(dotIndex < 0) dotIndex = dots.length-1;
  if(dotIndex >= dots.length) dotIndex = 0;

  dots[dotIndex].classList.add("active");
}

//// AUTOPLAY
function startAuto(){
  auto = setInterval(next,3000);
}
function stopAuto(){
  clearInterval(auto);
}

const carousel = document.getElementById("carousel");
carousel.addEventListener("mouseenter", stopAuto);
carousel.addEventListener("mouseleave", startAuto);

document.addEventListener("visibilitychange",()=>{
  if(document.hidden){
    stopAuto();
  }else{
    startAuto();
  }
});

//// SWIPE
let startX = 0;

track.addEventListener("touchstart",(e)=>{
  startX = e.touches[0].clientX;
});

track.addEventListener("touchend",(e)=>{
  let endX = e.changedTouches[0].clientX;

  if(startX - endX > 60) next();
  if(endX - startX > 60) prev();
});

//// KEYBOARD
document.addEventListener("keydown",(e)=>{
  if(e.key==="ArrowRight") next();
  if(e.key==="ArrowLeft") prev();
});

//// CHẠY SAU KHI LOAD ẢNH
window.addEventListener("load", () => {
  setPosition();
  startAuto();
});
