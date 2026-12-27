let username = document.getElementById("username")
let password = document.getElementById("password")
let signInBtn = document.getElementById("signInBtn")
let errorbtn = document.getElementById("errorbtn")

let deleteInfo = document.getElementById("deleteInfo")
let inputBtn = document.getElementById("inputBtn")
let deleteBtn = document.getElementById("deleteBtn")



signInBtn.addEventListener("click",()=>{
    if(!username.value || !password.value){
        errorbtn.style.display = "block";
    }

    else{
        if (username.value == "aklima@gmail.com" || password.value == "1234" ) {
        alert("email password correct")
    }
    else{
         alert("email password in-correct")
    }
}
})
 
inputBtn.addEventListener("keyup", ()=> {
    if(inputBtn.value == "Delete"){
      deleteBtn.removeAttribute("disabled")
    }
    else{
        deleteBtn.setAttribute("disabled", true)
    }
})
deleteBtn.addEventListener("click", ()=>{
        deleteInfo.style.display= "none";
    });

