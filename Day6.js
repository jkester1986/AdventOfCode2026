fs = require("fs");
fs.readFile("Day6.txt", "utf8", function (err, data) {
  if (err) {
    return console.log(err);
  }

  let lights = new Map();

  let lines = data.split("\n");
  lines.forEach((line) => {
    let [light, connections] = line.split("-");
    let touching = connections.split(",");

    touching.forEach((touchingLight) => {
      // add the connected lights to the set of the original light
      lights.has(light)
        ? lights.get(light).add(touchingLight)
        : lights.set(light, new Set([touchingLight]));

      // add the original light to the set of connected lights
      lights.has(touchingLight)
        ? lights.get(touchingLight).add(light)
        : lights.set(touchingLight, new Set([light]));
    });
  });

  const sorted = new Map(
    [...lights.entries()].sort(([, a], [, b]) => b.size - a.size)
  );
  const iterator = sorted[Symbol.iterator]();

  const count = iterator.next().value[1].size;
  console.log({ count, sorted });

  let nodeLengths = new Map();
  for (const [key, value] of sorted) {
    while (value.size === 4) {
      const alreadyVisited = new Set();
      // check all the light connections that start at lightnodes with 4 connections
      nodeLengths.set(
        key,
        findSameLengthArms({ lights, light: key, alreadyVisited })
      );
    }
  }

  console.log({ nodeLengths });
});

function findSameLengthArms({ lights, light, alreadyVisited }) {
  console.log({ lights, lightNode: light });
  alreadyVisited.add(light);
  if (light.size !== 4) {
    console.log("less than four connections");
    return 1;
  }

  // remove the connection to the previous light so we don't count paths we already went down

  let lengths = new Array();
  for (const connection of light) {
    let nextLight = lights.get(connection);
    if (!alreadyVisited.has(light)) {
      lengths.push(
        findSameLengthArms({
          lights,
          light: nextLight,
          alreadyVisited,
        })
      );
    }
  }

  let unique = new Set(lengths);
  console.log("unique size:", unique.size);
  if (!unique.size === 1) return 1;

  return 1 + lengths[0];
}
