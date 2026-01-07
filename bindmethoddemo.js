//bind method
const einfo = {
  eid: 2001,
  ename: "abcd",
  edetails: function () {
    return this.eid + " " + this.ename;
  },
};

const employee = {
  eid: 2002,
  ename: "pqrs",
};
let result = einfo.edetails.bind(employee);
console.log(result());
