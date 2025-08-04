// Import the boxen module
const boxen = require("boxen");


const message = "I am using my first external module!";
const title = "Hurray!!!";

console.log(boxen(`${title}\n${message}`, { padding: 1, margin: 1 }));


console.log(
  boxen(`${title}\n${message}`, {
    padding: 1,
    margin: 1,
    borderStyle: "double",
  })
);

console.log(
  boxen(`${title}\n${message}`, {
    padding: 1,
    margin: 1,
    borderStyle: "round",
  })
);
