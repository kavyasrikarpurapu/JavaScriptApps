//arrays in js
let pnames = ["REALME", "LG", "SAMSUNG", "VIVO"]; //literal syntax
let price = new Array(20000, 30000, 50000, 40000); //object syntax
console.log(pnames[0]); //for of
for (let names of pnames) {
  console.log(names);
}
//for each
let names = pnames.forEach((values) => {
  console.log(values);
});
//to add push(),unshift(),splice()
pnames.push("ONE PLUS");
console.log(pnames);
//unshift()
pnames.unshift("OPPO");
console.log(pnames);
//splice
pnames.splice(2, 0, "NOKIA", "MOTO");
console.log(pnames);
//replace()
pnames[2] = "google";
console.log(pnames);
//pop(),shift(),delete operator
pnames.pop();
console.log(pnames);
//shift()
pnames.shift();
console.log(pnames);
//delete operator
//delete pnames[2];
//console.log(pnames);
//to know length
console.log(pnames.length);
//to get portion of array values
//slice()
console.log(pnames.slice(2, 4));
console.log(pnames.slice(-4, -2));
//sort()
console.log(pnames.sort());
//reverse()
console.log(pnames.reverse());
console.log(price.sort());
console.log(price.reverse());
//arrys new methods(ES6+)
//reduce()
let sum = price.reduce((total, val) => {
  return total + val;
});
console.log(sum);
//map
const offerprice = price.map((val) => {
  return val - 5000;
});
console.log(offerprice);
//to concate arrays
const pname1 = ["Iphone", "Nokia"];
console.log(pnames.concat(pname1));
//spread()
let pname2 = [...pnames, ...pname1];
console.log(pname2);
//we need to explore remaining methods
