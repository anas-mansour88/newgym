 const container=document.getElementById("radio-container");
const btn=document.querySelector(".btn");


  btn.addEventListener("click", () => {
      container.innerHTML = `
        <div class="form-check  form-check-inline">
          <input class="form-check-input" type="radio" name="radioDefault" id="radio1" value="saturday.html" onclick='display(this.value)'>
          <label class="form-check-label" for="radio1">
          السبت  
          </label>
        </div>
        <div class="form-check  form-check-inline">
          <input class="form-check-input" type="radio" name="radioDefault" id="radio2" value="sunday.html" onclick='display(this.value)'>
          <label class="form-check-label" for="radio2">
          الاحد
          </label>
        </div>
        <div class="form-check  form-check-inline">
          <input class="form-check-input" type="radio" name="radioDefault" id="radio3" value="monday.html" onclick='display(this.value)'>
          <label class="form-check-label" for="radio3">
            الاثنين
          </label>
        </div>
          <div class="form-check  form-check-inline">
          <input class="form-check-input" type="radio" name="radioDefault" id="radio1" value="tuesday.html" onclick='display(this.value)'>
          <label class="form-check-label" for="radio1">
            الثلاثاء
          </label>
        </div>
        <div class="form-check  form-check-inline">
          <input class="form-check-input" type="radio" name="radioDefault" id="radio2" value="wed.html" onclick='display(this.value)'>
          <label class="form-check-label" for="radio2">
           الاربعاء
          </label>
        </div>
        <div class="form-check  form-check-inline">
          <input class="form-check-input" type="radio" name="radioDefault" id="radio3" value="thurs.html" onclick ='display(this.value)'>
          <label class="form-check-label" for="radio3">
         الخميس
          </label>
        </div>
         <div class="form-check  form-check-inline">
          <input class="form-check-input" type="radio" name="radioDefault" id="radio3" value="tuesday.html" onclick ='display(this.value)'>
          <label class="form-check-label" for="radio3">
          الجمعة
          </label>
        </div> `
          
      
        container.style.backgroundColor='black';
        container.style.color='#fff';
        container.style.display='flex';
        container.style.gap=5 +'px';
  
        container.style.right=200+'px';
       
  })


  const display=(value)=>{
   window.location.href =value ;
  }