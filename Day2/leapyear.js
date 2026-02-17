let year = 2017;
let month = 2;

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

let days = isLeapYear(year) ? 29 : 28;
console.log("Days in February:", days);