//Q Create a new button elem , give it a text "click me ", bg color of red 
// and text color white, insert it as the first elem inside the body


let newButt = document.createElement("button");  // a new button element created 
newButt.innerText = "Click me";     // text "click me given"
newButt.style.backgroundColor = "red"; // bg color red given
newButt.style.color = "white";    // text color white given

let body = document.querySelector("body");  // reference taken 
body.prepend(newButt);               // insert applied


// Q -> create a <p> tag in html , give it a class & some styling ,  
// create a new class in css and append this class to the <p> elem

let newPara = document.createElement("p");  // created a <p>
body.append(newPara);
let newClass = newPara.getAttribute("class");// new class given
newPara.setAttribute("class", "content");
newPara.innerText = "Hii i'm Loving it";
newPara.style.color = "green";

// main answe begins , here we have to add an existing class "newClass which is 
// in css " to here in this atge using js

// newPara.setAttribute("class", "newClass");// this will remove the original 
// class so we will use classlist
console.log(newPara.classList);
newPara.classList.add("newClass");  // adding into the classlist

// newPara.classList.remove("content");   // removing class