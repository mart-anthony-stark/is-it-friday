const { isIt, isItFriday } = require('./index')

console.log(isIt('Sunday'));               // true or false
console.log(isItFriday());                 // true or false (uses current date)
console.log(isItFriday(new Date()));       // true or false (also current date)
console.log(isIt('Friday', new Date()));   // true or false