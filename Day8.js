fs = require("fs");
fs.readFile("Day8.txt", "utf8", function (err, data) {
  if (err) {
    return console.log(err);
  }
  let [seed, pwStart, pwordLength] = data.split("\n").map((line, i) => {
    let split = line.split(" ");
    return i > 0 ? Number(split[split.length - 1]) : split[split.length - 1];
  });
  let seededPw = seed;

  let step = 1;
  while (seededPw.length < pwStart + pwordLength) {
    seededPw += seededPw
      .substring(step - 1, step - 1 + step)
      .split("")
      .reverse()
      .join("");

    step++;
  }

  console.log(
    "P1:",
    seededPw.substring(pwStart - 1, pwStart - 1 + pwordLength)
  );
});
