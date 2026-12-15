// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

// turn the text from the "form" into a number
const bill = Number(billText);

// % gives the remainder: what is left after splitting evenly
const leftover = bill % friends;

// (bill - leftover) is always divisible by friends, so this is a whole number
const share = (bill - leftover) / friends;

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);

// even or odd number of friends, using % and ===
const isEven = friends % 2 === 0;
console.log("Even number of friends?", isEven);

// is the split exact (no leftover)?
console.log("Split is exact?", leftover === 0);

// two conditions joined with &&: wallet covers the share AND the bill is above 0
const canPay = wallet >= share && bill > 0;
console.log("Wallet has enough and bill > 0?", canPay);

// Number("ten") prints NaN ("Not a Number"):
// Number() only understands digits like "10", not words, so it cannot convert "ten"
console.log('Number("ten"):', Number("ten"));
