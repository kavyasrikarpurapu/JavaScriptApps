//call method
const sinfo = {
  sdetails: function (age, qualification) {
    return (
      this.firstname + " " + this.lastname + " " + age + " " + qualification
    );
  },
};
const student = {
  firstname: "Kavya Sri",
  lastname: "Karpurapu",
};

console.log(sinfo.sdetails.call(student, 20, "b.tech"));
