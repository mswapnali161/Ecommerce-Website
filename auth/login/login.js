// let form=document.getElementById("formId")
// form.onsubmit=(e)=>{
//     e.preventDefault();
//     let [email,password]=[
//         e.target[0].value,
//         e.target[1].value,
//     ]
//     let response=fetch("http://localhost:3000/users?email="+email)
//     response.then(v=>{return v.json()}).then(v2=>{
//         console.log(v2);
//         let [data]=v2
//         data.password === password
//         ?localStorage.setItem("authorization","true")
//         :alert("Wrong Credentials")
//     })
// }


// let form = document.getElementById("formId");

// form.onsubmit = (e) => {
//     e.preventDefault();

//     let [email, password] = [
//         e.target[0].value,
//         e.target[1].value
//     ];

//     let response = fetch("http://localhost:3000/users?email=" + email);

//     response
//         .then(v => {
//             return v.json();
//         })
//         .then(v2 => {
//             console.log(v2);

//             let [data] = v2;

//             if (data) {
//                 if (data.password === password) {
//                     localStorage.setItem("authorization", "true");
//                     alert("Login Successful!");
//                 } else {
//                     alert("Wrong Password");
//                 }
//             } else {
//                 alert("Email Not Found");
//             }
//         })
//         .catch(error => {
//             console.log(error);
//             alert("Something went wrong!");
//         });
// };












// // let warningDiv = document.getElementById("error-warnings");

// // let arr = [
// //     {
// //         id: "email",
// //         event: "change",
// //         express: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
// //         condition: false,
// //         warning: "Please enter a valid email address"
// //     },
// //     {
// //         id: "password",
// //         event: "change",
// //         express: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
// //         condition: false,
// //         warning: "Password should contain capital, small alphabets, digits and special character with min-length 8"
// //     }
// // ];

// arr.forEach(
//     v => {
//         let element = document.getElementById(v.id);

//         element.addEventListener(v.event, (e) => {

//             console.log(e.target.value);

//             let reg = v.express;

//             let condition = (v.express != undefined)
//                 ? reg.test(e.target.value)
//                 : v.condition.value == e.target.value;

//             console.log(condition);

//             if (!condition) {
//                 warningDiv.innerText = v.warning;
//             }
//             else {
//                 warningDiv.innerText = "";
//             }

//         });
//     }
// );




 import { isLoggedin } from "../../middlewares/middleware/isLoggedin.js";

 let form = document.getElementById("formId")

 if(!isLoggedin()){
form.onsubmit=(e)=>{
     e.preventDefault();
    let [email,password] = [
                     e.target[0].value,
                     e.target[1].value,
                ]
    let response = fetch("http://localhost:3000/users?email="+email)
     response.then(v=>{return v.json()}).then(v2=>{
        console.log(v2);
         let [data] =v2;
        data.password ===password?
         (()=>{localStorage.setItem("authorization","true")
        localStorage.setItem("id",data.id);
        window.location.href='http://localhost:5500/'
        })()
       :alert("Wrong Credentials");
     })
 }
 }
else{
    window.location.href = 'http://localhost:5500/'
  }

