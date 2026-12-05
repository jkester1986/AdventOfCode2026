fs = require("fs");

fs.readFile("Day4.txt", "utf8", function (err, data) {
  if (err) {
    return console.log(err);
  }

  let lines = data.split("\n");
  let singleLine = lines.join("");

  let numInstructionsRequired = lines.reduce((acc, line, i) => {
    const shortestLengthInstruction = findShortestRepeatingPattern(line);

    return acc + shortestLengthInstruction;
  }, 0);

  console.log("P1:", numInstructionsRequired);
  console.log("P2:", findShortestRepeatingPattern(singleLine));
});
function findShortestRepeatingPattern(line) {
  let characters = line.split("");
  let unique = new Set(characters);

  if (unique.size === 1 || (unique.size === 2 && unique.has("?"))) return 1;

  let instructionLength = 2;
  let charsEditable = [...characters];
  let found = false;

  while (!found) {
    found = charsEditable.every((character, i) => {
      const indexToCheck = i % instructionLength;
      if (charsEditable[indexToCheck] === "?")
        charsEditable[indexToCheck] = character;

      return [charsEditable[indexToCheck], "?"].indexOf(character) !== -1;
    });

    if (found) return instructionLength;

    charsEditable = [...characters];
    instructionLength++;
  }
}
