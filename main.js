const btn=document.querySelector(".btn");

const container=document.getElementById("radio-container");



btn.addEventListener("click",()=>{

    container.innerHTML = `   <div class="form-check">
          <input class="form-check-input coler1" type="radio" name="radioDefault"
            id="radioDefault1" value="Skinny.html" onclick='display(this.value)'>
          <label class="form-check-label" for="radioDefault1">
           الجسم النحيف
          </label>
        </div>
        <div class="form-check">
          <input class="form-check-input coler1" type="radio" name="radioDefault"
            id="radioDefault2" value="Fat.html" onclick='display(this.value)'>
          <label class="form-check-label" for="radioDefault2">
          الجسم السمين
          </label>
        </div>`

        container.style.marginLeft=250 +'px' ;

        container.style.backgroundColor='black';
        container.style.color='#fff';
})






const display=(value)=>{
   window.location.href=value; 
}