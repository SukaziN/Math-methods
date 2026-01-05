//EXERCISE 8.6 : SUCCESS! minor detail to look into
let pi = 3.14159265;
pi = pi.toPrecision(3);
console.log(pi);

let x = 5.7;
let roundedUp = Math.ceil(x);
console.log(roundedUp);
let roundedDown = Math.floor(x);
console.log(roundedDown);
let rounded = Math.round(x);
console.log(rounded);

let random = Math.random();
random *= 10;
let integer = Math.floor(random);
console.log(random);
console.log(integer);

let oneToTen = Math.ceil(random);
console.log(oneToTen);

let oneToHundred = Math.random();
oneToHundred *= 100;
let n = Math.floor(oneToHundred);
console.log(oneToHundred);
console.log(n); //figure out how to exclude 0 and only output numbers between 1 and 100 without a function and conditionals

function generateRandom() {
  let number = Math.random();
  for (number; number < 100; number *= 100) {
    console.log(Math.round(number));
  }
}
generateRandom();
