const list = document.getElementById("list");
const indicator = document.getElementById("indicator");

function calcBMI(){

    const w = parseFloat(document.getElementById("weight").value);
    const h = parseFloat(document.getElementById("height").value);

    if(!w || !h){
        alert("Nhập đầy đủ!");
        return;
    }

    const bmi = w/(h*h);
    const bmiVal = bmi.toFixed(2);

    document.getElementById("bmiValue").textContent = "BMI: " + bmiVal;

    let type="";
    let cls="";

    if(bmi < 18.5){
        type="Thiếu cân";
        cls="low";
    }
    else if(bmi < 25){
        type="Bình thường";
        cls="normal";
    }
    else{
        type="Thừa cân";
        cls="high";
    }

    const typeText = document.getElementById("bmiType");
    typeText.textContent = "Phân loại: " + type;
    typeText.className = cls;

    // thanh chỉ số
    let percent = Math.min(bmi/40*100,100);
    indicator.style.left = percent + "%";

    // lưu lịch sử
    const li = document.createElement("li");
    li.textContent = `BMI ${bmiVal} - ${type}`;
    list.prepend(li);
}
