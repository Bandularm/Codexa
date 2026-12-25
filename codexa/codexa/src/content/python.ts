import type { Course } from "../lib/types";

export const python: Course = {
  slug: "python",
  title: "Python for Beginners",
  lang: "python",
  level: "Beginner",
  summary: "Start from zero. Print, store, decide, repeat and organise, using the language schools and data teams rely on.",
  outcome: "You will be able to write small programs that take data, make decisions about it and return a result.",
  modules: [
    {
      title: "First programs",
      level: "Beginner",
      lessons: [
        {
          slug: "print",
          title: "Say something with print",
          minutes: 6,
          objectives: ["Run a Python program", "Print text and numbers", "Read a simple error message"],
          body: `A program is a list of instructions. Python reads them from top to bottom and does one at a time.

~print()~ is the instruction that shows something on the screen. Text goes inside quotes. Programmers call a piece of text a **string**.

~~~python
print("Ayubowan!")
print("I am learning Python.")
print(2026)
~~~

Press Run. Each ~print~ starts a new line. The number has no quotes because it is a number, not text.

## Printing several things

Put commas between values and Python adds a space for you.

~~~python
print("Colombo to Kandy:", 115, "km")
~~~

## When it goes wrong

Forget a quote and Python stops and says so. That message is help, not a telling-off: it names the line to look at first.`,
          quiz: {
            q: "What does print(\"3 + 4\") show?",
            options: ["7", "3 + 4", "An error"],
            answer: 1,
            why: "The quotes make it text, so Python shows it exactly as written. Without quotes, print(3 + 4) shows 7.",
          },
          exercise: {
            lang: "python",
            prompt: "Print two lines. The first says Hello, CODEXA! and the second says Day 1 (using the text Day and the number 1).",
            starter: "# Write your two print lines below\n",
            solution: 'print("Hello, CODEXA!")\nprint("Day", 1)',
            hint: "You need print() twice. Capital letters and the exclamation mark matter.",
            checks: [{ t: "out", equals: "Hello, CODEXA!\nDay 1", label: "Prints both lines exactly", fail: "The output has to match letter for letter, including capitals and punctuation." }],
          },
        },
        {
          slug: "variables",
          title: "Remember things with variables",
          minutes: 8,
          objectives: ["Store a value under a name", "Change a stored value", "Tell strings, integers and floats apart"],
          body: `A **variable** is a name for a value. You create one with ~=~.

~~~python
city = "Galle"
temperature = 31
price = 149.50
print(city, temperature, price)
~~~

Read ~=~ as "now refers to". The name goes on the left and the value on the right.

## Three types you will use daily

- ~str~ is text: ~"Galle"~
- ~int~ is a whole number: ~31~
- ~float~ is a number with a decimal point: ~149.50~

## Values can change

~~~python
score = 10
score = score + 5
print(score)
~~~

Python works out the right side first, 10 + 5, then stores 15 under the same name.

## Good names

Use lowercase words joined by underscores, such as ~bus_fare~. A name cannot start with a digit or contain spaces.`,
          quiz: {
            q: "After x = 4 and then x = x + 1, what is x?",
            options: ["4", "5", "x + 1"],
            answer: 1,
            why: "The right side is worked out first using the old value, 4 + 1, and the result 5 replaces it.",
          },
          exercise: {
            lang: "python",
            prompt: "A bus ticket costs 120 rupees and you need 3. Store them as ticket_price and tickets, then store the multiplied result as total and print total.",
            starter: "ticket_price = 120\n# add tickets and total here\n",
            solution: "ticket_price = 120\ntickets = 3\ntotal = ticket_price * tickets\nprint(total)",
            hint: "Multiplication is written with *. Use the variable names, not the numbers, when you calculate total.",
            checks: [
              { t: "expr", expr: "tickets", equals: 3, label: "tickets is 3", fail: "Create a variable named tickets with the value 3." },
              { t: "expr", expr: "total", equals: 360, label: "total is 360", fail: "total should be the price multiplied by the number of tickets." },
              { t: "src", re: "total\\s*=\\s*(ticket_price\\s*\\*\\s*tickets|tickets\\s*\\*\\s*ticket_price)", label: "total uses both variables", fail: "Calculate total from ticket_price and tickets, so it stays right if the price changes." },
              { t: "out", equals: "360", label: "Prints the total", fail: "Print total, and nothing else." },
            ],
          },
        },
        {
          slug: "strings",
          title: "Build sentences with f-strings",
          minutes: 8,
          objectives: ["Insert values into text", "Change text with string methods", "Measure text with len"],
          body: `An **f-string** is text with gaps that Python fills in. Put ~f~ before the opening quote and names inside curly braces.

~~~python
name = "Nimali"
marks = 87
print(f"{name} scored {marks} out of 100.")
print(f"That is {100 - marks} below full marks.")
~~~

Anything inside the braces is worked out first, so you can calculate there too.

## Text can do things

Strings come with built-in actions called **methods**. You write them after a dot.

~~~python
town = "  nuwara eliya "
clean = town.strip()
print(clean.upper())
print(clean.replace("nuwara", "Nuwara"))
print(len(clean))
~~~

~strip()~ removes spaces at the ends, ~upper()~ makes capitals and ~len()~ counts characters. The original string never changes. You get a new one back.`,
          quiz: {
            q: "Which line prints Hello Ruwan when name = \"Ruwan\"?",
            options: ["print(\"Hello {name}\")", "print(f\"Hello {name}\")", "print(f\"Hello name\")"],
            answer: 1,
            why: "Both parts are needed: the f before the quote and the braces around the name.",
          },
          exercise: {
            lang: "python",
            prompt: "Using name and age, make a variable called message that reads: SANJAYA is 17 years old. Build it with an f-string and the upper() method, then print it.",
            starter: 'name = "Sanjaya"\nage = 17\n\n',
            solution: 'name = "Sanjaya"\nage = 17\n\nmessage = f"{name.upper()} is {age} years old."\nprint(message)',
            hint: "You can call a method inside the braces: {name.upper()}",
            checks: [
              { t: "expr", expr: "message", equals: "SANJAYA is 17 years old.", label: "message reads correctly", fail: "Check the capitals, the spaces and the full stop." },
              { t: "src", re: "f[\"']", label: "Uses an f-string", fail: "Put an f before the opening quote and use {name} and {age}." },
              { t: "out", equals: "SANJAYA is 17 years old.", label: "Prints message", fail: "Print message on one line." },
            ],
          },
        },
      ],
    },
    {
      title: "Decisions and repetition",
      level: "Beginner",
      lessons: [
        {
          slug: "if-else",
          title: "Choose a path with if",
          minutes: 10,
          objectives: ["Compare values", "Run code only when a condition is true", "Handle several cases with elif"],
          body: `Programs become useful when they can decide. An ~if~ statement runs its indented block only when the condition is true.

~~~python
rain = True
if rain:
    print("Take an umbrella.")
else:
    print("Enjoy the sun.")
~~~

The four spaces matter. They tell Python which lines belong to the ~if~.

## Comparing

- ~==~ equal to, and ~!=~ not equal to
- ~<~ and ~>~ less than, greater than
- ~<=~ and ~>=~ include the number itself

One ~=~ stores a value. Two ~==~ ask a question.

## More than two cases

~~~python
marks = 68
if marks >= 75:
    print("A")
elif marks >= 65:
    print("B")
else:
    print("Keep practising")
~~~

Python checks from the top and stops at the first match, so order matters.`,
          quiz: {
            q: "marks is 80. Which branch runs in: if marks >= 50 … elif marks >= 75 … else?",
            options: ["The first, marks >= 50", "The second, marks >= 75", "Both of them"],
            answer: 0,
            why: "80 passes the first test, so Python stops there and never reaches the elif. Put the strictest condition first.",
          },
          exercise: {
            lang: "python",
            prompt: "Set grade from marks: 75 or more is \"A\", 65 or more is \"B\", 50 or more is \"C\", and anything lower is \"S\". Then print grade.",
            starter: "marks = 65\n\n",
            solution: 'marks = 65\n\nif marks >= 75:\n    grade = "A"\nelif marks >= 65:\n    grade = "B"\nelif marks >= 50:\n    grade = "C"\nelse:\n    grade = "S"\nprint(grade)',
            hint: "Start with the highest mark and work down. 65 exactly should give B, so you need >= and not >.",
            checks: [
              { t: "expr", expr: "grade", equals: "B", label: "65 marks gives B", fail: "65 is included in B. Check whether you used > where you need >=." },
              { t: "src", re: "elif", label: "Uses elif for the middle cases", fail: "Use elif so that only one grade is chosen." },
              { t: "src", re: "else\\s*:", label: "Handles low marks with else", fail: "Add an else for marks under 50." },
              { t: "out", equals: "B", label: "Prints the grade", fail: "Print grade once, after the decision." },
            ],
          },
        },
        {
          slug: "loops",
          title: "Repeat work with loops",
          minutes: 10,
          objectives: ["Repeat with for and range", "Build up a total", "Stop a while loop safely"],
          body: `A ~for~ loop repeats its block once for each item. ~range(5)~ gives 0, 1, 2, 3, 4.

~~~python
for n in range(1, 6):
    print(n, "x 7 =", n * 7)
~~~

~range(1, 6)~ starts at 1 and stops **before** 6. That catches everyone at first.

## Adding up

Start a total at zero and add to it on every turn.

~~~python
total = 0
for n in range(1, 5):
    total = total + n
    print("added", n, "total is", total)
~~~

## While

A ~while~ loop keeps going as long as its condition is true.

~~~python
battery = 100
while battery > 40:
    battery = battery - 25
    print(battery)
~~~

Something inside the loop must change the condition. If nothing does, the loop never ends. CODEXA stops it for you after a few seconds.`,
          quiz: {
            q: "How many times does for i in range(2, 6) repeat?",
            options: ["4", "5", "6"],
            answer: 0,
            why: "It gives 2, 3, 4 and 5. The end number is left out, so the count is 6 - 2 = 4.",
          },
          exercise: {
            lang: "python",
            prompt: "Use a loop to add every even number from 2 to 20, including 20. Store the answer in total and print it.",
            starter: "total = 0\n\n",
            solution: "total = 0\n\nfor n in range(2, 21, 2):\n    total = total + n\nprint(total)",
            hint: "range can take a third number, the step: range(2, 21, 2) counts in twos.",
            checks: [
              { t: "expr", expr: "total", equals: 110, label: "total is 110", fail: "If you got 90, your range stopped before 20. If you got 210, you added the odd numbers too." },
              { t: "src", re: "\\b(for|while)\\b", label: "Uses a loop", fail: "Let a loop do the adding." },
              { t: "out", equals: "110", label: "Prints the total once", fail: "Print after the loop. Take the print line out of the indented block." },
            ],
          },
        },
      ],
    },
    {
      title: "Organising data and code",
      level: "Intermediate",
      lessons: [
        {
          slug: "lists",
          title: "Keep many values in a list",
          minutes: 10,
          objectives: ["Create and change a list", "Get items by position", "Loop over a list"],
          body: `A **list** holds many values in order, inside square brackets.

~~~python
fruit = ["mango", "papaya", "rambutan"]
print(fruit[0])
print(fruit[-1])
print(len(fruit))
~~~

Positions start at 0. ~-1~ means the last item.

## Changing a list

~~~python
queue = ["Amara", "Dinesh"]
queue.append("Fathima")
queue[0] = "Kavindu"
print(queue)
~~~

## Looping over one

You rarely need positions. Ask for the items directly.

~~~python
prices = [250, 90, 410]
for price in prices:
    if price > 100:
        print(price, "is over 100")
~~~

~sum(prices)~, ~max(prices)~ and ~min(prices)~ do common jobs in one step.`,
          quiz: {
            q: "What is the position of \"b\" in [\"a\", \"b\", \"c\"]?",
            options: ["0", "1", "2"],
            answer: 1,
            why: "Counting starts at 0, so \"a\" is at 0 and \"b\" is at 1.",
          },
          exercise: {
            lang: "python",
            prompt: "From rainfall, build a new list called wet_days holding only the values above 10. Then store the average of wet_days in average.",
            starter: "rainfall = [4, 22, 0, 13, 9, 25]\nwet_days = []\n\n",
            solution: "rainfall = [4, 22, 0, 13, 9, 25]\nwet_days = []\n\nfor mm in rainfall:\n    if mm > 10:\n        wet_days.append(mm)\naverage = sum(wet_days) / len(wet_days)\nprint(wet_days, average)",
            hint: "Loop over rainfall, test each value, and append the ones that pass. The average is sum divided by len.",
            checks: [
              { t: "expr", expr: "wet_days", equals: [22, 13, 25], label: "wet_days holds 22, 13 and 25", fail: "Append only the values greater than 10, in their original order." },
              { t: "expr", expr: "average", equals: 20, label: "average is 20", fail: "Divide sum(wet_days) by len(wet_days), after the loop has finished." },
            ],
          },
        },
        {
          slug: "functions",
          title: "Package steps in a function",
          minutes: 12,
          objectives: ["Define a function with parameters", "Return a result", "Tell return apart from print"],
          body: `A **function** gives a name to a few steps so you can reuse them.

~~~python
def area(width, height):
    return width * height

print(area(4, 5))
print(area(10, 2))
~~~

~width~ and ~height~ are **parameters**. They take whatever values you pass in.

## Return is not print

~print~ shows a value to a person. ~return~ hands a value back to the program so it can be used again.

~~~python
def with_service(bill):
    return bill * 1.10

dinner = with_service(2000)
print(f"Pay {dinner:.2f}")
~~~

~:.2f~ inside an f-string shows two decimal places.

## Default values

~~~python
def greet(name, word="Hello"):
    return f"{word}, {name}!"

print(greet("Tharushi"))
print(greet("Tharushi", "Vanakkam"))
~~~`,
          quiz: {
            q: "A function calculates a value but has no return. What do you get back?",
            options: ["The last value it calculated", "None", "An error"],
            answer: 1,
            why: "Without return, Python hands back None, its way of saying no value.",
          },
          exercise: {
            lang: "python",
            prompt: "Write a function named delivery_fee(distance). Up to and including 5 km costs 200. Every km beyond 5 adds 40. Return the fee.",
            starter: "def delivery_fee(distance):\n    # return the fee\n    pass\n\nprint(delivery_fee(8))\n",
            solution: "def delivery_fee(distance):\n    if distance <= 5:\n        return 200\n    return 200 + (distance - 5) * 40\n\nprint(delivery_fee(8))",
            hint: "Only the distance beyond 5 is charged at 40: (distance - 5) * 40",
            checks: [
              { t: "expr", expr: "delivery_fee(3)", equals: 200, label: "3 km costs 200", fail: "Short trips have a flat fee of 200." },
              { t: "expr", expr: "delivery_fee(5)", equals: 200, label: "5 km exactly still costs 200", fail: "5 is included in the flat fee, so use <=." },
              { t: "expr", expr: "delivery_fee(8)", equals: 320, label: "8 km costs 320", fail: "Three extra km at 40 each is 120, on top of 200. Make sure you return the value and do not only print it." },
            ],
          },
        },
        {
          slug: "dictionaries",
          title: "Look things up in a dictionary",
          minutes: 12,
          objectives: ["Store values under keys", "Loop over keys and values", "Count things"],
          body: `A list finds items by position. A **dictionary** finds them by name, called a **key**.

~~~python
phone = {"brand": "Orbit", "storage": 128, "in_stock": True}
print(phone["storage"])
phone["storage"] = 256
phone["colour"] = "black"
print(phone)
~~~

## Missing keys

Asking for a key that is not there stops the program. ~get~ lets you give a fallback.

~~~python
marks = {"maths": 81, "science": 74}
print(marks.get("history", "not taken"))
for subject, mark in marks.items():
    print(subject, mark)
~~~

## Counting

This pattern appears everywhere, from votes to word counts.

~~~python
votes = ["tea", "coffee", "tea"]
count = {}
for v in votes:
    count[v] = count.get(v, 0) + 1
print(count)
~~~`,
          quiz: {
            q: "Why use count.get(v, 0) and not count[v] when counting?",
            options: ["It is faster", "The first time a key is seen, it is not in the dictionary yet", "It sorts the keys"],
            answer: 1,
            why: "count[v] raises a KeyError for a new key. get returns 0 in that case, so the first count becomes 1.",
          },
          exercise: {
            lang: "python",
            prompt: "Write count_letters(word) that returns a dictionary of how many times each letter appears. Treat capitals and small letters as the same.",
            starter: "def count_letters(word):\n    counts = {}\n    # fill counts\n    return counts\n\nprint(count_letters(\"Anuradhapura\"))\n",
            solution: "def count_letters(word):\n    counts = {}\n    for letter in word.lower():\n        counts[letter] = counts.get(letter, 0) + 1\n    return counts\n\nprint(count_letters(\"Anuradhapura\"))",
            hint: "Loop over word.lower() and use the counting pattern from the lesson.",
            checks: [
              { t: "expr", expr: "count_letters('tea')", equals: { t: 1, e: 1, a: 1 }, label: "Counts single letters", fail: "Each letter of tea appears once." },
              { t: "expr", expr: "count_letters('Appa')", equals: { a: 2, p: 2 }, label: "Treats A and a as the same", fail: "Change the word to lowercase before counting." },
              { t: "expr", expr: "count_letters('')", equals: {}, label: "An empty word gives an empty dictionary", fail: "With no letters there is nothing to count, so return {}." },
            ],
          },
        },
      ],
    },
  ],
};
