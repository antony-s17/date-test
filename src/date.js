const dateFormatter = require('date-test');

console.log("Timestamp:", dateFormatter.getTimestamp);
console.log("Fecha en español:", dateFormatter.getLongTime());
console.log("Fecha en ingles:", dateFormatter.getLongTime('en-US'));