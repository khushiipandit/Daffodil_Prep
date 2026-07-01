// ARRAYS are mutable 

let ar = [3, 5, 7, 2, 6];
console.log(ar);
console.log(ar.length);
console.log(ar[3]);
ar[3] = 1;       -  //  --------------------arrays are mutable
console.log(ar);
let arr_hero = ["Hanuman", "Bheem", "Mighty_Raju", "Po", "hickup", "Toothless"]; 
// ==================================== normal for loop  =====================================================
for (let i = 0; i < arr_hero.length; i++) {
    console.log(i+1,arr_hero[i]);
}

// =================================== for of   ===============================================================

for (let i of arr_hero) {
    console.log(i.toUpperCase());
}


// Q -> given an array of marks of students , find avg marks of class

let arr_stu = [89, 90, 92, 95, 99, 97, 98];
let sum = 0;
let avg = 0;
for (let i of arr_stu) {
    sum += i;
};
avg = sum / (arr_stu.length);


console.log(avg)


// Q -> given and array of prices of 5 items, all have an offer of 10 % off on them, change the array to final price

let price = [250, 645, 300, 900, 50];
let off = 0;
for (let i = 0; i < price.length;i++) {
    off = price[i]/10;
    price[i] = price[i] - off;
}

console.log(price);

// ========================================   ARRAY METHODS ====================================================


//--------------------------- 1) Push() -> adds items at the last of te\he array-------------------------------
let fruits = ["banana", "apple", "peach"];
console.log(fruits);
fruits.push("cherry", "mango", "cheeku");
console.log(fruits);

// --------------------------2) pop() -> deletes the last item and gives the deleted value in output  -----------

let removed = fruits.pop();
console.log(fruits);
console.log(removed);

//---------------------------3) ToString() -> convertinfg array into string ---------------------------------------

console.log(fruits.toString());  //banana,apple,peach,cherry,mango 


// --------------------------4) arr1.concat(arr2,arr3) -> koin multiple arrays and returns result ------------------------------
let marvel = ["spiderman", "ironman", "thor"];
let dc = ["superman", "batman", "wonder_woman"];
let heroes = marvel.concat(dc);

// -------------------------- 5) unshift() -> similar to push , adds element in the start -----------------------

marvel.unshift("antman", "blackpanther");
console.log(marvel);

// -------------------------- 5) shift() -> similar to pop , deletes element from the start -----------------------

let val = marvel.shift();
console.log(marvel , "deleted =",val);


// --------------------------- 6) slice -> cutting a part without changing the original array ----------------

let num = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(num.slice(2, 5));


// -------------- 7) splice -> change original array (index, no. of elements to delete, elements to add) ---------
let num1 = [1, 2, 3, 4, 5, 6, 7, 8];
num1.splice(2, 2, 22, 33);
console.log(num1);

// adding an element using splice
num1.splice(2, 0, 101);
console.log(num1);

// delete an element
num1.splice(2, 1);
console.log(num1);  

//replace an element
num1.splice(2, 1, 44);
console.log(num1);

let lost = num1.splice(3);
console.log(lost);          //  [33, 5, 6, 7, 8] it will delete them after returning 
console.log(num1);              //  [1,2,44] returning the rest of the values


// comapnies


let companies = ["google", "IBM", "KPMG","Uber"];
console.log(companies);
companies.shift();        // deleting the 1st value
console.log(companies);
companies.splice(2, 1, "Ola");    // replacing 
console.log(companies);
companies.push("Amazon");   // added at last
console.log(companies); 