const mInfo = {
  mtitle: "OG",
  heroname: "Pawan Kalyan",
  director: "Sujith",
};
//to get specific property
console.log(mInfo.director); //dot property
console.log(mInfo["heroname"]); //accesser
for (let info in mInfo) {
  console.log(mInfo[info]); //without property
}
//object.keys
//to retrive keys
Object.keys(mInfo).forEach((key) => {
  console.log(key);
});
//objet.values
//to retrive values
Object.values(mInfo).forEach((values) => {
  console.log(values);
});
//object.entries
Object.entries(mInfo).forEach((entry) => {
  console.log(entry[0] + " " + entry[1]);
});
//nested objects
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const cartItems = {
  items: [
    { pid: 1, pname: "drone", pprice: 20000 },
    { pid: 2, pname: "ac", pprice: 30000 },
  ],
  shipAdd: {
    streetName1: "guntur",
    streetName: "vadlamudi",
    pincode: 522034,
  },
  userInfo: {
    userid: "123",
    username: "kavya",
  },
};
console.log(cartItems.userInfo.username);
