// // console.log("hiii khushi");
// age = 24;
// console.log(typeof age);
// console.log(age);
// name = "Tony";
// console.log(typeof name);
// console.log(name);
// // price = 150.50;
// // console.log(price);
// // x = null;                            // pta hai iske andr kya hai , iske andr ek khali value hai
// // console.log(x);
// // y = undefined;                      // pta hi nhi hai iske andr kya hai
// // console.log(y);

// // name = 25
// console.log(name);
// console.log(typeof name);
// console.log(typeof age);
// age = "khushi";
// console.log(age);
// console.log(typeof age);


// // cases in variable declaration 

// fullName = "camel case";
// full_name = "snake case";
// FirstName = "pascal case";

 

// ================================== LET     ,    VAR     ,    CONST     ========================================

// let(can't be re-declared but can be updated , block scope) , 
// const(can't be re-declared or updated , block scoped) ,
// var(can be re-declared & upadated , global scope)

let fullName = "poonam";
// let price = 30.5;
// let age = 34;
let a;
console.log(a); // undefined


const PI = 3.14;

// ===============================================  DATA TYPES    ===================================================

//  -----------------------------------------  PRIMITIVE DATA TYPES  ---------------------------------------------

let age = 25;
console.log(typeof (age));

let price = 100.50;
console.log(typeof (price));

let firstNmae = "khushi";
console.log(typeof (firstNmae));

let isFollow = true;               //boolean
console.log(typeof (isFollow));

let x;                        // undefined
console.log(typeof (x));     // undefined

let y = null;              // null
console.log(typeof (y));   // object

let m = BigInt("123");
console.log(typeof (m));    // bigint
console.log(m);     //  123n

let n = Symbol("Hello");
console.log(typeof (n));
console.log(n);

//  ---------------------------------- NON PRIMITIVE DATA TYPES  -(Array , object)--------------------------------------

const student = {
    name: "khushi",
    age: 25,
    cgpa: 9.8,
    isPass: true,
};


console.log(student);
console.log(typeof student); // object
console.log(student['age']);
console.log(student.age);

student.age = student.age + 1;  // object key's value updation
console.log(student.age);


const product = {
    title: "Ball Pen",
    rating: 4,
    price: 10.4,
};

const profile = {
    userName: "KhushiP",
    followers: 78,
    following: 125,
    post: 3,
    bio: "I am a programmer",
    isFollow: true,
};

console.log(typeof profile);
console.log(typeof profile["isFollow"]);