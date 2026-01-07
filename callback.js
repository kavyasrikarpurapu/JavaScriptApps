//synchronization method
console.log("hi");
let prices = [20000, 50000, 30000, 80000];
const newprices = prices.filter((prices) => {
  return prices > 20000;
});
console.log(newprices);
console.log("hello");
