const input=Array.from(document.querySelectorAll(".form-control"));


const btn=document.querySelector(".btn");

let users=JSON.parse(localStorage.getItem("users") || "[]")

btn.addEventListener("click",(e)=>{

    
    e.preventDefault();
    console.log('anas')
    const user={
        name:input[0].value,
        password:input[1].value,
       
    }
    users.push(user);
    localStorage.setItem("users",JSON.stringify(users));
    display();
})

const tableBody = document.querySelector(".user-data");

const display=()=>{

    const result=users.map((user,index)=>{
     
       return ` <tr>
         <td>${index+1}</td>
        <td>${user.name}</td>
         <td>${user.password}</td>
        <td> <button class='btn btn-danger' onclick='deleteitem(${index})'>delete</button> </td>
        </tr>
        `
    }).join('');
if (!tableBody) return; 
tableBody.innerHTML = result;
}

display();



const deleteitem=(index)=>{
users.splice(index,1);
 localStorage.setItem("users",JSON.stringify(users));
 display();
}

display();



const button1 = document.querySelector(".button1");

if (button1) {
  button1.addEventListener("click", () => {
    const usernameInput = document.getElementById("floatingInput");
    const passwordInput = document.getElementById("floatingPassword");

    // تحقق من وجود الحقول
    if (!usernameInput || !passwordInput) {
      console.error("حقول تسجيل الدخول غير موجودة في الصفحة");
      return;
    }

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
      alert("الرجاء إدخال اسم المستخدم وكلمة المرور");
      return;
    }

    const foundUser = users.find(
      user => user.name === username && user.password === password
    );

    if (foundUser) {
      alert("تم تسجيل الدخول بنجاح ✅");
      window.location.href = "users.html";
    } else {
      alert("البيانات غير صحيحة ❌");
    }
  });

 
}
