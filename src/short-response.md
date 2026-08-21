# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Using the code block below, explain what it means for a function call to be an "expression that resolves/evaluates to a value."

```js
const double = (num) => {
  return num * 2;
}

const result = double(5);
```

In your response, make sure to cover the following details:
1. Explain what an "expression" is.
2. Explain how it is determined what value a function call will resolve/evaluate to.
3. Explain why function calls sometimes resolve/evaluate to `undefined`.

### Response 1

An **expression** is any piece of code that produces a value when it runs, as opposed to a statement which just performs an action without necessarily giving something back. A function call is an expression because calling it, like `double(5)`, evaluates to whatever value that function returns, so you can use the call itself in place of a value, like assigning it to `result`. What value a function call resolves to is determined entirely by its `return` statement, whatever comes after `return` is the value the call evaluates to. If a function doesn't have a `return` statement, or the code exits before hitting one, the function call resolves to `undefined` by default, since JavaScript has to give the call some value even if the function never explicitly provided one.

---

## Prompt 2

Analyze the following code. Then, fill in the template below with the callstack and the values of all variables at the moment when the `getFirstLetter()` function has just been called *for the first time* but has NOT yet returned.

```js
const buildProfile = (firstName, lastName, age) => {
  const fullName = createFullName(firstName, lastName);
  const initials = extractInitials(firstName, lastName);
  const bio = `${fullName} (${initials}) - Age: ${age}`;
  return bio;
}

const createFullName = (first, last) => {
  const fullName = first + " " + last;
  return fullName;
}

const extractInitials = (first, last) => {
  const firstInitial = getFirstLetter(first); // <--- we're in this function call
  const lastInitial = getFirstLetter(last);
  return firstInitial + lastInitial;
}

const getFirstLetter = (name) => {
  // ***draw the callstack at this moment before the return***
  return name[0].toUpperCase();
}

const userProfile = buildProfile("reuben", "ogbonna", 24);
console.log(userProfile); // reuben ogbonna (RO) - Age: 24
```

**Your response should include:**

1. A diagram of the callstack showing all functions currently executing (most recent calls at the top)
2. All variables in each scope with their current values
   - Use `function` for variables holding functions
   - Use `waiting` for variables waiting to receive a value from a function call
   - Use `undefined` for variables not yet assigned a value

### Response 2

```
Callstack: (recent calls at the top)
---------------------------
[ getFirstLetter(first) ]
[ extractInitials(...) ]
[ buildProfile(...) ]
[ global ]


Variables by Scope:
---------------------------
Global Scope:
- buildProfile = function
- createFullName = function
- extractInitials = function
- getFirstLetter = function
- userProfile = waiting

buildProfile() scope:
- firstName = "reuben"
- lastName = "ogbonna"
- age = 24
- fullName = "reuben ogbonna"
- initials = waiting
- bio = undefined

createFullName() scope:
- (already returned, no longer on the stack)

extractInitials() scope:
- first = "reuben"
- last = "ogbonna"
- firstInitial = waiting
- lastInitial = undefined

getFirstLetter() scope:
- name = "reuben"
```

---

## Prompt 3

These two code snippets look similar but behave differently. Explain what each one prints and WHY they produce different results. Use the proper scope terminology in your explanation. Feel free to run these code blocks.

Example A:

```js
let count = 0;

const incrementA = () => {
  count = count + 1;
}

incrementA();
console.log(count);
```

Example B

```js
let count = 0;

const incrementB = () => {
  let count = 0;
  count = count + 1;
}

incrementB();
console.log(count);
```

### Response 3

Example A logs `1`, while Example B logs `0`. In Example A, `incrementA` doesn't declare its own `count`, so when it runs `count = count + 1`, it's reaching outside its own scope into the outer scope to find `count` there and reassigning that same variable, which is why the change persists after the function runs. In Example B, `incrementB` declares its own local `count` with `let count = 0`, which shadows the outer `count` entirely, so the increment inside the function only affects that local variable, not the outer one. Once the function finishes, that local `count` disappears, leaving the outer `count` untouched at `0`.

---

## Prompt 4

You need to remove a student's name from an array of enrolled students. Your coworker suggests two approaches:

```js
// Approach A:
const index = students.indexOf(nameToRemove);
students.splice(index, 1);

// Approach B:
const newStudents = [];
for (let i = 0; i < students.length; i++) {
  if (students[i] !== nameToRemove) {
    newStudents.push(students[i]);
  }
}
```

Which approach would you choose and why? In your answer, identify at least one potential bug and explain the tradeoff between these approaches.

### Response 4

I'd choose Approach B. Approach A has a bug where if `nameToRemove` isn't actually in the array, `indexOf` returns `-1`, and `splice(-1, 1)` doesn't fail loudly, it just removes the last element in the array instead, silently corrupting your data in a way that's hard to catch. Approach A also mutates the original array directly, which can cause unexpected side effects elsewhere in the code if something else still holds a reference to it. Approach B avoids both issues since it builds a brand new array by only keeping students that don't match, so a missing name just results in no changes rather than accidentally deleting the wrong student, and the original array stays untouched. The tradeoff is that Approach B is a bit more verbose and creates a new array in memory instead of modifying in place, but the safety is usually worth it.

---

## Prompt 5

Label the basic array methods below with a 1-sentence description of what they do. Indicate with `(mutating)` or `(non-mutating)` whether or not the method directly mutates the array

### Response 5

- `push(value)` - Adds an item to the end of the array `(mutating)`
- `pop()` - Removes and returns the last item in the array `(mutating)`
- `shift()` - Removes and returns the first item in the array `(mutating)`
- `unshift(value)` - Adds an item to the beginning of the array `(mutating)`
- `splice(index, deleteCount)` - Removes (and/or inserts) items at a specific index `(mutating)`
- `slice(start, end)` - Returns a shallow copy of a portion of the array `(non-mutating)`