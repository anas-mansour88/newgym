const input = Array.from(document.querySelectorAll(".form-control"));
const btn = document.querySelector(".btn");

const results = JSON.parse(localStorage.getItem("results") || "[]");

const r=document.querySelector(".result");

let curantindex = 0;

btn.addEventListener("click", (e) => {
  e.preventDefault();

  // أخذ القيم من المدخلات وتحويلها إلى أرقام
  const length = parseFloat(input[0].value);
  const weight = parseFloat(input[1].value);
  const age = parseFloat(input[2].value);

  // التأكد أن القيم موجودة قبل الحساب
  if (!length || !weight || !age) {
    alert("يرجى إدخال الطول والوزن والعمر!");
    return;
  }

  display(weight, length, age);
});

const display = (weight, length, age) => {
  curantindex = (10 * weight + 6.25 * length - 5 * age) * 1.725;
  console.log("Calorie estimate:", curantindex);


    results.push(curantindex);
  localStorage.setItem("results", JSON.stringify(results));
   

  r.innerHTML=curantindex;
  
};




