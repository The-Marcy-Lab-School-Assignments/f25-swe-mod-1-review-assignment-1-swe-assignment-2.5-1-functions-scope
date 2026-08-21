const uniqueNames = (names) => {
  const seen = [];
  const result = [];

  for (const name of names) {
    const lowerName = name.toLowerCase();
    if (!seen.includes(lowerName)) {
      seen.push(lowerName);
      result.push(name);
    }
  }

  return result;
}

console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));
// ["Maya", "Carlos", "sarah"]

console.log(uniqueNames(["ALEX", "Alex", "alex", "AlEx"]));
// ["ALEX"]
