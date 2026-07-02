// defining two varibales to store the user and computer scores 
let uScore = 0;
let cScore = 0;


// ================= accessing the score board   =================

let userScore = document.querySelector("#userScore");
let compScore = document.querySelector("#compScore");



//  ============================ accesing the message container

let msgCont = document.querySelector(".msgContainer");
let msg = document.querySelector("#msg");


// accessing the three choices 
let choices = document.querySelectorAll(".choice");
// console.log(choices);
//// =========== 1) function for generating computer choice ==================
const genCompChoice = () => {
    // choices are "Rock", "Paper, "Scissor"
    let options = ["rock", "paper", "scissors"];
    let compChoice = Math.floor(Math.random()*3);
    // console.log(compChoice);  // computer choice
    return compChoice;
    
}

// =========== 1) function for entire game ==================
// computer's random choice generation , comarision for winner & score updation

const playGame = (userChoice) => {
    let options = ["rock", "paper", "scissors"];

    // -------------------------user chooice 
    // console.log(userChoice);
    let userThrow = userChoice;
    //-----------generating computer's choice 
    let compThrow = options[genCompChoice()];
    console.log(`computer threw ${compThrow}`);
// =================   main game winnig logic ========================    
    if ((userThrow == "rock" && compThrow == "paper") ||
        (userThrow == "scissors" && compThrow == "rock") ||
        (userThrow == "paper" && compThrow == "scissors")) {
        // console.log(" you lost !!I Won");
        msg.innerText = `my ${compThrow} beat your ${userThrow}`;
        msg.style.backgroundColor = 'brown';
        msg.style.color = 'white';

        cScore++;
        compScore.innerText = cScore;


    }
    else if ((userThrow == "paper" && compThrow == "rock") ||
        (userThrow == "rock" && compThrow == "scissors") ||
        (userThrow == "scissors" && compThrow == "paper")) {
        // console.log(" Bravoo  i lost !! you Won")
        msg.innerText = `your ${userThrow} beat my ${compThrow}`;
        msg.style.backgroundColor = 'green';
        uScore++;
        userScore.innerText = uScore;
    }
    else {
        // console.log("Shitt !! it's a tie")
        msg.innerText = `TIE we got ${compThrow}`
        msg.style.backgroundColor = 'yellow';
        msg.style.color = 'black';


        
    };

// ============   SCORE BOARD     =================================
    
}


//============= adding event listener to these choice divs =========
choices.forEach((choice) => {    // iterating over the three choices
    choice.addEventListener("click", () => {   // bringing one choice 
        // console.log(choice);    // clicked choice
        const userChoice = choice.getAttribute("id");   // fetching id of each choice clicked
        console.log(`user threw ${userChoice} `);    // opertaion over one choice and choiceid
        playGame(userChoice);
    })
})


