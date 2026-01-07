//es6+ features
//how to define multi line strings
//with backtick ``
let desc = `Vignan Lara Institute of Technology & Science is a reputed engineering college.
It focuses on quality education and practical learning.
The institute encourages innovation, discipline, and ethical values.
It helps students build strong careers and a bright future.`;
console.log(desc);
//string interpolation
let firstName = "KavyaSri";
let lastName = "Karpurapu";
console.log(`${firstName} ${lastName}`);
//array destructing
const pnames = ["LG", "VIVO", "REALME"];
let [b1, b2, b3] = pnames;
console.log(b3);
console.log(b1);
console.log(b2);
//object destructing
const minfo = {
  mname: "bahubali",
  director: "rajmouli",
  producer: "shobu yarlagadda",
};
let { mname, director, producer } = minfo;
console.log(mname);
console.log(director);
console.log(producer);
