// had P1, then refactored to solve P2, but now P1 works for example and has endless loop for input

fs = require("fs");
fs.readFile("Day7.txt", "utf8", function (err, data) {
  if (err) {
    return console.log(err);
  }
  let lines = data.split("\n");
  let knownPoints = {};
  let unknownPoints = [];

  lines.forEach((line) => {
    // known point
    if (line.indexOf("at") !== -1) {
      const pattern = /^(\w+)\sis\sat\s(\d+),(\d+)$/;
      const match = line.match(pattern);
      knownPoints[match[1]] = { x: match[2], y: match[3] };
    }
    // distance from another point
    else if (line.indexOf("from") !== -1) {
      const pattern = /^(\w+)\s.+([+-]\d+),([+-]\d+)\sfrom\s(\w+)$/;
      const match = line.match(pattern);

      const fromPoint = match[4];
      const desiredPoint = match[1];
      if (knownPoints[fromPoint]) {
        knownPoints[desiredPoint] = getPointFrom({
          from: knownPoints[fromPoint],
          x: match[2],
          y: match[3],
        });
      } else {
        unknownPoints.push({
          desiredPoint,
          from: fromPoint,
          x: match[2],
          y: match[3],
        });
      }
    }
    // between two points
    else {
      const pattern = /^(\w+)\sis\sbetween\s(\w+)\sand\s(\w+)$/;
      const match = line.match(pattern);

      const fromPoint1 = match[2];
      const fromPoint2 = match[3];
      const desiredPoint = match[1];
      if (knownPoints[fromPoint1] && knownPoints[fromPoint2]) {
        knownPoints[desiredPoint] = getPointBetween({
          point1: knownPoints[fromPoint1],
          point2: knownPoints[fromPoint2],
        });
      } else {
        unknownPoints.push({ desiredPoint, fromPoint1, fromPoint2 });
      }
    }
  });

  console.log({ unknownPoints });

  while (unknownPoints.length && !knownPoints.SHOVEL) {
    let indicesToRemove = [];
    unknownPoints.forEach(
      ({ desiredPoint, from, x, y, fromPoint1, fromPoint2 }, ind) => {
        if (knownPoints[from]) {
          knownPoints[desiredPoint] = getPointFrom({
            from: knownPoints[from],
            x,
            y,
          });
          indicesToRemove.push(ind);
        } else if (knownPoints[fromPoint1] && knownPoints[fromPoint2]) {
          knownPoints[desiredPoint] = getPointBetween({
            point1: knownPoints[fromPoint1],
            point2: knownPoints[fromPoint2],
          });
          indicesToRemove.push(ind);
        }
        // needed for P2 - handle rows that the first point is known but one of the other points is missing
        // else if (
        //   knownPoints[from] &&
        //   (knownPoints[fromPoint1] || knownPoints[fromPoint2])
        // ) {
        //   if (knownPoints[fromPoint1]) {
        //     knownPoints[fromPoint2] = getMissingPoint({
        //       startingPoint: from,
        //       otherPoint: fromPoint2,
        //     });
        //   } else if (knownPoints[fromPoint2]) {
        //     knownPoints[fromPoint1] = getMissingPoint({
        //       startingPoint: from,
        //       otherPoint: fromPoint1,
        //     });
        //   }
        //   indicesToRemove.push(ind);
        // }
      }
    );
    indicesToRemove.forEach((ind) => {
      unknownPoints.splice(ind, 1);
    });
    console.log({ unknownPoints });
  }

  console.log(`P1: ${knownPoints.SHOVEL.x},${knownPoints.SHOVEL.y}`);
  // console.log(`P2: ${knownPoints.X.x},${knownPoints.X.y}`);
});

function getPointFrom({ from, x, y }) {
  return {
    x: eval(`${from.x}${x}`).toString(),
    y: eval(`${from.y}${y}`).toString(),
  };
}
function getPointBetween({ point1, point2 }) {
  return {
    x: eval(`(${point1.x}+${point2.x})/2`).toString(),
    y: eval(`(${point1.y}+${point2.y})/2`).toString(),
  };
}

function getMissingPoint({ startingPoint, otherPoint }) {
  return {
    x: eval(`${startingPoint.x * 2 - otherPoint.x}`).toString(),
    y: eval(`${startingPoint.y * 2 - otherPoint.y}`).toString(),
  };
}
