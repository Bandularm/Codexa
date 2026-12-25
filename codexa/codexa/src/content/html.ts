import type { Course } from "../lib/types";

export const html: Course = {
  slug: "html",
  title: "HTML Fundamentals",
  lang: "html",
  level: "Beginner",
  summary: "Every website is built on HTML. Learn to structure text, links, images, lists and forms the way browsers expect.",
  outcome: "You will be able to write a complete, accessible web page by hand.",
  modules: [
    {
      title: "The shape of a page",
      level: "Beginner",
      lessons: [
        {
          slug: "tags",
          title: "Tags, headings and paragraphs",
          minutes: 7,
          objectives: ["Write an element with opening and closing tags", "Use headings in order", "Mark up a paragraph"],
          body: `HTML describes what each piece of a page **is**. You wrap content in **tags**: an opening tag, the content, and a closing tag with a slash.

~~~html
<h1>Sigiriya</h1>
<p>An ancient rock fortress in the Central Province.</p>
~~~

The whole thing, tags and content together, is called an **element**.

## Headings

~h1~ is the main title, and a page normally has one. ~h2~ starts a section and ~h3~ a part of that section. Choose by meaning, not by size. You will control size later with CSS.

~~~html
<h1>Sigiriya</h1>
<h2>Getting there</h2>
<p>Buses leave Dambulla <strong>every 30 minutes</strong>.</p>
<h2>What to bring</h2>
<p>Water, a hat and <em>comfortable</em> shoes.</p>
~~~

~strong~ marks something important, and ~em~ stresses a word.`,
          quiz: {
            q: "What is missing from <p>Hello<p>?",
            options: ["A space", "The slash in the closing tag", "Quotes around Hello"],
            answer: 1,
            why: "The second tag must be </p>. Without the slash the browser thinks a new paragraph is starting.",
          },
          exercise: {
            lang: "html",
            prompt: "Write a page about a place you like: one h1, then an h2, then a paragraph that has one word or phrase inside strong.",
            starter: "<!-- Your page here -->\n",
            solution: "<h1>Ella</h1>\n<h2>Why go</h2>\n<p>The train ride from Kandy is <strong>unforgettable</strong>.</p>",
            hint: "Four elements in total. strong goes inside the paragraph, between <p> and </p>.",
            checks: [
              { t: "dom", js: "document.querySelectorAll('h1').length===1&&document.querySelector('h1').textContent.trim()!==''", label: "One h1 with text", fail: "Add exactly one <h1> and put the place name inside it." },
              { t: "dom", js: "!!document.querySelector('h1~h2')&&document.querySelector('h2').textContent.trim()!==''", label: "An h2 after the h1", fail: "Add an <h2> below the h1. Make sure the h1 is closed with </h1> first." },
              { t: "dom", js: "!!document.querySelector('p strong')&&document.querySelector('p strong').textContent.trim()!==''", label: "strong inside a paragraph", fail: "Put <strong>…</strong> around a word inside your <p>." },
            ],
          },
        },
        {
          slug: "links-images",
          title: "Links and images",
          minutes: 8,
          objectives: ["Add attributes to a tag", "Link to another page", "Describe an image with alt text"],
          body: `Some elements need extra information. You give it with **attributes**, written inside the opening tag as ~name="value"~.

~~~html
<p>Read more on <a href="https://developer.mozilla.org">MDN Web Docs</a>.</p>
~~~

~a~ stands for anchor. ~href~ is where the link goes. Write link text that makes sense on its own: "MDN Web Docs" tells people more than "click here".

## Images

~img~ has no closing tag because it holds no content. ~src~ is the address of the picture and ~alt~ describes it.

~~~html
<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='110'%3E%3Crect width='200' height='110' fill='%23f3b27a'/%3E%3Ccircle cx='140' cy='70' r='26' fill='%23d9512c'/%3E%3Crect y='72' width='200' height='38' fill='%231f5a66'/%3E%3C/svg%3E" alt="Sun setting over the sea">
~~~

People who cannot see the picture hear the ~alt~ text read out. It also shows when the image fails to load. If a picture is pure decoration, use ~alt=""~.`,
          quiz: {
            q: "Which alt text is most useful for a photo of a red train on a bridge?",
            options: ["image1.jpg", "photo", "Red train crossing a stone bridge"],
            answer: 2,
            why: "Alt text should say what the picture shows. A file name or the word photo tells the listener nothing.",
          },
          exercise: {
            lang: "html",
            prompt: "Add a link with the text CODEXA courses that goes to https://example.com/courses, then an image with src set to logo.png and a useful alt description.",
            starter: "<h1>My links</h1>\n\n",
            solution: '<h1>My links</h1>\n\n<p><a href="https://example.com/courses">CODEXA courses</a></p>\n<img src="logo.png" alt="CODEXA logo">',
            hint: "The picture will look broken because logo.png does not exist here. That is fine: you will see your alt text in its place.",
            checks: [
              { t: "dom", js: "document.querySelector('a')?.getAttribute('href')==='https://example.com/courses'", label: "The link goes to the right address", fail: "Set href to https://example.com/courses, inside quotes." },
              { t: "dom", js: "document.querySelector('a')?.textContent.trim()==='CODEXA courses'", label: "The link text is CODEXA courses", fail: "The text goes between <a …> and </a>." },
              { t: "dom", js: "document.querySelector('img')?.getAttribute('src')==='logo.png'", label: "The image source is logo.png", fail: "Add an <img> with src=\"logo.png\"." },
              { t: "dom", js: "(document.querySelector('img')?.getAttribute('alt')||'').trim().length>3", label: "The image has a description", fail: "Add an alt attribute that says what the picture shows." },
            ],
          },
        },
        {
          slug: "lists-tables",
          title: "Lists and tables",
          minutes: 8,
          objectives: ["Choose between ul and ol", "Nest li inside a list", "Build a small table with headers"],
          body: `Use ~ul~ when order does not matter and ~ol~ when it does. Each item is an ~li~.

~~~html
<h2>You need</h2>
<ul>
  <li>Red rice</li>
  <li>Coconut milk</li>
</ul>
<h2>Steps</h2>
<ol>
  <li>Wash the rice.</li>
  <li>Boil until soft.</li>
  <li>Stir in the coconut milk.</li>
</ol>
~~~

## Tables

A table is for data with rows and columns, not for page layout. ~tr~ is a row, ~th~ a header cell and ~td~ a data cell.

~~~html
<table>
  <tr><th>Train</th><th>Leaves</th></tr>
  <tr><td>Kandy</td><td>07:00</td></tr>
  <tr><td>Galle</td><td>06:55</td></tr>
</table>
~~~

~th~ is more than bold text. It tells screen readers which heading each cell belongs to. The times above are examples.`,
          quiz: {
            q: "Which list suits the steps of a recipe?",
            options: ["ul", "ol", "Either, they mean the same"],
            answer: 1,
            why: "Order matters in a recipe, so use an ordered list. The browser numbers it for you.",
          },
          exercise: {
            lang: "html",
            prompt: "Make an ordered list of three steps for making tea. Below it, make a table with the headers Item and Price and at least two rows of data.",
            starter: "<h1>Tea</h1>\n\n",
            solution: "<h1>Tea</h1>\n\n<ol>\n  <li>Boil water.</li>\n  <li>Add the leaves.</li>\n  <li>Wait three minutes.</li>\n</ol>\n<table>\n  <tr><th>Item</th><th>Price</th></tr>\n  <tr><td>Tea leaves</td><td>450</td></tr>\n  <tr><td>Milk</td><td>280</td></tr>\n</table>",
            hint: "The header row has two th cells. Every data row has two td cells.",
            checks: [
              { t: "dom", js: "document.querySelectorAll('ol>li').length===3", label: "An ordered list with three items", fail: "Use <ol> with exactly three <li> elements directly inside it." },
              { t: "dom", js: "[...document.querySelectorAll('table th')].map(x=>x.textContent.trim()).join()==='Item,Price'", label: "Headers are Item and Price", fail: "The first row needs <th>Item</th><th>Price</th>." },
              { t: "dom", js: "[...document.querySelectorAll('table tr')].filter(r=>r.querySelectorAll('td').length===2).length>=2", label: "Two or more data rows", fail: "Add at least two <tr> rows, each with two <td> cells." },
            ],
          },
        },
      ],
    },
    {
      title: "Pages people can use",
      level: "Intermediate",
      lessons: [
        {
          slug: "forms",
          title: "Collect answers with forms",
          minutes: 10,
          objectives: ["Connect a label to an input", "Pick the right input type", "Require an answer"],
          body: `Every sign-up page is a form. Each field needs two things: an ~input~ and a ~label~ that names it.

~~~html
<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>
  <button>Join</button>
</form>
~~~

The label's ~for~ matches the input's ~id~. Now tapping the word Email puts the cursor in the box, and a screen reader announces it.

## Types do work for you

- ~type="email"~ checks for an @ sign and opens the right phone keyboard
- ~type="number"~ accepts only numbers
- ~type="date"~ shows a date picker
- ~type="password"~ hides what is typed

## Choices

~~~html
<label for="course">Course</label>
<select id="course" name="course">
  <option value="py">Python</option>
  <option value="js">JavaScript</option>
</select>
~~~

~name~ is the key the answer is sent under. ~required~ stops an empty form from being sent. A server must still check everything again, because browser checks can be skipped.`,
          quiz: {
            q: "What does for=\"email\" on a label point to?",
            options: ["The input whose id is email", "The input whose type is email", "The form named email"],
            answer: 0,
            why: "for always matches an id. The type could be anything.",
          },
          exercise: {
            lang: "html",
            prompt: "Build a form with a labelled, required email field, a labelled number field for age, and a button that says Sign up.",
            starter: "<form>\n\n</form>\n",
            solution: '<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required>\n  <label for="age">Age</label>\n  <input id="age" name="age" type="number">\n  <button>Sign up</button>\n</form>',
            hint: "Give each input its own id, and use the same word in the label's for.",
            checks: [
              { t: "dom", js: "!!document.querySelector('form input[type=email][required]')", label: "A required email field", fail: "Add <input type=\"email\" required> inside the form." },
              { t: "dom", js: "!!document.querySelector('form input[type=number]')", label: "A number field", fail: "Add an input with type=\"number\"." },
              { t: "dom", js: "(i=>i.length>1&&i.every(x=>x.labels&&x.labels.length))([...document.querySelectorAll('form input')])", label: "Every field has its own label", fail: "Match each label's for to an input's id. They must be spelled the same." },
              { t: "dom", js: "document.querySelector('form button')?.textContent.trim()==='Sign up'", label: "The button says Sign up", fail: "Add <button>Sign up</button> inside the form." },
            ],
          },
        },
        {
          slug: "structure",
          title: "A complete, meaningful page",
          minutes: 10,
          objectives: ["Write the full document skeleton", "Use header, nav, main and footer", "Set the language and title"],
          body: `So far the browser has filled in the outer parts for you. A real file has them all.

~~~html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>Hill Country Teas</title>
</head>
<body>
  <header>
    <h1>Hill Country Teas</h1>
    <nav><a href="#about">About</a></nav>
  </header>
  <main>
    <section id="about">
      <h2>About</h2>
      <p>Small estates, picked by hand.</p>
    </section>
  </main>
  <footer><p>Made by a CODEXA student</p></footer>
</body>
</html>
~~~

## What each part does

- ~lang~ tells screen readers which voice to use: ~si~ for Sinhala, ~ta~ for Tamil, ~en~ for English
- ~charset~ makes සිංහල and தமிழ் letters display properly
- ~viewport~ makes the page fit a phone screen
- ~title~ is the name on the browser tab and in search results

~header~, ~nav~, ~main~ and ~footer~ look like nothing special, but they let people using assistive technology jump straight to the part they want. A ~div~ says nothing about its content, so use it only when no better element exists.`,
          quiz: {
            q: "Where does the page title shown on the browser tab go?",
            options: ["In an h1 in the body", "In title, inside the head", "In the header element"],
            answer: 1,
            why: "head holds information about the page. header is a visible part of the body. The names are easy to mix up.",
          },
          exercise: {
            lang: "html",
            prompt: "Write a full page in Sinhala or Tamil or English: a doctype, html with a lang, a head with charset and title, and a body with header, main and footer. Put your h1 in the header.",
            starter: "<!doctype html>\n",
            solution: '<!doctype html>\n<html lang="si">\n<head>\n  <meta charset="utf-8">\n  <title>මගේ පිටුව</title>\n</head>\n<body>\n  <header><h1>ආයුබෝවන්</h1></header>\n  <main><p>මම HTML ඉගෙන ගන්නවා.</p></main>\n  <footer><p>2026</p></footer>\n</body>\n</html>',
            hint: "head and body sit side by side inside html. Close head before you open body.",
            checks: [
              { t: "dom", js: "/^(si|ta|en)/.test(document.documentElement.lang)", label: "The language is set", fail: "Add lang=\"si\", lang=\"ta\" or lang=\"en\" to the <html> tag." },
              { t: "dom", js: "document.title.trim()!==''", label: "The page has a title", fail: "Put <title>…</title> inside the head." },
              { t: "dom", js: "!!document.querySelector('meta[charset]')", label: "The charset is declared", fail: "Add <meta charset=\"utf-8\"> to the head." },
              { t: "dom", js: "!!document.querySelector('body>header h1')&&!!document.querySelector('body>main')&&!!document.querySelector('body>footer')", label: "header, main and footer sit in the body", fail: "Place all three directly inside body, with the h1 inside header. Check that each one is closed." },
            ],
          },
        },
      ],
    },
  ],
};
