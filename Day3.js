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
        // well, this certainly doesn't seem efficient for rotating, it takes 20s to run, but it works
        for (rotation = 0; rotation <= size; rotation++) {
          const topLeft = rows[row][col];
          const topRight = rows[row + rotation]?.[col + distance];
          const bottomRight =
            rows[row + rotation + distance]?.[col - rotation + distance];
          const bottomLeft = rows[row + distance]?.[col - rotation];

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
  }

  console.log("P2:", squareCount);
});
