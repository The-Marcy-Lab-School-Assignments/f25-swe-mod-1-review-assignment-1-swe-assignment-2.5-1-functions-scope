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


An expression is a piece of code that evaluates to a value. When double(5) is called, the function receives 5, multiplies it by 2, and returns 10, so the function call evaluates to 10. The value is determined by whatever the function returns when it finishes executing. If a function does not have a return statement, or reaches the end without returning a value, the function call evaluates to undefined.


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


Callstack: (recent calls at the top)
---------------------------
[getFirstLetter()]
[extractInitials()]
[buildProfile()]
[Global]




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
- first = "reuben"
- last = "ogbonna"
- fullName = "reuben ogbonna"


extractInitials() scope:
- first = "reuben"
- last = "ogbonna"
- firstInitial = waiting
- lastInitial = undefined


getFirstLetter() scope:
- name = "reuben"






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




Example A prints 1 because incrementA() updates the count variable from the global scope. Since there is no local count inside the function, JavaScript uses the variable from the outer scope. Example B prints 0 because incrementB() creates a new local count variable that shadows the global count. The local variable is changed to 1, but it disappears when the function finishes, leaving the global count unchanged at 0.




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


I would choose Approach B when I want to avoid changing the original array because it creates a new array instead of mutating students. A potential bug with Approach A is that if indexOf() returns -1, splice(-1, 1) will remove the last item in the array instead of doing nothing. Approach A is shorter and directly changes the original array, while Approach B requires more code but is safer when the original data should remain unchanged. The best choice depends on whether the program needs to mutate the existing array or create a separate array.




---


## Prompt 5


Label the basic array methods below with a 1-sentence description of what they do. Indicate with `(mutating)` or `(non-mutating)` whether or not the method directly mutates the array


### Response 5


-push(value) - Adds one or more values to the end of an array and returns the new length. (mutating)
-pop() - Removes the last value from an array and returns the removed value. (mutating)
-shift() - Removes the first value from an array and returns the removed value. (mutating)
-unshift(value) - Adds one or more values to the beginning of an array and returns the new length. (mutating)
-splice(index, deleteCount) - Removes, replaces, or adds elements at a specific position in an array. (mutating)
-slice(start, end) - Returns a shallow copy of part of an array without changing the original array. (non-mutating)



