//while loop
let i = 0;
while (i <= 10) {
  console.log(i);
  i++;
}
//for loop
for (i = 0; i <= 10; i++) {
  console.log(i);
}
//do whiel loop
do {
  console.log(i);
  i++;
} while (i <= 10);
//es6 loops
//for of loop
//for in loop
//these two loops are used to work with iterables(string,array,object)
let pname = ["LG", "SAMSUNG", "REALME", "VIVO"];
//for in loop
for (let names in pname) {
  console.log(pname[names]);
}
//for of loop
for (const names of pname) {
  console.log(names);
}
let cinfo = {
  cid: 1002,
  cname: "abc",
  caddess: "guntur",
};
for (let info in cinfo) {
  console.log(cinfo[info]);
}
