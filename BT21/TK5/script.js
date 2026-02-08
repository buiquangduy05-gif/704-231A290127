const headers = document.querySelectorAll(".header");

headers.forEach(h=>{
    h.addEventListener("click",()=>{

        const content = h.nextElementSibling;

        // đóng accordion khác
        document.querySelectorAll(".content").forEach(c=>{
            if(c!==content){
                c.style.maxHeight=null;
                c.previousElementSibling.classList.remove("active");
            }
        });

        h.classList.toggle("active");

        if(content.style.maxHeight){
            content.style.maxHeight=null;
        }else{
            content.style.maxHeight=content.scrollHeight+"px";
        }
    });
});

// admin
function checkAdmin(){
    const pass = document.getElementById("pass").value;
    if(pass==="admin123"){
        document.getElementById("solution").style.display="block";
    }else{
        alert("Sai mật khẩu");
    }
}
