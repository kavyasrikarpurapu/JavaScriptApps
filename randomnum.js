const randomnumgen = new Promise((resolve, reject) => {
  const randomnum = Math.floor(Math.random() * 10) + 1;
  if (randomnum > 4) {
    resolve("positive number");
  } else {
    reject("negative number");
  }
});
randomnumgen
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
