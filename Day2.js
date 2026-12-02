fs = require("fs");

if (require.main === module) {
  fs.readFile("Day2.txt", "utf8", function (err, data) {
    if (err) {
      return console.log(err);
    }

    directions = data.split("");

    const distanceP1 = getTotalDistance(directions);
    console.log({ distanceP1 });
  });
}

function getTotalDistance(directions) {
  const waypoints = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv";
  const wpLength = waypoints.length;
  let travelDistance = 0;
  let split1 = "";
  let split2 = waypoints;

  directions.forEach((direction) => {
    if (split2.length < wpLength / 2) split2 += waypoints;

    let pos = split2.indexOf(direction);
    let total = 0;
    if (pos === 0) {
      travelDistance++;
      split2 = split2.substring(1);
      pos = split2.indexOf(direction);
      total = pos + 1;
    }
    // console.log({ split2 }, "traveled", total || pos, "to", direction);
    travelDistance += pos;
    split1 = split2.substring(0, pos);
    split2 = split2.substring(pos);
  });

  return travelDistance;
}
