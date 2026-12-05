fs = require("fs");

const numbersReached = new Set();

fs.readFile("Day5.txt", "utf8", function (err, data) {
  if (err) {
    return console.log(err);
  }
  let buttons = data.split(" ");

  buttonPermutate(buttons, 0, 1);

  console.log([...numbersReached].reduce((total, num) => total + num, 0));
});

function buttonPermutate(buttons, microwaveVal, nextNumPressed) {
  if (microwaveVal === null) return;

  for (let i = 0; i < buttons.length; i++) {
    buttonPermutate(
      buttons,
      pressButton(buttons[i], microwaveVal),
      nextNumPressed + 1
    );
  }
}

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
    newVal = Number(arrayOfCurr.join(""));
  } else {
    console.log("uh oh, no match found!");
    process.exit();
  }
  if (newVal.toString().length <= 4) {
    if (numbersReached.has(newVal)) return null;

    numbersReached.add(newVal);
    return newVal;
  } else return null;
}
