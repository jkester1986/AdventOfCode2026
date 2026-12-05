fs = require("fs");

const numbersReached = new Set();

fs.readFile("Day5.txt", "utf8", function (err, data) {
  if (err) {
    return console.log(err);
  }
  let buttons = data.split(" ");

  for (i = 0; i < buttons.length; i++) {
    const firstButtonVal = pressButton(buttons[i]);
    for (j = 0; j < buttons.length; j++) {
      const secondButtonVal = pressButton(buttons[j], firstButtonVal);
      for (k = 0; k < buttons.length; k++) {
        pressButton(buttons[k], secondButtonVal);
      }
    }
  }

  // console.log([...numbersReached].sort((a, b) => a - b).join("\n"));

  console.log(
    "P1:",
    [...numbersReached].reduce((total, num) => total + num, 0)
  );
});

function pressButton(button, currVal = 0) {
  const append = button.match(/^\[(\d)\]$/);
  const multiply = button.match(/^\[\*(\d)\]$/);
  const divide = button.match(/^\[\/(\d)\]$/);
  const replace = button.match(/^\[(\d)->(\d)\]$/);
  const octalReplace = button === "[oct]";
  const removeLast = button === "[bksp]";

  let newVal;
  if (append) {
    newVal = Number(`${currVal}` + append[1]);
  } else if (multiply) {
    newVal = currVal *= Number(multiply[1]);
  } else if (divide) {
    newVal = Math.floor(currVal / Number(divide[1]));
  } else if (replace) {
    newVal = Number(`${currVal}`.replaceAll(replace[1], replace[2]));
  } else if (octalReplace) {
    newVal = Number(currVal.toString(8));
  } else if (removeLast) {
    const arrayOfCurr = currVal.toString().split("");
    arrayOfCurr.pop();
    newVal = Number(arrayOfCurr);
  } else {
    console.log("uh oh, no match found!");
    process.exit();
  }

  numbersReached.add(newVal);
  return newVal;
}
