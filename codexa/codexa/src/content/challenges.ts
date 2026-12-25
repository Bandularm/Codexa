import type { Challenge } from "../lib/types";

export const challenges: Challenge[] = [
  {
    slug: "change-from-1000", title: "Change from a thousand", level: "Beginner", points: 10,
    prompt: "A customer pays with a 1000 rupee note. Given the price, return the change. If the price is more than 1000, return -1.",
    fn: { python: "change", javascript: "change" }, params: ["price"],
    tests: [
      { args: [640], expected: 360, sample: true }, { args: [1200], expected: -1, sample: true },
      { args: [1000], expected: 0 }, { args: [0], expected: 1000 },
    ],
    solution: {
      python: "def change(price):\n    if price > 1000:\n        return -1\n    return 1000 - price",
      javascript: "function change(price) {\n  return price > 1000 ? -1 : 1000 - price;\n}",
    },
  },
  {
    slug: "longest-word", title: "Longest word", level: "Beginner", points: 10,
    prompt: "Return the longest word in a sentence. Words are separated by single spaces. If two are equally long, return the one that comes first.",
    fn: { python: "longest_word", javascript: "longestWord" }, params: ["sentence"],
    tests: [
      { args: ["tea grows in the hills"], expected: "grows", sample: true }, { args: ["one two six"], expected: "one", sample: true },
      { args: ["Polonnaruwa"], expected: "Polonnaruwa" }, { args: ["a bb ccc dd e"], expected: "ccc" },
    ],
    solution: {
      python: "def longest_word(sentence):\n    best = \"\"\n    for word in sentence.split(\" \"):\n        if len(word) > len(best):\n            best = word\n    return best",
      javascript: "function longestWord(sentence) {\n  return sentence.split(\" \").reduce((a, b) => (b.length > a.length ? b : a), \"\");\n}",
    },
  },
  {
    slug: "count-passes", title: "How many passed?", level: "Beginner", points: 10,
    prompt: "Given a list of marks and a pass mark, return how many students passed. A mark equal to the pass mark is a pass.",
    fn: { python: "count_passes", javascript: "countPasses" }, params: ["marks", "pass_mark"],
    tests: [
      { args: [[35, 50, 78, 49], 50], expected: 2, sample: true }, { args: [[], 40], expected: 0, sample: true },
      { args: [[90, 91, 92], 90], expected: 3 }, { args: [[10, 20], 60], expected: 0 },
    ],
    solution: {
      python: "def count_passes(marks, pass_mark):\n    return len([m for m in marks if m >= pass_mark])",
      javascript: "function countPasses(marks, passMark) {\n  return marks.filter((m) => m >= passMark).length;\n}",
    },
  },
  {
    slug: "palindrome", title: "Same both ways", level: "Intermediate", points: 20,
    prompt: "Return true if the text reads the same forwards and backwards. Ignore spaces and the difference between capital and small letters.",
    fn: { python: "is_palindrome", javascript: "isPalindrome" }, params: ["text"],
    tests: [
      { args: ["Never odd or even"], expected: true, sample: true }, { args: ["CODEXA"], expected: false, sample: true },
      { args: ["Malayalam"], expected: true }, { args: [""], expected: true }, { args: ["ab"], expected: false },
    ],
    solution: {
      python: "def is_palindrome(text):\n    clean = text.lower().replace(\" \", \"\")\n    return clean == \"\".join(reversed(clean))",
      javascript: "function isPalindrome(text) {\n  const clean = text.toLowerCase().replaceAll(\" \", \"\");\n  return clean === [...clean].reverse().join(\"\");\n}",
    },
  },
  {
    slug: "bus-seats", title: "Bus seats", level: "Intermediate", points: 20,
    prompt: "A bus starts empty. Each stop is a pair [on, off]: people who get off leave first, then new people board. Return the largest number of people on the bus at any time.",
    fn: { python: "busiest", javascript: "busiest" }, params: ["stops"],
    tests: [
      { args: [[[10, 0], [5, 3], [2, 9]]], expected: 12, sample: true }, { args: [[]], expected: 0, sample: true },
      { args: [[[4, 0], [0, 4], [7, 0]]], expected: 7 }, { args: [[[3, 0], [3, 3], [3, 3]]], expected: 3 },
    ],
    solution: {
      python: "def busiest(stops):\n    now = 0\n    most = 0\n    for on, off in stops:\n        now = now - off + on\n        most = max(most, now)\n    return most",
      javascript: "function busiest(stops) {\n  let now = 0, most = 0;\n  for (const [on, off] of stops) {\n    now += on - off;\n    most = Math.max(most, now);\n  }\n  return most;\n}",
    },
  },
  {
    slug: "group-by-first-letter", title: "Group the names", level: "Intermediate", points: 20,
    prompt: "Group a list of names by their first letter. Return a dictionary (Python) or object (JavaScript) whose keys are capital letters and whose values are the names, in their original order.",
    fn: { python: "group_names", javascript: "groupNames" }, params: ["names"],
    tests: [
      { args: [["Amal", "Bimal", "Anoma"]], expected: { A: ["Amal", "Anoma"], B: ["Bimal"] }, sample: true },
      { args: [[]], expected: {}, sample: true },
      { args: [["kasun", "Kumari"]], expected: { K: ["kasun", "Kumari"] } },
    ],
    solution: {
      python: "def group_names(names):\n    groups = {}\n    for name in names:\n        key = name[0].upper()\n        if key not in groups:\n            groups[key] = []\n        groups[key].append(name)\n    return groups",
      javascript: "function groupNames(names) {\n  const groups = {};\n  for (const name of names) {\n    const key = name[0].toUpperCase();\n    (groups[key] ??= []).push(name);\n  }\n  return groups;\n}",
    },
  },
  {
    slug: "balanced-brackets", title: "Balanced brackets", level: "Advanced", points: 40,
    prompt: "Return true if every bracket in the text is closed by the right kind, in the right order. The brackets are ( ) [ ] { }. Ignore all other characters.",
    fn: { python: "balanced", javascript: "balanced" }, params: ["text"],
    tests: [
      { args: ["print(a[0])"], expected: true, sample: true }, { args: ["(]"], expected: false, sample: true },
      { args: ["([)]"], expected: false }, { args: [""], expected: true }, { args: ["{[()()]}"], expected: true }, { args: ["(("], expected: false }, { args: [")("], expected: false },
    ],
    solution: {
      python: "def balanced(text):\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for ch in text:\n        if ch in \"([{\":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return len(stack) == 0",
      javascript: "function balanced(text) {\n  const pairs = { \")\": \"(\", \"]\": \"[\", \"}\": \"{\" };\n  const stack = [];\n  for (const ch of text) {\n    if (\"([{\".includes(ch)) stack.push(ch);\n    else if (pairs[ch] && stack.pop() !== pairs[ch]) return false;\n  }\n  return stack.length === 0;\n}",
    },
  },
  {
    slug: "fewest-notes", title: "Fewest notes", level: "Advanced", points: 40,
    prompt: "Given an amount and a list of note values, return the smallest number of notes that add up to exactly that amount. Each value can be used any number of times. Return -1 if it cannot be done. Always taking the biggest note first does not work for every list.",
    fn: { python: "fewest_notes", javascript: "fewestNotes" }, params: ["amount", "notes"],
    tests: [
      { args: [60, [10, 30, 40]], expected: 2, sample: true }, { args: [30, [20]], expected: -1, sample: true },
      { args: [0, [50]], expected: 0 }, { args: [180, [20, 50, 100]], expected: 5 }, { args: [6, [1, 3, 4]], expected: 2 },
    ],
    solution: {
      python: "def fewest_notes(amount, notes):\n    best = [0] + [None] * amount\n    for total in range(1, amount + 1):\n        for note in notes:\n            if note <= total and best[total - note] is not None:\n                count = best[total - note] + 1\n                if best[total] is None or count < best[total]:\n                    best[total] = count\n    return -1 if best[amount] is None else best[amount]",
      javascript: "function fewestNotes(amount, notes) {\n  const best = [0];\n  for (let total = 1; total <= amount; total++) {\n    best[total] = Infinity;\n    for (const note of notes) {\n      if (note <= total) best[total] = Math.min(best[total], best[total - note] + 1);\n    }\n  }\n  return best[amount] === Infinity ? -1 : best[amount];\n}",
    },
  },
  {
    slug: "shortest-route", title: "Shortest route", level: "Advanced", points: 40,
    prompt: "Roads connect towns in both directions. Each road is a pair of town names. Return the smallest number of roads you must travel from start to goal, or -1 if there is no way.",
    fn: { python: "shortest_route", javascript: "shortestRoute" }, params: ["roads", "start", "goal"],
    tests: [
      { args: [[["Colombo", "Kandy"], ["Kandy", "Ella"], ["Colombo", "Galle"]], "Galle", "Ella"], expected: 3, sample: true },
      { args: [[["Jaffna", "Vavuniya"]], "Jaffna", "Matara"], expected: -1, sample: true },
      { args: [[], "Ella", "Ella"], expected: 0 },
      { args: [[["A", "B"], ["B", "C"], ["C", "D"], ["A", "D"]], "A", "C"], expected: 2 },
      { args: [[["A", "B"], ["B", "C"], ["C", "A"]], "A", "Z"], expected: -1 },
    ],
    solution: {
      python: "def shortest_route(roads, start, goal):\n    seen = {start}\n    level = [start]\n    steps = 0\n    while level:\n        if goal in level:\n            return steps\n        after = []\n        for town in level:\n            for a, b in roads:\n                for here, there in ((a, b), (b, a)):\n                    if here == town and there not in seen:\n                        seen.add(there)\n                        after.append(there)\n        level = after\n        steps += 1\n    return -1",
      javascript: "function shortestRoute(roads, start, goal) {\n  const seen = new Set([start]);\n  let level = [start], steps = 0;\n  while (level.length) {\n    if (level.includes(goal)) return steps;\n    const next = [];\n    for (const town of level)\n      for (const [a, b] of roads)\n        for (const [here, there] of [[a, b], [b, a]])\n          if (here === town && !seen.has(there)) {\n            seen.add(there);\n            next.push(there);\n          }\n    level = next;\n    steps++;\n  }\n  return -1;\n}",
    },
  },
];
