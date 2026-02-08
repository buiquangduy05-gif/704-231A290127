const pass = document.getElementById("pass");
const confirmPass = document.getElementById("confirm");
const msg = document.getElementById("msg");
const form = document.getElementById("form");

function check(){
    if(confirmPass.value === "") return;

    if(pass.value === confirmPass.value){
        msg.textContent = "Mật khẩu khớp ✔";
        msg.className = "msg ok";
    }else{
        msg.textContent = "Mật khẩu không khớp ✖";
        msg.className = "msg err";
    }
}

pass.addEventListener("input", check);
confirmPass.addEventListener("input", check);

form.addEventListener("submit", e=>{
    if(pass.value !== confirmPass.value){
        e.preventDefault();
        alert("Mật khẩu chưa khớp!");
    }
});

/* ===== ADMIN MODE ===== */
const adminInput = document.getElementById("admin");
const codeBox = document.getElementById("codeBox");

adminInput.addEventListener("input",()=>{
    if(adminInput.value === "admin123"){
        codeBox.style.display = "block";
        codeBox.textContent = `
function check(){
 if(pass.value === confirmPass.value){
   msg.textContent="Mật khẩu khớp";
 }else{
   msg.textContent="Không khớp";
 }
}

form.addEventListener("submit",e=>{
 if(pass.value!==confirmPass.value){
  e.preventDefault();
 }
});
        `;
    }else{
        codeBox.style.display="none";
    }
});
