// tab
const buttons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".content");

buttons.forEach(btn=>{
    btn.addEventListener("click",()=>{
        buttons.forEach(b=>b.classList.remove("active"));
        contents.forEach(c=>c.classList.remove("active"));

        btn.classList.add("active");
        contents[btn.dataset.tab].classList.add("active");
    });
});

// admin
function checkAdmin(){
    const pass = document.getElementById("pass").value;
    if(pass === "admin123"){
        document.getElementById("solution").style.display="block";
    }else{
        alert("Sai mật khẩu");
    }
}
