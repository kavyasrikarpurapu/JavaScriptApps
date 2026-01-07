//promises chaining
const cleanroom = () => {
  return new Promise((resolve, reject) => {
    resolve("room is cleaned");
  });
};
const removegarbage = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "garbage removed");
  });
};
const winicecream = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "ice cream won");
  });
};
/*cleanroom()
  .then((result) => {
    return removegarbage(result + "->");
  })
  .then((result) => {
    return winicecream(result + "->");
  })
  .then((result) => {
    console.log("finished:" + result);
  })
  .catch((error) => {
    console.log("error:" + error);
  });
*/
//excute all promises at a time
Promise.all([cleanroom(), removegarbage("start:"), winicecream("start:")]).then(
  (message) => {
    console.log("all tasks completed");
  }
);
