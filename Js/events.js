// ======= EVENTS -> change in state of an ibject ==================
let btn1 = document.querySelector("#btn1");

// btn1.onclick = () => {
//     console.log("bravo ! button was click");
//     let a = prompt("eneter a number");
//     a++;
//     console.log(a);

    
// }
// ======== EVENT OBJECT -> special obj having all details about the event  ek 
// baar m ek hi function handling an even can be written   ======
let div1 = document.querySelector(".divHover");
// div1.onmouseover = (evt) => {
//     console.log("you're over the div1");
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
// }


// ====  EVENT LISTENERS -> keeps listening for events and we can multiple of them for single event   ==============================
// event listener node.addEventListener(event,callback) , node.reoveEventListener(event, callback)

btn1.addEventListener("click", (evt) => {     // handler 1
    console.log("button 1 was clicked",evt.type);
})
const handler2 = () => {                // handler 2
    console.log("button 1 was clicked handler 2");
 }
 btn1.addEventListener("click", handler2)

// -------------- Removing event listener  // callback reference must be same 
 
btn1.removeEventListener("click",handler2)


// Q ->  Create a toggle button that changes the screenn to dark-mode when 
//  clicked & light mode when cliked again

let btnTheme = document.querySelector("#btn_theme");
let body = document.querySelector("body");
let mode = "light";
btnTheme.addEventListener("click", () => {
    if (mode == "light") {
        mode = "dark";
        // body.style.backgroundColor = "black";
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else {
        mode = "light";
        // body.style.backgroundColor = "white";
        body.classList.add("light");
        body.classList.remove("dark");

    }
    
    console.log(mode);
})