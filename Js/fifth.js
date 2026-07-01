//  ============================   FUNCTION  function functionName() {} ======================================

function add(a ,b) {             // a , b are paramater aka local variables in this function
    console.log(a + b);
    return a;
}

console.log(add(3,4));

// ---------------------    ARROW FUNCTIONS const functionName = (param1,...param n) => {}      ----------------

const arrowSum = (x, y) => {
    return (x + y);
}


console.log(arrowSum(5, 7));

// Q take a string in parameter and resturn the number of vowels 

const vow = (str) => {
    let count = 0;
    // let vow = ["a", "e", "i", "o", "u"];
    for (let i of str) {
        if (i === "a" || i === "e" || i === "i" || i === "o" || i === "u" ) {
            count++;
        }
    }
    return count;
}

console.log(vow("khushi"));


// ======================= FUNCTION VS METHOD ============================================================

// FUNCTION is like a blackbox , it produces output from the given input everytime we call it 
// METHOD is when we associate a function with an object(like string) or data structure ex toUpperCase() is 
// associated with strings we can't use it for array or any other object but we can use a function for multiple onjects


// ------------------- FOR EACH  arr.forEach(callBackFunction)  ---------------------------------------

//  CALLBACK FUNCTION is a function which is passed as an argument to another function  ---------------


let arr = [1, 2, 4, 5, 6, 7, 8, 9];
arr.forEach(function countEven(i) {
    // let k = 0;
    // if (i % 2 == 0) {
    //     k++;
    // }
    // return k;
    // console.log(i);
}
);

// passing an arrow function inside forEach

console.log("=====================================================================================");



arr.forEach((i , idx ,arr) => {    // for each is used to perform something for each element of an array
    // if (i % 2 == 0) {
        // console.log(i*2 , idx);
    // }
    console.log(i,idx, arr); // printing the value , index , array 1 0 (8) [1, 2, 4, 5, 6, 7, 8, 9]
// fifth.js:65 2 1 (8) [1, 2, 4, 5, 6, 7, 8, 9]
// fifth.js:65 4 2 (8) [1, 2, 4, 5, 6, 7, 8, 9]
// fifth.js:65 5 3 (8) [1, 2, 4, 5, 6, 7, 8, 9]
// fifth.js:65 6 4 (8) [1, 2, 4, 5, 6, 7, 8, 9]
// fifth.js:65 7 5 (8) [1, 2, 4, 5, 6, 7, 8, 9]
// fifth.js:65 8 6 (8) [1, 2, 4, 5, 6, 7, 8, 9]
// fifth.js:65 9 7 (8) [1, 2, 4, 5, 6, 7, 8, 9]
}
);


//Q What are higher order functions -> these are the fncts which ether uses a function as a parameter or they 
// return a function as tehir output like , forEach which is a higher order function or also method


//Q given array of numbers , pprint the squre of each using forEach


let arr1 = [1, 2, 4];

// arr1.forEach((val) => {
//     console.log(val*val);
// })
 // another way of callaback is to make a function and then calling it inside the forEach
const calSquare = (val) => {
    console.log(val*val);
}
   
arr1.forEach((calSquare))



// ========================   ARRAY METHODS ======================================================

// ------- 1) MAP -> creates a new array with some operations on the previous one , the callback's return values are 
// used to create this new array   ----- arr.map(callBackFnxn (value) )---------------

console.log("========================           MAP            ===================================");

let arr2 = [1, 2, 4];

let new_arr2 = arr2.map((i) => {
    return(i * 2);
})


console.log(new_arr2);
console.log("original array", arr2);


// ------- 2) FILTER -> Creates a new array after applying a condition / filter ex even values
console.log("======================     FILTER            ===============================");

let arr3 = [1, 2, 4, 5, 6, 7, 8, 9];
let even_arr3 = arr3.filter((val) => {
    if (val % 2 == 0) {
        return val;
    }
})
console.log("ORIGINAL:",arr3);
console.log(even_arr3);

// ------- 3) REDUCE -> \Performs one operation & reduces the array to a single value and returns that value

console.log("======================     REDUCE            ===============================");

//------------------------------------------------- sum of elements of the array --------------------------

let arr4 = [1, 2, 3, 4,5];
let sum = arr4.reduce((prev, curr) => {
    return prev + curr;
})

console.log("the sum is ", sum);

//------------------------------------------------- largest element of the array ------------------------------
let large = arr4.reduce((prev, curr) => {
    return prev > curr ? prev:curr;
})

console.log("the largest element is ",large);

//===================================== Q given marks of student array , filter marks > 90 ====================
console.log("======================     answer          ===============================");

let stuMarks = [89, 67, 90, 96, 93, 34];
let topper = stuMarks.filter((marks) => {
    return marks > 90;
})

console.log(topper);

// ==== Q take an input (n) form user  and create an array from 1 to n , use reduce to sum  and product of all
//  elements , ===========================

let n = prompt("Enter a number");
let userArray = [];
console.log("======================     answer 2          ===============================");

for (let i = 1; i <= n; i++) {
    userArray[i-1] = i;
}
console.log(userArray);

let arraySum =  userArray.reduce((prev, curr) => {
    return prev + curr;
})
let arrayProd = userArray.reduce((prev, curr) => {
    return prev*curr;
})
;
console.log(arraySum);
console.log(arrayProd);