/*
Analyze the following code. Identify the bug and fix it. Then, below, explain what the bug was using scope terminology.

The bug is that `discountRate` was declared with `const` inside the `if` and `else` blocks,
which gives it block scope — it only exists inside the block it was declared in. Once the
if/else statement finishes, `discountRate` is out of scope and is not accessible on the line
`const discount = price * discountRate;`, causing a ReferenceError. The fix is to declare
`discountRate` with `let` in the outer (function) scope before the if/else statement, then
assign to it inside each branch so it's accessible afterward.

*/
const calculateDiscount = (price) => {
  let discountRate;
  if (price > 100) {
    discountRate = 0.1;
  } else {
    discountRate = 0.05;
  }

  const discount = price * discountRate;
  return price - discount;
}

console.log(calculateDiscount(150)); // This should print 135
