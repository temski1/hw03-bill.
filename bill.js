//მეგობრები რესტორნის ანგარიშს ინაწილებენ
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftOver = bill % friends;
const share = (bill - leftOver) / friends;

console.log(`Each friend should pay: ${share}`);
console.log(`Leftover amount: ${leftOver}`);

if (leftOver === 0) {console.log("split evenly");}else {console.log("Not even");}
if (wallet >= share && share > 0) {console.log("you can afford your share");} else {console.log("you can't afford your share");}
if (bill % 2 === 0) {console.log("bill is even");} else {console.log("bill is odd");}
if(leftOver ===0 || bill % 2 === 0) {console.log("bill is even or split evenly");} else {console.log("bill is odd and not split evenly");}
// Number ("ten") //gives NaN because "ten" is a string and not a number
console.log(Number("ten")); // NaN