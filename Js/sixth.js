// =========================== WINDOW OBJECT -> an open global object created by browser and not by javascript , 
// it has many properties and functions (window.alert("hello")) == alert("hellow") =====================

// ===================================== HTML ko JS main access krne ka treek hai DOM for ynamic changes ==============================
console.log("=========================   --------------- DOM ---------------  =================================")

console.dir(window.document.body.childNodes[1]);
document.body.style.background = "green";

document.body.childNodes[3].innerText = "aaj wednesday hai";

// =========================================   DOM MANIPULATION   =====================================================================
//----1) Selecting with ID #(UNIQUE)  --------------------------------------------------------------------------------------------------------
let storeId = document.getElementById("para");
console.dir(storeId);

//----2) Selecting with CLASS  . -------------------------------------------------------------------------------------------------------

let storeClass = document.getElementsByClassName("buttClass");
console.dir(storeClass);


//----3) Selecting with TAG NAME  . -------------------------------------------------------------------------------------------------------
let paraStore = document.getElementsByTagName("div")
console.log(paraStore);
// ?  document.getElementsByTagName("div").innerText = "Hii i'm Khushi";

//----4) Selecting with Query Selector  (CSS selector)  -> returns first element only  . -------------------------------------------------------------------------------------------------------
let firstbutton = document.querySelector("p");
console.dir(firstbutton);

let allDivs = document.querySelectorAll("p");
console.dir(allDivs);

// using class inn quesry selection 
let firstClass = document.querySelector(".myClass");
console.dir(firstClass);

let allbutt = document.querySelectorAll(".myClass");
console.dir(allbutt);

// using ID inn quesry selection 
let firstId = document.querySelector("#myId");
console.dir(firstId);

let allId = document.querySelectorAll("#myId");
console.dir(allId);





//     -----------------------------     CHANGE VALUES ----------------------------------------------------------
//===========================================================================================================================
console.log("=============================== 1) tagName -> returns tage for element nodes     =================================    ")

console.log(firstId.tagName);   // 

let firstbuttonn = document.querySelector("p");
console.dir(firstbuttonn.tagName);


console.log("=============================== 2) innerText ->      =================================    ")
let div = document.querySelector("div");
console.dir(div);


// ==================   sike baad change.js ==================================================



