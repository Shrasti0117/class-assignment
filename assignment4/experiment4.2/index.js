// Import chalk
const chalk = require("chalk")

// 1. Print messages in different colors
console.log(chalk.blue("Hello, World!"));
console.log(chalk.yellow("Learning Chalk is fun!"));

// 2. Print messages with background colors
console.log(chalk.black.bgYellow("Warning! Proceed with caution."));
console.log(chalk.white.bgRed("Error! Something went wrong."));

// 3. Print messages with multiple colors in the same output
console.log(chalk.green("Success:") + " " + chalk.white("Operation completed!"));
console.log(chalk.cyan("Loading...") + " " + chalk.magenta("Please wait"));

// 4. Define custom themes
const themes = {
  error: chalk.bold.red,
  warning: chalk.bold.hex("#FFA500"), // Orange
  success: chalk.bold.green,
};

// 5. Use the themes
console.log(themes.error("Error: Unable to connect to the server!"));
console.log(themes.warning("Warning: Low disk space!"));
console.log(themes.success("Success: Data saved successfully!"));
