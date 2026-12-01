fs = require("fs");
if (require.main === module) {
  fs.readFile("Day1.txt", "utf8", function (err, data) {
    if (err) {
      return console.log(err);
    }
    let numbers = data.split("\n").map(Number);

    const numSet = new Map();

    numbers.forEach((number) => {
      numSet.set(number, numSet.has(number) ? numSet.get(number) + 1 : 1);
    });

    sortedHighLow = new Map([...numSet.entries()].sort((a, b) => b[1] - a[1]));
    sortedLowHigh = new Map([...numSet.entries()].sort((a, b) => a[1] - b[1]));

    const iterator1 = sortedHighLow[Symbol.iterator]();
    const iterator2 = sortedLowHigh[Symbol.iterator]();

    console.log(
      "P1:",
      iterator1.next().value[0] *
        iterator1.next().value[0] *
        iterator1.next().value[0]
    );

    console.log(
      "P2:",
      iterator2.next().value[0] *
        iterator2.next().value[0] *
        iterator2.next().value[0]
    );
  });
}
