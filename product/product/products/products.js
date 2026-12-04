// console.log("Welcome to Products Page");
// import {isLoggedin} from "../../middlewares/isLoggedin.js";

import { isLoggedin } from "../../../middlewares/middleware/isLoggedin.JS";

// isLoggedin();
console.log("Welcome to Products Page");
// import { isLoggedin } from "../../middlewares/isLoggedin.js";
// let flag =isLoggedin();
// if(flag){
//     let pdiv = document.getElementById("productgrid")
    
//     getProducts(pdiv)
// }
// async function getProducts(div){
//     let response = await fetch("http://localhost:3000/products")
//     div.innerHTML=""
//     let pathstr = "./../."
//     let data = await response.json();
//     data.forEach(element => {
//         let ele = document.createElement("div")
//         let productstr =`<h2>Name: ${element.name}</h2>
//     <img src="${pathstr+element.image}" alt="${element.name}" height="150px">
//     <a href="http://localhost:5500/product/Product/product.html/?productid=${element.id}"> <button>Go to Product</button></a>`
//     ele.innerHTML=productstr;
//     div.append(ele)
//     });
// }

//  import { isLoggedin } from "../../middlewares/isLoggedin.js";
 let flag =isLoggedin();
if(flag){
    let pdiv = document.getElementById("productgrid")
    
     getProducts(pdiv)
 }
 async function getProducts(div){
    let response = await fetch("http://localhost:3000/products")
     div.innerHTML=""
    let pathstr = "../../."
     let data = await response.json();
     data.forEach(element => {
        let ele = document.createElement("div")
         let productstr =`<h2>Name: ${element.name}</h2>
     <img src="${pathstr+element.image}" alt="${element.name}" height="150px">
     <a href="http://localhost:5500/product/product/product.html?productid=${element.id}"> <button>Go to Product</button></a>`
     ele.innerHTML=productstr;
     div.append(ele)
     });
 }

// import {isLoggedin} from "../../middlewares/isLoggedin.js";
 