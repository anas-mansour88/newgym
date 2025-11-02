const radio=document.getElementById("radio-container");

const btn =document.querySelector(".btn");


btn.addEventListener("click",()=>{
    radio.innerHTML=`<div class="form- form-check-inline">
  <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault1" value="male.html" onclick="display(this.value)">
  <label class="form-check-label" for="radioDefault1" >
    ذكر
  </label>
</div>
<div class="form-check form-check-inline">
  <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault2"value="female.html" onclick="display(this.value)">
  <label class="form-check-label" for="radioDefault2">
   انثى
  </label>
</div>`
   radio.style.backgroundColor='black';
        radio.style.color='#fff';
})



const display=(value)=>{
window.location.href= value;
}