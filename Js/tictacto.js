// ================ accessing all the buttons   =================
let btns = document.querySelectorAll(".box");     // accessing all 9 buttons using their common class "box"
// console.log(btns);   

let resetButt = document.querySelector(".resetButt");  // accesing the reset button
// console.log(resetButt)

// accessing the new game button 
let newGame = document.querySelector("#newGame");

// accesing the winner msg container
let winMsg = document.querySelector(".msg-conatiner");
let msg = document.querySelector("#msg");

// ===========================  player turn tracking =============
let turn0 = true; // player0
let turnX = false;

// ====================    winning pattern    ===============
let winPatterns = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8]
];
// console.log(winPatterns[2]); //(3) [6, 7, 8]
// console.log(winPatterns[2][2]); //8





// ========    button click event getting listened =================

btns.forEach((box) => {
    box.addEventListener("click", () => {
        // console.log("box was clicked");
        // console.log(box);     // this box is just a varibale storing the actual box button which is clicked
        if (turn0) {
            box.innerText = '0';
            turn0 = false;
            // turnX = true;
        } else {
            box.innerText = "X"
            // turnX = false;
            turn0 = true;
        }
        box.disabled = true;   // button being disabled once it is clicked 



        // ========================= checing who wins through a function ==============

        checkWinner();

    })  
})







// ===============disabling all the buttons as soon as we get a winner =============
const disableBoxes = () => {   
    for (let k of btns) {
        k.disabled = true;
    }
}
 // ===================   enabling all buttons for a new game to begun =============
const enableBoxes = () => {
    for (let k of btns) {
        k.disabled = false;
        k.innerText = "";  // removing text from the boxes for new game
    }
}
// =======================    RESET GAME    BUTTON  FUNCTION  ===================

const resetGame = () => {
    turn0 = true;     // making the turn 0 true again
    enableBoxes();    // enabling all the boxes 
    winMsg.classList.add("hide");      // hiding the winner messsage conatiner
    
}

newGame.addEventListener("click", resetGame);
resetButt.addEventListener("click", resetGame);

// ==================== SHOW WINNER =====================================
const showWinner = (winner) => {
    msg.innerText = `Bravo!! player ${winner} won`;  // sending the winner msg
    winMsg.classList.remove("hide");    // showing the hidden msg

    disableBoxes(); // disabling function is called here after the winner is found
}

const checkWinner = () => {
    for (let pattern of winPatterns) {   // traversing over the winning pattern array
        // console.log(pattern[0],pattern[1],pattern[2]);  //bringing the elements on a positions of boxes ->
        // console.log(
        //     btns[pattern[0]].innerText,     // it shows position 0 pr kya element hai 
        //     btns[pattern[1]].innerText,     // it shows position 1 pr kya element hai 
        //     btns[pattern[2]].innerText      // it shows position 2 pr kya element hai
        
        // ); //  -> btns wale array ke is index p jao

        let pos1Value = btns[pattern[0]].innerText;
        let pos2Value = btns[pattern[1]].innerText;
        let pos3Value = btns[pattern[2]].innerText;
        // console.log(pos1Value,pos2Value,pos3Value);
        if (pos1Value != "" && pos2Value != "" && pos3Value != "") {          // condition that all three positions must not be empty
            if (pos1Value === pos2Value && pos2Value === pos3Value) {
                // alert(`Player ${pos1Value} wins!!!`); 
                // showing the winner msg
                showWinner(pos1Value);
                
                
            }
        }
    }    
}




