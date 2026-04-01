const greet = require('./script');

if (greet() === "Hello User") {
    console.log("Test Passed");
} else {
    console.log("Test Failed");
    process.exit(1);
}