//with closer
const counterres = (() => {
  let counter = 0;
  return function () {
    counter += 1;
    return counter;
  };
})(); //IIFE(immediate invoking function expression) (or)
// self invoking functions
console.log(counterres());
console.log(counterres());
console.log(counterres());
