console.log("Hello World")

for (let i = 1; i <= 5; i++) {
    console.log("i am the best");
}
console.log("loop has ended");

let i = 0;
while (i <= 5) {
    console.log("baby", i);
    i++;
}

i = 12;
do {
    console.log("baby", i);
    i++;
} while (i <= 11);


// ==========   for of ( used to iterate on strings & arrays )==============

let str = "Khushi Pandit"
for (let i of str) {
    console.log(i);
}


// =============== for in ( isse iterator main object ki keys aajati hai , also used for arrays) ============
let student = {
    name: "khushi",
    age: 25,
    cgpa: 9.8,
    isPass: true,
};

for (let i in student) {
    console.log(i);
}


// even numbers upto 100
for (let i = 0; i <= 100; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

// user may guess the number untill guesses right

// gameNumber = 25;
// let userGuess = prompt("Guess the number");

// while (userGuess != gameNumber) {
//     userGuess = prompt("your guess was wrong, guess again");
// }
// console.log("Bravoo ! you guessed right");


// =========================================    STRINGS      ========================================================

// str.length
let strr = "Khushi";
console.log(strr.length);
console.log(strr[1]);

// =============== template literals   ==    string interpolation   ====================

let specialStr = `this is a template literal`;
console.log(specialStr);

console.log(`${student.name} has got ${student.cgpa} cgpa`)


//=======    escape characters  \n = line space , \t = tab space , they take length ofsingle character ==========

console.log("khushi\npandit");
console.log("khushi\tpandit");


// ===========  STRING Methods (they do not change the original string bcz strings are immutable) ================
let _str = "Mayank";
// =============================================  1) to upper case  ====================================
console.log(_str.toUpperCase());  
// ==================================================== 2) to lower case  =============================
console.log(_str.toLocaleLowerCase());  
// _str = _str.toUpperCase();  // this is how original string can be changed
console.log(_str);

//============================== 3) trim method  (only trimsthe front and back space of the sentance)=================

let _str_ = "            Khushiyan bhut hain         ";
console.log(_str_);   //             Khushiyan bhut hain         
console.log(_str_.trim());   // Khushiyan bhut hain 

// =======================  4) Slice method (end value is non inclusive )  =====================================

let _nstr = "01234567";
console.log(_nstr.slice(1, 4)); //123
console.log(_nstr.slice(4)); //4567    = end value is optional , prints all till end if not given 
console.log(_str.slice(0, 4));

// ========================  5) Concatination -> s1.conncat(s2); == s1+s2  =======================================

console.log(strr.concat(_str));


// ============================ 6) Replace -> s.repplace("x","y") x-> replaced , y -> replacement ================

console.log(strr.replace("Kh", "M")); // Mushi
console.log(strr.replace("h", "M")); // KMushi -> changes only first h 
console.log(strr.replaceAll("h", "M")); // KMusMi
console.log(strr);  // Khushi  ->  didn't replaced the original string


// ======================== 7) Character at -> s.charAt(indx)  =================================================

console.log(strr.charAt(3));    //  s in Khushi


// generate prompt to ask user to enter the full name , and generate a generate a username for that user 
// ( start with @ , followed by their fullname and end with the length of their fullname )

let userName = prompt("Enter your full name without space");
let genName = `@${userName}${userName.length}`;
console.log("Your generated user name is", genName);