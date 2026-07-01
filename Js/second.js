// let num = prompt("enter your number");
// let isMUl = num % 5 == 0 ? true : false;
// console.log(isMUl);


let marks = prompt("Enter your Marks");
if (marks >= 90 && marks <= 100) {
    console.log("grade A");
}
else if (marks >= 70 && marks <= 89) {
    console.log("grade B");

}
else if(marks >= 60 && marks <= 69) {
    console.log("grade C");
}
else if (marks >= 50 && marks <= 59) {
    console.log("grade D");
}
else {
    console.log("grade F");
}