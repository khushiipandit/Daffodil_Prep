// let div = document.querySelector("div");
// let h3 = document.querySelector("h3");
// console.dir(div);
// console.dir(div.innerText);    // innerHTML
// console.dir(div.innerHTML);    // innerHTML

// h3.innerText = "Hii i'm Khushi"; 
// h3.innerHTML = "<i> I am a better Khushi";

// //  ================================= TEXT CONTENT -> Returns texual content for hidden elements  ===========

// let hidden = document.querySelector("h2");
// console.log(hidden.textContent); // i am invisible is shown

// =========== Q Create a h2 tag with "hello js" , append "from ABESIT" to this using js =============================
// let head2 = document.querySelector("h2");
// console.dir(head2.innerText);
// head2.innerText = head2.innerText+" From ABESIT";


// ========Q  create 3 divs with common classname-"box"  access them and add something unique in each of them 
let valueDivs = document.querySelectorAll(".box");
//================= ye hai aam zindgi ============================
// console.log(valueDivs[0]);
// console.log(valueDivs[1]);
// console.log(valueDivs[2]);
// =========== ye hai mentos -==========================================
// let k = 1;
// for(i of valueDivs) {
//     i.innerText = `i'm changed with div${k}`;
//     k++;
// }

// valueDivs[0].innerHTML = "<div>Bhoot aaya</div>";
// valueDivs[1].innerText = "I'm changed";


// ======================================================    ATRIBUTES      ===================================================================

// ================================       1) getAttribute(attr) -> to get the attribute value for a dive    =============
let div = document.querySelector("div");  // accessing the div
console.log("div");
let id = div.getAttribute("id");     // storing the attribute value
console.log(id);      // showing the value

let name = div.getAttribute("name");
console.log(name);

let para_g = document.querySelector("p");
let classs = para_g.getAttribute("class");
console.log(classs);


// ================================   2) setAttribute(attr) -> to set the attribute value for a dive    =============

console.log(div.setAttribute("name", "Mayank"));  // done in the elements section in inpect-> elements2


// =================================  3) STYLE  -->  node.style    ===============================================================================

// let div2 = document.querySelector("#box2");
// console.log(div2);      /// show div
// console.log(div2.style);    // show all style properties attached to div
// div2.style.backgroundColor = "brown";   // changing the background color of div
// div2.innerText = "Hii";  // changing the text
// div2.style.visibility = "hidden";   // changing the visibility of the div

console.log("= = CREATE USING DOM -> let el = document.createElement('div') = =");

let newEl = document.createElement("div");  // creating a new div
console.log(newEl);

console.log("============ INSERT   ===========================");

// 1) node.append(el) : adds at the end of node(inside)
// 1) node.prepend(el) : adds at the start of node(inside)

newEl.append("Hii");   
console.log(newEl);
// trying to show the created part on screen 
let newButt = document.createElement("button");
newButt.innerText = "Click me";
console.log(newButt);

let fetchedDiv = document.querySelector("#box2");   
fetchedDiv.append(newButt);                         // adding at the last of div 
fetchedDiv.prepend(newButt);                       // adding at the first of div 


// 1) node.after(el) : adds at the end of node(outside the node)
// 1) node.before(el) : adds at the start of node(outside the node)

fetchedDiv.after(newButt);                         // adding at the last of div 
fetchedDiv.before(newButt);                       // adding at the first of div 


// trying again with craeting a heading and placing it after the p->i'm the man


let newPara = document.createElement("h1");    // create a new para
newPara.innerText = "i'm a successful man";    // add text
console.log(newPara);                          // print it

let para = document.querySelector("p");         // access the reference point
para.after(newPara);                         // specifying the location
document.querySelector("body").prepend(newPara);  // adding fisrt inside the body
 
console.log("============ DELETE   ===========================");

// node.remove() -> removes the node

let dltButt = document.querySelector("button");    // acessing the button
dltButt.remove();                       // deleting the acessed button


// appendChild()->
//removeChild() -> 