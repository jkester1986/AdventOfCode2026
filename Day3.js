fs = require("fs");

fs.readFile("Day3.txt", "utf8", function (err, data) {
  if (err) {
    return console.log(err);
  }
  let rows = data.split("\n").map((line) => line.split(""));
  let size = rows.length;

  let squareCount = 0;

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      for (distance = 1; distance < size; distance++) {
        const topLeft = rows[row][col];
        const topRight = rows[row][col + distance];
        const bottomLeft = rows[row + distance]?.[col];
        const bottomRight = rows[row + distance]?.[col + distance];

        if (
          topLeft === "#" &&
          topRight === "#" &&
          bottomLeft === "#" &&
          bottomRight === "#"
        ) {
          squareCount++;
        }
      }
    }
  }

  console.log("P1:", squareCount);
});
