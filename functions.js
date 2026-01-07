//functions in js
//function without parameters
function showMessage() {
  console.log("hi");
}
showMessage();
//function with parameters
function sumOfNumbers(a, b) {
  console.log("sum is" + (a + b));
}
sumOfNumbers(10, 30);
//function with return value
function mulResult(a, b) {
  return a * b;
}
const result = mulResult(10, 20);
console.log("multiplication is" + result);
//es6 functions
//arrow function without parameters
const first = () => {
  console.log("arrow function demo");
};
first();
//arrow function with parameters
const addNumbers = (a, b) => {
  //arrow function in simple way(if it contains single line)
  console.log(a + b);
};
addNumbers(10, 20);
const addNumber1 = (a, b) => a + b;
console.log("sum is", addNumber1(10, 20));
//arrow function with return value
const mulNumbers = (a, b) => {
  return a * b;
};
const res = mulNumbers(10, 20);
console.log("multiplication is" + res);
//in a simple way
const mulNum1 = (a, b) => a * b;
const res1 = mulNum1(10, 30);
console.log("multiplication is" + res1);
//rest parameter
const demo = (a, b, ...c) => {
  //rest parameter usage
  console.log(a);
  console.log(b);
  console.log(c);
};
demo(10, 20, 30, 40, 50);
//default parameter
const addNumbers1 = (a, b = 10) => {
  console.log(a + b);
};
addNumbers1(30);
