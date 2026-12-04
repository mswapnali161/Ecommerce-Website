import { isLoggedin } from "../middlewares/middleware/isLoggedin.js";

console.log("Welcome to Profile Page");
// import {isLoggedin} from "../middlewares/isLoggedin.js";
let getProfile=async(id)=>{
    const profile=document.getElementById("profile")
    let response = await fetch("http://localhost:3000/users/"+id);
    let data=await response.json()
    const str=`<hr><p><b>Name:</b> ${data.username}</p>
    <p><b>Email:</b> ${data.email}</p>
    <p><b>Phone:</b> ${data.phone}</p><hr>`
    profile.innerHTML=str;
}

if(isLoggedin())
{
   getProfile(localStorage.getItem("id"));
}