import type { Course } from "../lib/types";

export const javascript: Course = {
  slug: "javascript",
  title: "JavaScript for Beginners",
  lang: "javascript",
  level: "Beginner",
  summary: "The language of the web. Learn the core of programming with JavaScript, from values and functions to working with real data.",
  outcome: "You will be able to write functions that transform lists and objects, the daily work of a web developer.",
  modules: [
    {
      title: "Core language",
      level: "Beginner",
      lessons: [
        {
          slug: "values",
          title: "Values, const and let",
          minutes: 8,
          objectives: ["Print with console.log", "Store values with const and let", "Join text with template literals"],
          body: `~console.log()~ shows a value in the console, the place programmers look to see what their code is doing.

~~~javascript
console.log("Hello from Jaffna");
console.log(12 * 4);
~~~

## Names for values

~~~javascript
const city = "Jaffna";
let visitors = 40;
visitors = visitors + 1;
console.log(city, visitors);
~~~

- ~const~ is for a name that never points to anything else. Use it by default.
- ~let~ is for a name whose value will change.

You will see ~var~ in old code. New code does not need it.

## Template literals

Use backticks and ~\${ }~ to put values into text.

~~~javascript
const item = "string hoppers";
const count = 12;
console.log(\`\${count} \${item} cost Rs. \${count * 15}\`);
~~~

JavaScript names usually look like ~busFare~: each new word starts with a capital. This is called camelCase.`,
          quiz: {
            q: "What happens when you run const x = 1; x = 2;",
            options: ["x becomes 2", "An error, because const cannot be reassigned", "x stays 1 with no message"],
            answer: 1,
            why: "JavaScript throws a TypeError: Assignment to constant variable. Use let when the value has to change.",
          },
          exercise: {
            lang: "javascript",
            prompt: "Create const price = 850 and let quantity = 2. Add 1 to quantity, then log exactly: 3 items cost Rs. 2550. Build the line with a template literal.",
            starter: "const price = 850;\n",
            solution: "const price = 850;\nlet quantity = 2;\nquantity = quantity + 1;\nconsole.log(`${quantity} items cost Rs. ${price * quantity}`);",
            hint: "The backtick key is usually at the top left, under Esc. On a phone, hold the apostrophe key.",
            checks: [
              { t: "expr", expr: "quantity", equals: 3, label: "quantity ends at 3", fail: "Start with let quantity = 2; and then add 1 to it." },
              { t: "src", re: "`[^`]*\\$\\{", label: "Uses a template literal", fail: "Use backticks and ${ } to insert the values." },
              { t: "out", equals: "3 items cost Rs. 2550", label: "Logs the sentence", fail: "Compare the two lines below, character by character." },
            ],
          },
        },
        {
          slug: "conditions",
          title: "Decide with if and else",
          minutes: 9,
          objectives: ["Compare with === and !==", "Combine conditions", "Use a short conditional"],
          body: `~~~javascript
const hour = 14;
if (hour < 12) {
  console.log("Good morning");
} else if (hour < 17) {
  console.log("Good afternoon");
} else {
  console.log("Good evening");
}
~~~

The condition goes in round brackets and the code to run in curly braces.

## Three equals signs

Use ~===~ to compare. The older ~==~ changes types behind your back.

~~~javascript
console.log("5" == 5);
console.log("5" === 5);
~~~

The first is true and causes bugs. The second is false, because text is not a number.

## And, or, not

- ~&&~ both must be true
- ~||~ at least one must be true
- ~!~ flips true and false

## The short form

For a simple choice between two values:

~~~javascript
const age = 16;
const ticket = age < 18 ? "student" : "adult";
console.log(ticket);
~~~

Read it as: is this true? then the first, otherwise the second.`,
          quiz: {
            q: "age is 20 and hasTicket is false. What is age >= 18 && hasTicket?",
            options: ["true", "false", "20"],
            answer: 1,
            why: "&& needs both sides to be true. The second is false, so the whole thing is false.",
          },
          exercise: {
            lang: "javascript",
            prompt: "Set a variable called status from temperature: \"hot\" when it is 32 or more, \"warm\" from 24 up to 31, and \"cool\" below 24. Log status.",
            starter: "const temperature = 24;\nlet status;\n\n",
            solution: 'const temperature = 24;\nlet status;\n\nif (temperature >= 32) {\n  status = "hot";\n} else if (temperature >= 24) {\n  status = "warm";\n} else {\n  status = "cool";\n}\nconsole.log(status);',
            hint: "Check the hottest case first. Then you do not need to test for 31 in the second one.",
            checks: [
              { t: "expr", expr: "status", equals: "warm", label: "24 degrees is warm", fail: "24 belongs to warm, so the comparison must include it: >= 24." },
              { t: "src", re: "else", label: "Covers every case", fail: "Use else if and else, so that status always gets a value." },
              { t: "out", equals: "warm", label: "Logs status", fail: "Log status once, after the decision." },
            ],
          },
        },
        {
          slug: "functions",
          title: "Write your own functions",
          minutes: 10,
          objectives: ["Declare a function", "Return a value", "Read and write arrow functions"],
          body: `~~~javascript
function toCelsius(f) {
  return (f - 32) * 5 / 9;
}
console.log(toCelsius(212));
console.log(toCelsius(95));
~~~

~f~ is a parameter. ~return~ hands the answer back and ends the function at once.

## Arrow functions

A shorter way to write the same thing:

~~~javascript
const double = (n) => n * 2;
const greet = (name) => {
  const text = \`Hi \${name}\`;
  return text;
};
console.log(double(21), greet("Isuru"));
~~~

With no braces, the value is returned for you. **With braces you must write ~return~.** Forgetting it gives ~undefined~, and it is one of the most common JavaScript mistakes.

## Return early

~~~javascript
function divide(a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
}
console.log(divide(10, 4));
console.log(divide(1, 0));
~~~

Dealing with the odd case first keeps the main path simple.`,
          quiz: {
            q: "What does const f = (x) => { x + 1 }; f(1) give?",
            options: ["2", "undefined", "An error"],
            answer: 1,
            why: "There are braces but no return, so nothing is handed back. Write (x) => x + 1 or add return.",
          },
          exercise: {
            lang: "javascript",
            prompt: "Write discount(total). Orders of 5000 or more get 10% off, and smaller orders pay the full amount. Return what the customer pays. If total is negative, return 0.",
            starter: "function discount(total) {\n\n}\n\nconsole.log(discount(6000));\n",
            solution: "function discount(total) {\n  if (total < 0) return 0;\n  if (total >= 5000) return total * 0.9;\n  return total;\n}\n\nconsole.log(discount(6000));",
            hint: "10% off means paying 90%: total * 0.9",
            checks: [
              { t: "expr", expr: "discount(6000)", equals: 5400, label: "6000 becomes 5400", fail: "Return the amount to pay, not the size of the discount." },
              { t: "expr", expr: "discount(5000)", equals: 4500, label: "5000 exactly gets the discount", fail: "5000 is included, so use >=." },
              { t: "expr", expr: "discount(1200)", equals: 1200, label: "1200 stays the same", fail: "Small orders should come back unchanged. Check that every path returns something." },
              { t: "expr", expr: "discount(-10)", equals: 0, label: "Negative totals give 0", fail: "Handle a negative total first and return 0." },
            ],
          },
        },
        {
          slug: "loops",
          title: "Loops",
          minutes: 9,
          objectives: ["Count with a for loop", "Visit items with for…of", "Skip or stop a loop"],
          body: `A ~for~ loop has three parts: where to start, when to continue, and what to do after each turn.

~~~javascript
for (let i = 1; i <= 3; i++) {
  console.log("Lap", i);
}
~~~

~i++~ adds 1 to ~i~.

## Going through a list

When you have a list, ~for…of~ is simpler. No counting needed.

~~~javascript
const stops = ["Fort", "Maradana", "Dematagoda"];
for (const stop of stops) {
  console.log("Next:", stop);
}
~~~

## Skip and stop

- ~continue~ jumps to the next turn
- ~break~ leaves the loop

~~~javascript
for (const n of [4, -1, 9, 0, 7]) {
  if (n < 0) continue;
  if (n === 0) break;
  console.log(n);
}
~~~

This logs 4 and 9. The -1 is skipped, and 0 ends the loop before 7.`,
          quiz: {
            q: "How many times does for (let i = 0; i < 5; i++) run?",
            options: ["4", "5", "6"],
            answer: 1,
            why: "i takes the values 0, 1, 2, 3 and 4. That is five turns.",
          },
          exercise: {
            lang: "javascript",
            prompt: "Write countVowels(word) that returns how many of a, e, i, o, u are in the word. Capital letters count too.",
            starter: "function countVowels(word) {\n  let count = 0;\n\n  return count;\n}\n\nconsole.log(countVowels(\"Trincomalee\"));\n",
            solution: 'function countVowels(word) {\n  let count = 0;\n  for (const letter of word.toLowerCase()) {\n    if ("aeiou".includes(letter)) count++;\n  }\n  return count;\n}\n\nconsole.log(countVowels("Trincomalee"));',
            hint: "\"aeiou\".includes(letter) is true for a vowel. Turn the word into lowercase first.",
            checks: [
              { t: "expr", expr: "countVowels('Trincomalee')", equals: 5, label: "Trincomalee has 5", fail: "i, o, a, e and e." },
              { t: "expr", expr: "countVowels('ELLA')", equals: 2, label: "Capitals count", fail: "Use word.toLowerCase() before you compare." },
              { t: "expr", expr: "countVowels('rhythm')", equals: 0, label: "No vowels gives 0", fail: "Start count at 0 and return it after the loop, not inside it." },
            ],
          },
        },
      ],
    },
    {
      title: "Working with data",
      level: "Intermediate",
      lessons: [
        {
          slug: "arrays",
          title: "Arrays: map, filter and reduce",
          minutes: 12,
          objectives: ["Create and extend an array", "Transform every item with map", "Keep some with filter and total with reduce"],
          body: `~~~javascript
const marks = [62, 81, 47];
marks.push(90);
console.log(marks[0], marks.length, marks);
~~~

## Three methods that replace most loops

You give each one a small function, and it runs that function on every item.

~~~javascript
const marks = [62, 81, 47, 90];

const raised = marks.map((m) => m + 5);
const passed = marks.filter((m) => m >= 50);
const total = marks.reduce((sum, m) => sum + m, 0);

console.log(raised);
console.log(passed);
console.log(total / marks.length);
~~~

- ~map~ gives a new array of the **same length**, with each item changed
- ~filter~ gives a new array with only the items that pass
- ~reduce~ boils the array down to one value. The ~0~ is where the sum begins.

None of them changes the original array.

## Chaining

~~~javascript
const prices = [120, 950, 400, 2300];
const total = prices.filter((p) => p < 1000).map((p) => p * 2);
console.log(total);
~~~

Read a chain from left to right, one step at a time.`,
          quiz: {
            q: "You have 10 products and want an array of their 10 names. Which method?",
            options: ["filter", "map", "reduce"],
            answer: 1,
            why: "One output for every input is the sign of map.",
          },
          exercise: {
            lang: "javascript",
            prompt: "From distances (in km), make long with only the trips over 100 km, and miles with every distance multiplied by 0.62. Then put the sum of distances in total.",
            starter: "const distances = [115, 40, 250, 100];\n\n",
            solution: "const distances = [115, 40, 250, 100];\n\nconst long = distances.filter((d) => d > 100);\nconst miles = distances.map((d) => d * 0.62);\nconst total = distances.reduce((sum, d) => sum + d, 0);\nconsole.log(long, miles, total);",
            hint: "One line each: filter for long, map for miles, reduce for total.",
            checks: [
              { t: "expr", expr: "long", equals: [115, 250], label: "long holds 115 and 250", fail: "Over 100 does not include 100 itself. Use >." },
              { t: "expr", expr: "miles", equals: [71.3, 24.8, 155, 62], label: "miles has all four, converted", fail: "Use map on distances, not on long." },
              { t: "expr", expr: "total", equals: 505, label: "total is 505", fail: "Use reduce with a starting value of 0." },
            ],
          },
        },
        {
          slug: "objects",
          title: "Objects describe things",
          minutes: 11,
          objectives: ["Create an object and read its properties", "Take properties out with destructuring", "Work with a list of objects"],
          body: `An **object** groups related values under names.

~~~javascript
const book = { title: "Madol Doova", pages: 180, borrowed: false };
console.log(book.title);
book.borrowed = true;
console.log(book);
~~~

## Taking pieces out

~~~javascript
const student = { name: "Ishara", grade: 11, town: "Matara" };
const { name, town } = student;
console.log(\`\${name} from \${town}\`);
~~~

## Copy with a change

~...~ spreads the old properties into a new object. Later ones win.

~~~javascript
const plan = { type: "free", credits: 0 };
const updated = { ...plan, credits: 50 };
console.log(plan, updated);
~~~

## Lists of objects

Data from a server nearly always looks like this.

~~~javascript
const students = [
  { name: "Ishara", marks: 78 },
  { name: "Pavithra", marks: 91 },
];
const best = students.find((s) => s.marks > 80);
console.log(best.name);
console.log(students.map((s) => s.name));
~~~

Reading a property of something that does not exist is an error. ~best?.name~ gives ~undefined~ in that case and keeps going.`,
          quiz: {
            q: "What does { ...a, x: 1 } do when a already has an x?",
            options: ["Keeps a's x", "Uses 1 for x in the new object", "Changes a"],
            answer: 1,
            why: "Later properties win, and the original object is left alone.",
          },
          exercise: {
            lang: "javascript",
            prompt: "Write inStock(products) that returns the names of the products whose stock is above 0, in the same order.",
            starter: 'const products = [\n  { name: "Rice", stock: 12 },\n  { name: "Dhal", stock: 0 },\n  { name: "Tea", stock: 5 },\n];\n\nfunction inStock(products) {\n\n}\n\nconsole.log(inStock(products));\n',
            solution: 'const products = [\n  { name: "Rice", stock: 12 },\n  { name: "Dhal", stock: 0 },\n  { name: "Tea", stock: 5 },\n];\n\nfunction inStock(products) {\n  return products.filter((p) => p.stock > 0).map((p) => p.name);\n}\n\nconsole.log(inStock(products));',
            hint: "filter first, then map. Do not forget return.",
            checks: [
              { t: "expr", expr: "inStock(products)", equals: ["Rice", "Tea"], label: "Returns Rice and Tea", fail: "Keep products with stock > 0, then take only the names." },
              { t: "expr", expr: "inStock([{name:'Salt',stock:0}])", equals: [], label: "Nothing in stock gives an empty array", fail: "filter already returns [] when nothing matches." },
              { t: "expr", expr: "inStock([{name:'Oil',stock:1}])", equals: ["Oil"], label: "Works with any list", fail: "Use the products parameter, not values typed in by hand." },
            ],
          },
        },
        {
          slug: "async",
          title: "Wait for things with async",
          minutes: 13,
          objectives: ["Explain what a promise is", "Use async and await", "Handle a failure with try and catch"],
          body: `Some jobs take time: loading data, waiting for a timer. JavaScript does not stop and wait. It carries on and comes back later.

~~~javascript
console.log("Order placed");
setTimeout(() => console.log("Food is ready"), 500);
console.log("Looking for a table");
~~~

Look at the order of the output.

## Promises

A **promise** is an object that stands for a result you do not have yet. ~await~ pauses an ~async~ function until the promise is done.

~~~javascript
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function makeTea() {
  console.log("Boiling…");
  await wait(400);
  console.log("Pouring…");
  return "Tea";
}

makeTea().then((drink) => console.log(drink, "is ready"));
console.log("Meanwhile, get the cups");
~~~

An async function **always** returns a promise, even if you return a plain value.

## When it fails

~~~javascript
async function load(ok) {
  if (!ok) throw new Error("No connection");
  return "data";
}
async function main() {
  try {
    console.log(await load(true));
    console.log(await load(false));
  } catch (error) {
    console.log("Problem:", error.message);
  }
}
main();
~~~

On a real site, ~await fetch(url)~ gets data over the network in this same way.`,
          quiz: {
            q: "What do you get if you forget await before a function that returns a promise?",
            options: ["The value, but slower", "The promise itself, not its value", "An error every time"],
            answer: 1,
            why: "Without await you hold the promise. Logging it often shows [object Promise] or {}.",
          },
          exercise: {
            lang: "javascript",
            prompt: "getMarks(name) is ready for you and fails for unknown names. Write async report(name) that returns \"Ravi: 72\" for Ravi, and \"Ravi: not found\" style text when getMarks fails.",
            starter: 'const wait = (ms) => new Promise((done) => setTimeout(done, ms));\n\nasync function getMarks(name) {\n  await wait(50);\n  if (name !== "Ravi") throw new Error("Unknown student");\n  return 72;\n}\n\nasync function report(name) {\n\n}\n\nreport("Ravi").then((text) => console.log(text));\nreport("Zara").then((text) => console.log(text));\n',
            solution: 'const wait = (ms) => new Promise((done) => setTimeout(done, ms));\n\nasync function getMarks(name) {\n  await wait(50);\n  if (name !== "Ravi") throw new Error("Unknown student");\n  return 72;\n}\n\nasync function report(name) {\n  try {\n    const marks = await getMarks(name);\n    return `${name}: ${marks}`;\n  } catch (error) {\n    return `${name}: not found`;\n  }\n}\n\nreport("Ravi").then((text) => console.log(text));\nreport("Zara").then((text) => console.log(text));',
            hint: "Put const marks = await getMarks(name) inside try, and return the other sentence from catch.",
            checks: [
              { t: "out", equals: "Ravi: 72\nZara: not found", label: "Logs both reports", fail: "If you see [object Promise], you left out await. If you see undefined, you left out return." },
              { t: "src", re: "await\\s+getMarks", label: "Waits for getMarks", fail: "Use await getMarks(name)." },
              { t: "src", re: "catch", label: "Handles the failure", fail: "Wrap the call in try { … } catch (error) { … }." },
            ],
          },
        },
      ],
    },
  ],
};
