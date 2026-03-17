const name = "aman"
const repocount = 4

// console.log(name + repocount + " value");

console.log(`hello my name is ${name} and my repocount is ${repocount}`)

const gamename = new String("amanac-com")

console.log(gamename[0]);
console.log(gamename.__proto__);

console.log(gamename.length);
console.log(gamename.toUpperCase());
console.log(gamename.charAt(5));
console.log(gamename.indexOf('n'));

const newString = gamename.substring(0,4)
console.log(newString);

const anotherString = gamename.slice(-5,4)
console.log(anotherString);

const newStringOne = "  aman  "
console.log(newStringOne);
console.log(newStringOne.trim())

const url = "https://aman.com/aman%20chauhan"
console.log(url.replace('%20','-'))

console.log(url.includes('aman'))
console.log(url.includes('anjali'))

console.log(gamename.split('-'))
