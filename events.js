//event logic
let btnvalue = document.getElementById("demo");
let h2val = document.getElementById("h2");
let uname = document.getElementById("firstname");
let uvalue = document.getElementById("sample");
function first() {
  alert("hi");
}
function second() {
  alert("hello");
}
const overlogic = () => {
  h2val.style.color = "blue";
};
const outlogic = () => {
  h2val.style.color = "";
};
const unamevalue = () => {
  let name = uname.value;
  uvalue.textContent = name;
};
//btnvalue.onclick = first();
//btnvalue.onclick = second();
//about addeventlistener()
btnvalue.addEventListener("click", first);
btnvalue.addEventListener("click", second);
h2val.addEventListener("mouseover", overlogic);
h2val.addEventListener("mouseout", outlogic);
uname.addEventListener("input", unamevalue);
