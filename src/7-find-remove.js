/*
Analyze the following code. Explain what happens when the function is called. Then, identify the bug and fix it.

When findAndRemove(items, "grape") is called, arr.indexOf("grape") returns -1 because
"grape" is not in the array. The code then calls arr.splice(-1, 1), and splice treats a
negative index as counting from the end of the array, so splice(-1, 1) removes the LAST
element ("orange") even though "grape" was never found. The fix is to only splice when
the target was actually found (index !== -1).

*/
const findAndRemove = (arr, target) => {
  const index = arr.indexOf(target);
  if (index !== -1) {
    arr.splice(index, 1);
  }
  return arr;
}

const items = ["apple", "banana", "orange"];
findAndRemove(items, "grape");
console.log(items); // This should print ["apple", "banana", "orange"]
