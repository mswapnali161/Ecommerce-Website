let btn=document.getElementById("logout")
btn.onclick=()=>{
    localStorage.removeItem("authorization")
    localStorage.removeItem("id")
    btn.classList.add("logout")
}
console.log(localStorage.getItem("id"));
console.log(localStorage.getItem("authorization"));
let isLoggedin=localStorage.getItem("id") || localStorage.getItem("authorization")
if(!isLoggedin){
    btn.classList.add("logout")
}

