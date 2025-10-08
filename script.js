//1. Show Today’s Date

let date = new Date();
console.log(`Today is ${date}`);
//-----------------------------------------------------

//2. Current Year
let year = new Date().getFullYear();
console.log(year);
//------------------------------------------------------

//3. Current Month
let month = new Date().getMonth();
console.log(month);
//------------------------------------------------------

//4.Day of the Month
let day = new Date().getDate();
console.log(day);
//------------------------------------------------------
//5. Day of the Week
let today = new Date().getDay();
console.log(today);
//-------------------------------------------------------

//6. Full Date & Time
let dateandTime = new Date().toLocaleString();
console.log(dateandTime);
//-------------------------------------------------------

//7.Only time
let time = new Date().toLocaleTimeString();
console.log(time);
//------------------------------------------------------

//8. Make a Birthday Date

let birthday = new Date();
birthday.setDate(10);
birthday.setMonth(7);
birthday.setFullYear(2002);
console.log(`My birthday date is : ${birthday}`);
//------------------------------------------------------

//9.Comparing Dates
let todayDate = new Date();
console.log(`Today is : ${todayDate}`);
let secondDate = new Date(2026, 0, 1);

if (todayDate > secondDate) {
  console.log(
    `Today's date is bigger in term of milliseconds, that is ${todayDate}`
  );
} else {
  console.log(
    `Next Year date ${secondDate} is bigger in term of milliseconds, that is ${secondDate}`
  );
}
//----------------------------------------------------------

//10.Simple Age Finder 
let currentYear = new Date().getFullYear()
let bdYear = 2002
let myAge = currentYear - bdYear
console.log(`My age is ${myAge}`);


