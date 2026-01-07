//callback with ananmous function
let prices = [40000, 50000, 90000, 20000];
const newprices = prices.map((val) => {
  return val - 5000;
});
console.log(newprices);
//callback with named function
function sample() {
  console.log("hi");
}
function demo(callback) {
  return callback;
}
demo(sample());
