//this keyword importance
const empinfo = {
  fname: "Kavya",
  lname: "Karpurapu",
  fullname: function () {
    return this.fname + " " + this.lname;
  },
};
console.log(empinfo.fullname());
