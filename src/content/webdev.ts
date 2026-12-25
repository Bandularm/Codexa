import type { Course } from "../lib/types";

export const webdev: Course = {
  slug: "web-development",
  title: "Web Development Fundamentals",
  lang: "html",
  level: "Intermediate",
  summary: "Bring HTML, CSS and JavaScript together to build pages that react to people. Best after the three courses before it.",
  outcome: "You will have built a counter, a form that checks itself and a small to-do app.",
  modules: [
    {
      title: "Pages that react",
      level: "Intermediate",
      lessons: [
        {
          slug: "how-the-web-works",
          title: "How a page reaches you",
          minutes: 8,
          objectives: ["Describe a request and a response", "Know the job of each of the three languages", "Put all three in one page"],
          body: `When you open a website, your **browser** sends a **request** over the internet to a **server**, which is a computer that is always on. The server sends back a **response**: usually an HTML file. The browser reads it, finds links to CSS, JavaScript and images, and requests those too.

## Three languages, three jobs

- **HTML** is the structure: what is on the page
- **CSS** is the look: colour, size and position
- **JavaScript** is the behaviour: what happens when someone does something

~~~html
<!doctype html>
<style>
  button { font-size: 18px; padding: 12px 20px; }
</style>
<button id="hi">Tap me</button>
<p id="out"></p>
<script>
  document.querySelector("#hi").addEventListener("click", () => {
    document.querySelector("#out").textContent = "JavaScript did this.";
  });
</script>
~~~

Remove the ~style~ block and it still works, only plainer. Remove the ~script~ and the button does nothing.

## Frontend and backend

Code that runs in the browser is the **frontend**, and anyone can read it. Code on the server is the **backend**. Passwords, prices and permissions must be checked there, because a visitor can change anything in their own browser.`,
          quiz: {
            q: "Where should a shop check that a discount code is valid?",
            options: ["In JavaScript in the browser only", "On the server", "In the HTML"],
            answer: 1,
            why: "A visitor can edit browser code. The browser may check first for speed, but the server has the final say.",
          },
          exercise: {
            lang: "html",
            prompt: "Make one page with all three: a paragraph with id message that says Loading, a style block that colours the paragraph, and a script that changes its text to Ready.",
            starter: "<style>\n\n</style>\n\n<p id=\"message\">Loading</p>\n\n<script>\n\n</script>\n",
            solution: '<style>\n  #message { color: teal; }\n</style>\n\n<p id="message">Loading</p>\n\n<script>\n  document.querySelector("#message").textContent = "Ready";\n</script>',
            hint: "In both CSS and querySelector, # means id: #message",
            checks: [
              { t: "dom", js: "document.querySelector('p#message')?.textContent.trim()==='Ready'", label: "The script changes the text to Ready", fail: "Set document.querySelector(\"#message\").textContent = \"Ready\"; and keep the script below the paragraph." },
              { t: "dom", js: "getComputedStyle(document.querySelector('#message')).color!=='rgb(0, 0, 0)'", label: "The paragraph has a colour", fail: "Add a rule such as #message { color: teal; } to the style block." },
              { t: "src", re: "<p[^>]*>\\s*Loading", label: "The HTML still starts as Loading", fail: "Leave Loading in the HTML. The script should do the changing." },
            ],
          },
        },
        {
          slug: "events",
          title: "Respond to clicks",
          minutes: 10,
          objectives: ["Find elements with querySelector", "Listen for an event", "Keep state and show it"],
          body: `The browser turns your HTML into a tree of objects called the **DOM**. JavaScript can read and change it.

~~~html
<p>Likes: <strong id="count">0</strong></p>
<button id="like">Like</button>
<script>
  const count = document.querySelector("#count");
  let likes = 0;

  document.querySelector("#like").addEventListener("click", () => {
    likes = likes + 1;
    count.textContent = likes;
  });
</script>
~~~

## The pattern

1. **Find** the elements
2. Keep the **state** in a variable, here ~likes~
3. On an **event**, change the state
4. **Show** the new state on the page

Keep the number in a variable and not only on the page. Text on a page is a string, and ~"1" + 1~ gives ~"11"~.

## Changing the look

Switch a class on and off, and let CSS decide what it means.

~~~html
<style>.dark { background: #13262a; color: white; }</style>
<button id="t">Switch theme</button>
<script>
  document.querySelector("#t").onclick = () => document.body.classList.toggle("dark");
</script>
~~~`,
          quiz: {
            q: "Why does button.addEventListener(\"click\", save()) go wrong?",
            options: ["click needs a capital C", "save() runs at once and does not wait for the click", "Buttons have no click event"],
            answer: 1,
            why: "The brackets call the function immediately. Pass the function itself: save, or () => save().",
          },
          exercise: {
            lang: "html",
            prompt: "Finish the counter. The plus button adds 1, the minus button takes away 1, and the number never goes below 0.",
            starter: '<button id="minus">-</button>\n<strong id="value">0</strong>\n<button id="plus">+</button>\n\n<script>\n  let value = 0;\n\n</script>\n',
            solution: '<button id="minus">-</button>\n<strong id="value">0</strong>\n<button id="plus">+</button>\n\n<script>\n  let value = 0;\n  const show = () => (document.querySelector("#value").textContent = value);\n\n  document.querySelector("#plus").addEventListener("click", () => {\n    value = value + 1;\n    show();\n  });\n  document.querySelector("#minus").addEventListener("click", () => {\n    if (value > 0) value = value - 1;\n    show();\n  });\n</script>',
            hint: "Only take away when value > 0. After every change, write value into the strong element.",
            checks: [
              { t: "dom", js: "(document.querySelector('#plus').click(),document.querySelector('#plus').click(),document.querySelector('#value').textContent.trim()==='2')", label: "Two taps on plus show 2", fail: "Listen for click on #plus, add 1 to value and update the text of #value." },
              { t: "dom", js: "(document.querySelector('#minus').click(),document.querySelector('#value').textContent.trim()==='1')", label: "One tap on minus goes back to 1", fail: "Listen for click on #minus and take 1 away." },
              { t: "dom", js: "(document.querySelector('#minus').click(),document.querySelector('#minus').click(),document.querySelector('#minus').click(),document.querySelector('#value').textContent.trim()==='0')", label: "It stops at 0", fail: "Check that value is above 0 before you take 1 away." },
            ],
          },
        },
      ],
    },
    {
      title: "Small apps",
      level: "Advanced",
      lessons: [
        {
          slug: "form-validation",
          title: "A form that checks itself",
          minutes: 12,
          objectives: ["Handle the submit event", "Read what was typed", "Give an error people can act on"],
          body: `Browsers reload the page when a form is sent. ~preventDefault()~ stops that, so your code can take over.

~~~html
<form id="f">
  <label for="name">Name</label>
  <input id="name">
  <button>Send</button>
  <p id="msg" role="status"></p>
</form>
<script>
  document.querySelector("#f").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    document.querySelector("#msg").textContent =
      name === "" ? "Enter your name so we know what to call you." : \`Thanks, \${name}.\`;
  });
</script>
~~~

- ~.value~ is what the person typed, always as a string
- ~.trim()~ removes spaces, so a row of spaces does not count as a name
- ~role="status"~ makes screen readers announce the message

Listen for ~submit~ on the form and not for ~click~ on the button. Then pressing Enter works too.

## Good error messages

Say what is wrong **and** how to fix it. "Invalid input" helps nobody. "Use at least 8 characters" does.

## Use textContent for user text

Never put typed text into ~innerHTML~. Someone could type a ~<script>~ or a tag that runs code. ~textContent~ always treats it as plain text.`,
          quiz: {
            q: "Why is textContent safer than innerHTML for showing a username?",
            options: ["It is faster", "It never treats the text as HTML, so typed tags cannot run", "It removes bad words"],
            answer: 1,
            why: "With innerHTML, a name containing tags becomes part of the page. This attack is called cross-site scripting, or XSS.",
          },
          exercise: {
            lang: "html",
            prompt: "When the form is submitted: if the password has fewer than 8 characters, #msg says Use at least 8 characters. Otherwise it says Account ready. The page must not reload.",
            starter: '<form id="signup">\n  <label for="password">Password</label>\n  <input id="password" type="password">\n  <button>Create</button>\n  <p id="msg" role="status"></p>\n</form>\n\n<script>\n\n</script>\n',
            solution: '<form id="signup">\n  <label for="password">Password</label>\n  <input id="password" type="password">\n  <button>Create</button>\n  <p id="msg" role="status"></p>\n</form>\n\n<script>\n  document.querySelector("#signup").addEventListener("submit", (event) => {\n    event.preventDefault();\n    const password = document.querySelector("#password").value;\n    document.querySelector("#msg").textContent =\n      password.length < 8 ? "Use at least 8 characters" : "Account ready";\n  });\n</script>',
            hint: "Strings have a length: password.length < 8",
            checks: [
              { t: "src", re: "preventDefault\\(\\)", label: "Stops the page from reloading", fail: "Call event.preventDefault(); first thing in your submit handler." },
              { t: "dom", js: "(document.querySelector('#password').value='1234567',document.querySelector('#signup').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})),/^Use at least 8 characters\\.?$/.test(document.querySelector('#msg').textContent.trim()))", label: "7 characters is refused", fail: "Listen for submit on #signup, and compare the password's length with 8." },
              { t: "dom", js: "(document.querySelector('#password').value='12345678',document.querySelector('#signup').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})),/^Account ready\\.?$/.test(document.querySelector('#msg').textContent.trim()))", label: "8 characters is accepted", fail: "Exactly 8 is enough, so the test for too short is < 8." },
            ],
          },
        },
        {
          slug: "todo",
          title: "Build a to-do app",
          minutes: 18,
          objectives: ["Keep a list as state", "Draw the page from that state", "Add and remove items"],
          body: `Most apps you use are this idea, repeated: a list in memory, and a function that draws it.

~~~html
<ul id="list"></ul>
<script>
  const tasks = ["Water the plants", "Finish the lesson"];

  function draw() {
    const list = document.querySelector("#list");
    list.textContent = "";
    for (const task of tasks) {
      const li = document.createElement("li");
      li.textContent = task;
      list.append(li);
    }
  }
  draw();
</script>
~~~

~createElement~ makes a new element and ~append~ puts it on the page. ~draw~ clears the list first. Otherwise every item would appear again each time.

## One direction

Whenever something happens:

1. Change the array
2. Call ~draw()~

You never edit the list on the page directly, so the page and the data cannot disagree. React and similar tools are built on this same idea.

## Removing

~~~html
<ul id="list"></ul>
<script>
  let tasks = ["One", "Two", "Three"];
  function draw() {
    list.textContent = "";
    tasks.forEach((task, i) => {
      const li = document.createElement("li");
      const done = document.createElement("button");
      done.textContent = "Done";
      done.onclick = () => {
        tasks = tasks.filter((_, j) => j !== i);
        draw();
      };
      li.append(task, " ", done);
      list.append(li);
    });
  }
  const list = document.querySelector("#list");
  draw();
</script>
~~~`,
          quiz: {
            q: "New items appear twice after you add a third task. What was probably forgotten?",
            options: ["Clearing the list at the start of draw", "Calling preventDefault", "Using let in place of const"],
            answer: 0,
            why: "draw adds every task again. Unless the list is emptied first, the old items stay on the page.",
          },
          exercise: {
            lang: "html",
            prompt: "Finish the app. Submitting the form adds the typed task to the list and empties the box. Blank tasks are ignored. Every item has a Done button that removes it.",
            starter: '<form id="form">\n  <label for="task">New task</label>\n  <input id="task">\n  <button>Add</button>\n</form>\n<ul id="list"></ul>\n\n<script>\n  let tasks = [];\n\n  function draw() {\n\n  }\n\n</script>\n',
            solution: '<form id="form">\n  <label for="task">New task</label>\n  <input id="task">\n  <button>Add</button>\n</form>\n<ul id="list"></ul>\n\n<script>\n  let tasks = [];\n  const list = document.querySelector("#list");\n  const input = document.querySelector("#task");\n\n  function draw() {\n    list.textContent = "";\n    tasks.forEach((task, i) => {\n      const li = document.createElement("li");\n      const done = document.createElement("button");\n      done.textContent = "Done";\n      done.onclick = () => {\n        tasks = tasks.filter((_, j) => j !== i);\n        draw();\n      };\n      li.append(task, " ", done);\n      list.append(li);\n    });\n  }\n\n  document.querySelector("#form").addEventListener("submit", (event) => {\n    event.preventDefault();\n    const text = input.value.trim();\n    if (text === "") return;\n    tasks.push(text);\n    input.value = "";\n    draw();\n  });\n</script>',
            hint: "Join the two examples: the form handler from the last lesson, and the draw function with a Done button from this one.",
            checks: [
              { t: "dom", js: "(window.__add=t=>{document.querySelector('#task').value=t;document.querySelector('#form').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))},__add('Read'),__add('Code'),document.querySelectorAll('#list li').length===2&&document.querySelector('#list').textContent.includes('Read')&&document.querySelector('#list').textContent.includes('Code'))", label: "Adds two tasks", fail: "On submit, push the text to tasks and call draw(). If you see too many items, clear the list at the start of draw." },
              { t: "dom", js: "document.querySelector('#task').value===''", label: "Empties the box after adding", fail: "Set the input's value to \"\" after you push the task." },
              { t: "dom", js: "(__add('   '),document.querySelectorAll('#list li').length===2)", label: "Ignores blank tasks", fail: "Trim the text and return early when it is empty." },
              { t: "dom", js: "(document.querySelector('#list li button').click(),document.querySelectorAll('#list li').length===1&&document.querySelector('#list').textContent.includes('Code'))", label: "Done removes that task only", fail: "Each li needs a button. When clicked, filter that item out of tasks and draw again." },
            ],
          },
        },
      ],
    },
  ],
};
