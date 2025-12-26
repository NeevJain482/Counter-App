let display = document.getElementById("display");
let number = Number(display.innerText.trim());

function decrease() {
  number -= 1;
  if (number < 0) number = 0;
  display.innerText = number;
}
function reset() {
  number = 0;
  display.innerText = number;
}
function increase() {
  number += 1;
  display.innerText = number;
}
