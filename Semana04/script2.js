let titulo=document.querySelector("h1");
let parrafo=document.querySelector("#parrafo");

console.log(titulo);
console.log(parrafo);
console.log(titulo.textContent);

function saludar(){
    alert("hola unc");
}

let botonSaludar= document.getElementById("btnSaludar");//Si coloco un id distinto, en consola sale null, no error//
console.log(botonSaludar);
//botonSaludar.addEventListener("click",saludar);
//botonSaludar.onclick= saludar;
botonSaludar.onclick=()=>{
    alert("Hola Sistema");
}   