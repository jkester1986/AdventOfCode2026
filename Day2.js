fs = require("fs");

if (require.main === module) {
  fs.readFile("Day2.txt", "utf8", function (err, data) {
    if (err) {
      return console.log(err);
    }

    directions = data.split("");

    const waypoints = "roygbv";

    // this is basically the reversed order of waypoints, with the first letter still first;
    // this gives the correct order of characters to find the desired direction characters for P2
    const priorityOrder = "rvbgyo";

    const distanceP1 = getTotalDistance(directions, waypoints);
    console.log({ distanceP1 });

    const rearrangedDirections = getRearrangedDirections(
      directions,
      priorityOrder
    );
    const distanceP2 = getTotalDistance(rearrangedDirections, waypoints);
    console.log({ distanceP2 });
  });
}

function shiftChars(shiftDistance, original) {
  return (
    original.substring(shiftDistance) + original.substring(0, shiftDistance)
  );
}

function getTotalDistance(directions, waypoints) {
  let travelDistance = 0;
  let split2 = waypoints;

  directions.forEach((direction) => {
    let pos = split2.indexOf(direction);

    if (pos === 0) {
      travelDistance++;
      split2 = shiftChars(1, split2);
      pos = split2.indexOf(direction);
    }

    travelDistance += pos;
    split2 = shiftChars(pos, split2);
  });

  return travelDistance;
}

/**
 * Takes the original directions, and rearranges them based on the next char
 * in the waypoint
 **/
function getRearrangedDirections(directions, waypoints) {
  let newDirections = [];
  let editableDirections = directions.join("");

  waypoints.split("").forEach((char) => {
    // split on the char to both get the count and remove the char
    let split = editableDirections.split(char);
    let count = split.length - 1;

    // add the char to the new directions as many times as the count
    newDirections.push(...Array(count).fill(char));

    // rejoin the remaining original directions back together
    editableDirections = split.join("");
  });

  return newDirections;
}
