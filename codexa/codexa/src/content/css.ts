import type { Course } from "../lib/types";

const card = `<article class="card">
  <h2>Ceylon cinnamon</h2>
  <p>Grown on the south-west coast.</p>
  <a class="buy" href="#">Buy</a>
</article>`;

export const css: Course = {
  slug: "css",
  title: "CSS Fundamentals",
  lang: "css",
  level: "Beginner",
  summary: "Turn plain HTML into something people enjoy using: colour, type, spacing, layout and designs that fit any screen.",
  outcome: "You will be able to style a page from scratch and make it work on a phone and a laptop.",
  modules: [
    {
      title: "Styling elements",
      level: "Beginner",
      lessons: [
        {
          slug: "selectors",
          title: "Selectors and rules",
          minutes: 8,
          objectives: ["Write a CSS rule", "Select by tag and by class", "Set colour and size"],
          body: `A CSS **rule** says which elements to style and how.

~~~html
<style>
h1 {
  color: teal;
  font-size: 40px;
}
.note {
  background: lightyellow;
}
</style>
<h1>Kelani River</h1>
<p>It reaches the sea at Colombo.</p>
<p class="note">Check the water level before travelling.</p>
~~~

~h1~ is the **selector**. Each line inside the braces is a **property**, a colon, a **value** and a semicolon.

## Tag or class

- ~p~ selects every paragraph
- ~.note~ selects anything with ~class="note"~

The dot belongs to CSS only. In HTML you write ~class="note"~ with no dot.

Classes are the everyday choice, because you can put the same one on any element. If a tag rule and a class rule disagree, the class wins. It is more specific.

In the exercises, the HTML is ready for you and you write only the CSS.`,
          quiz: {
            q: "How do you select <p class=\"price\">?",
            options: ["price { }", ".price { }", "class=price { }"],
            answer: 1,
            why: "A dot means class. price on its own would look for a <price> tag.",
          },
          exercise: {
            lang: "css",
            page: `<h1>Menu</h1>\n<p>Kottu <span class="price">Rs. 650</span></p>\n<p>Hoppers <span class="price">Rs. 80</span></p>`,
            prompt: "Give the h1 a font size of 48px. Make everything with the class price green and bold.",
            starter: "h1 {\n\n}\n",
            solution: "h1 {\n  font-size: 48px;\n}\n\n.price {\n  color: green;\n  font-weight: bold;\n}",
            hint: "Bold text is font-weight: bold;",
            checks: [
              { t: "dom", js: "getComputedStyle(document.querySelector('h1')).fontSize==='48px'", label: "The heading is 48px", fail: "Use font-size: 48px; inside the h1 rule. Check the semicolon and the px." },
              { t: "dom", js: "[...document.querySelectorAll('.price')].every(x=>getComputedStyle(x).color==='rgb(0, 128, 0)')", label: "Prices are green", fail: "Add a .price rule with color: green;. Remember the dot." },
              { t: "dom", js: "+getComputedStyle(document.querySelector('.price')).fontWeight>=700", label: "Prices are bold", fail: "Add font-weight: bold; to the .price rule." },
            ],
          },
        },
        {
          slug: "box-model",
          title: "The box model",
          minutes: 9,
          objectives: ["Tell padding, border and margin apart", "Space out a card", "Keep widths predictable"],
          body: `Every element is a box with layers. From the inside out: **content**, **padding**, **border**, **margin**.

~~~html
<style>
.box {
  background: #cfe8e4;
  padding: 24px;
  border: 4px solid #1f5a66;
  margin: 32px;
}
</style>
<div class="box">Change the numbers and run again.</div>
~~~

- **Padding** is space inside the border. The background fills it.
- **Margin** is space outside the border. It pushes other elements away.

## Short forms

- ~padding: 12px;~ all four sides
- ~padding: 8px 20px;~ top and bottom, then left and right

## The width surprise

By default ~width~ covers only the content, so padding makes the box wider than you asked for. Most sites begin with this rule to fix it:

~~~html
<style>
* { box-sizing: border-box; }
.a { width: 200px; padding: 20px; background: #f3b27a; }
</style>
<div class="a">Exactly 200px wide</div>
~~~`,
          quiz: {
            q: "You want more space between a button's text and its edge. Which property?",
            options: ["margin", "padding", "border"],
            answer: 1,
            why: "Space inside the box is padding. Margin would move the whole button away from its neighbours.",
          },
          exercise: {
            lang: "css",
            page: card,
            prompt: "Style .card: 24px of padding on all sides, a 1px solid border in any colour, corners rounded by 12px, and a width of 280px that includes the padding.",
            starter: ".card {\n\n}\n",
            solution: ".card {\n  box-sizing: border-box;\n  width: 280px;\n  padding: 24px;\n  border: 1px solid #1f5a66;\n  border-radius: 12px;\n}",
            hint: "Rounded corners are border-radius. box-sizing: border-box makes the width include padding and border.",
            checks: [
              { t: "dom", js: "getComputedStyle(document.querySelector('.card')).padding==='24px'", label: "24px of padding", fail: "Use padding: 24px; for all four sides." },
              { t: "dom", js: "(s=>s.borderTopStyle==='solid'&&s.borderTopWidth==='1px')(getComputedStyle(document.querySelector('.card')))", label: "A 1px solid border", fail: "A border needs a width, a style and a colour: border: 1px solid teal;" },
              { t: "dom", js: "getComputedStyle(document.querySelector('.card')).borderTopLeftRadius==='12px'", label: "12px rounded corners", fail: "Add border-radius: 12px;" },
              { t: "dom", js: "document.querySelector('.card').getBoundingClientRect().width===280", label: "Exactly 280px wide in total", fail: "If the box measures 330px, the padding was added on top. Add box-sizing: border-box;" },
            ],
          },
        },
        {
          slug: "states",
          title: "Buttons that respond",
          minutes: 8,
          objectives: ["Style a link as a button", "React to hover and keyboard focus", "Add a gentle transition"],
          body: `A **pseudo-class** selects an element in a certain state. It starts with a colon.

~~~html
<style>
.btn {
  display: inline-block;
  padding: 12px 20px;
  background: #1f5a66;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.2s;
}
.btn:hover { background: #d9512c; }
.btn:focus-visible { outline: 3px solid #f3b27a; }
</style>
<a class="btn" href="#">Start learning</a>
~~~

- ~:hover~ applies while a mouse is over the element
- ~:focus-visible~ applies when someone reaches it with the keyboard

Phones have no hover, so never hide anything important behind it. And do not remove focus outlines without replacing them, because keyboard users would lose their place.

~transition~ makes the change take time. Around 0.2 seconds feels quick but smooth.

## Why inline-block

Links are **inline**, so they flow like words and ignore vertical spacing. ~inline-block~ keeps them in the line but gives them a proper box.`,
          quiz: {
            q: "Which state helps people who move around a page with the Tab key?",
            options: [":hover", ":focus-visible", ":link"],
            answer: 1,
            why: "The Tab key moves focus from link to link. :focus-visible shows where it is.",
          },
          exercise: {
            lang: "css",
            page: card,
            prompt: "Turn .buy into a button: inline-block, 10px by 18px padding, any background colour, white text and no underline. Then add a :hover rule that changes the background.",
            starter: ".buy {\n\n}\n",
            solution: ".buy {\n  display: inline-block;\n  padding: 10px 18px;\n  background: #1f5a66;\n  color: white;\n  text-decoration: none;\n}\n\n.buy:hover {\n  background: #d9512c;\n}",
            hint: "No underline is text-decoration: none; and the hover rule is a second block that starts .buy:hover",
            checks: [
              { t: "dom", js: "(s=>s.display==='inline-block'&&s.padding==='10px 18px')(getComputedStyle(document.querySelector('.buy')))", label: "Inline-block with 10px 18px padding", fail: "Set display: inline-block; and padding: 10px 18px; with the vertical value first." },
              { t: "dom", js: "(s=>s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.color==='rgb(255, 255, 255)')(getComputedStyle(document.querySelector('.buy')))", label: "White text on a coloured background", fail: "Set both background and color: white;" },
              { t: "dom", js: "getComputedStyle(document.querySelector('.buy')).textDecorationLine==='none'", label: "No underline", fail: "Add text-decoration: none;" },
              { t: "src", re: "\\.buy:hover\\s*\\{[^}]*background", label: "The background changes on hover", fail: "Add a rule for .buy:hover, with no space before the colon, that sets background." },
            ],
          },
        },
      ],
    },
    {
      title: "Layout",
      level: "Intermediate",
      lessons: [
        {
          slug: "flexbox",
          title: "Line things up with flexbox",
          minutes: 10,
          objectives: ["Put items in a row", "Space and centre them", "Let a row wrap"],
          body: `Set ~display: flex~ on a **parent** and its children line up in a row.

~~~html
<style>
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #13262a;
}
nav a { color: white; }
</style>
<nav>
  <strong style="color:#f3b27a">CODEXA</strong>
  <a href="#">Courses</a>
  <a href="#">Playground</a>
</nav>
~~~

## Two directions

- ~justify-content~ works **along** the row: ~center~, ~space-between~, ~flex-end~
- ~align-items~ works **across** it: ~center~, ~stretch~, ~flex-start~
- ~gap~ puts even space between items, with none at the ends

~flex-direction: column~ turns the row into a stack, and then those two properties swap directions.

## Small screens

~flex-wrap: wrap~ lets items drop to the next line when there is no room. Give children ~flex: 1~ to share the space equally.`,
          quiz: {
            q: "You want children centred vertically in a row. Which property goes on the parent?",
            options: ["justify-content: center", "align-items: center", "text-align: center"],
            answer: 1,
            why: "In a row, vertical is the cross direction, and align-items controls that.",
          },
          exercise: {
            lang: "css",
            page: `<header class="bar">\n  <strong>Island Books</strong>\n  <nav class="links"><a href="#">Shop</a><a href="#">Events</a><a href="#">Contact</a></nav>\n</header>`,
            prompt: "Make .bar a flex row with the name on the left, the links on the right, and everything centred vertically. Then make .links a flex row with a 20px gap.",
            starter: ".bar {\n\n}\n\n.links {\n\n}\n",
            solution: ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.links {\n  display: flex;\n  gap: 20px;\n}",
            hint: "space-between pushes the first child to one end and the last child to the other.",
            checks: [
              { t: "dom", js: "getComputedStyle(document.querySelector('.bar')).display==='flex'", label: ".bar is a flex container", fail: "Add display: flex; to .bar." },
              { t: "dom", js: "(b=>Math.abs(document.querySelector('.links').getBoundingClientRect().right-b.right)<2)(document.querySelector('.bar').getBoundingClientRect())", label: "The links reach the right edge", fail: "Use justify-content: space-between; on .bar." },
              { t: "dom", js: "getComputedStyle(document.querySelector('.bar')).alignItems==='center'", label: "Centred vertically", fail: "Use align-items: center; on .bar." },
              { t: "dom", js: "(s=>s.display==='flex'&&s.columnGap==='20px')(getComputedStyle(document.querySelector('.links')))", label: "A 20px gap between links", fail: "gap only works once .links has display: flex;" },
            ],
          },
        },
        {
          slug: "responsive",
          title: "Grids that fit every screen",
          minutes: 12,
          objectives: ["Create columns with grid", "Change layout with a media query", "Design for the phone first"],
          body: `**Grid** makes rows and columns together. ~1fr~ means one share of the free space.

~~~html
<style>
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
}
.grid div { background: #cfe8e4; padding: 24px; }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>
~~~

## Media queries

A **media query** applies rules only when the screen matches. Start with the phone layout, then add columns when there is room.

~~~html
<style>
.grid { display: grid; gap: 12px; }
.grid div { background: #f3b27a; padding: 24px; }
@media (min-width: 600px) {
  .grid { grid-template-columns: 1fr 1fr; }
}
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>
~~~

In Sri Lanka, as in most places, many visitors arrive on a phone. Building for the small screen first keeps the page simple where space is tightest.

## Without a media query

~repeat(auto-fill, minmax(160px, 1fr))~ fits as many columns as it can, each at least 160px wide. The browser does the counting.`,
          quiz: {
            q: "When does @media (min-width: 700px) apply?",
            options: ["On screens 700px wide or wider", "On screens narrower than 700px", "Only at exactly 700px"],
            answer: 0,
            why: "min-width sets the smallest width at which the rules start to work.",
          },
          exercise: {
            lang: "css",
            page: `<div class="courses"><div>Python</div><div>HTML</div><div>CSS</div><div>JavaScript</div></div>`,
            prompt: "Make .courses a grid with a 16px gap and one column. On screens at least 600px wide, switch to two equal columns. The checker tests your page at 800px.",
            starter: ".courses {\n\n}\n",
            solution: ".courses {\n  display: grid;\n  gap: 16px;\n}\n\n@media (min-width: 600px) {\n  .courses {\n    grid-template-columns: 1fr 1fr;\n  }\n}",
            hint: "The .courses rule appears twice: once on its own, and once inside the media query's braces.",
            checks: [
              { t: "dom", js: "(s=>s.display==='grid'&&s.rowGap==='16px')(getComputedStyle(document.querySelector('.courses')))", label: "A grid with a 16px gap", fail: "Set display: grid; and gap: 16px; outside the media query." },
              { t: "src", re: "@media[^{]*min-width\\s*:\\s*600px", label: "A media query from 600px", fail: "Write @media (min-width: 600px) { … }" },
              { t: "dom", js: "(c=>c.length===2&&c[0]===c[1])(getComputedStyle(document.querySelector('.courses')).gridTemplateColumns.split(' '))", label: "Two equal columns on a wide screen", fail: "Inside the media query, set grid-template-columns: 1fr 1fr; on .courses. Check you closed both braces." },
            ],
          },
        },
      ],
    },
  ],
};
