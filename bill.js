// bill.js - split the bill between friendss
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);

const leftover = bill % friends;

const share = (bill - leftover) / friends;

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);

const isEven = friends % 2 === 0;
console.log("Even number of friends?", isEven);

console.log("Split is exact?", leftover === 0);

const canPay = wallet >= share && bill > 0;
console.log("Wallet has enough and bill > 0?", canPay);

console.log('Number("ten"):', Number("ten"));
