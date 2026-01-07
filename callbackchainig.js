const pinfo = () => {
  setTimeout(() => {
    console.log("info");
    let pid = [1001, 1002, 1003];
    console.log(pid);
    setTimeout(
      (roll_no) => {
        const data = {
          name: "kavya",
          qualification: "b.tech",
        };
        console.log(
          `studentname ${data.name} qualification ${data.qualification} id is ${roll_no}`
        );
      },
      2000,
      pid[1]
    );
  }, 2000);
};
pinfo();
