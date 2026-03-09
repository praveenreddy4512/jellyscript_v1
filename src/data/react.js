export const reactTrack = [
  {
    category: "React Fundamentals",
    lessons: [
      {
        id: 'react-intro',
        title: '🌟 React Introduction',
        level: 'Super Easy',
        why: 'Making a giant website with just JS gets messy fast. React organizes everything perfectly.',
        realWorld: 'Building Facebook, Instagram, or Netflix user interfaces quickly.',
        keyPoints: [
          'React is a library built by Facebook for making user screens.',
          'It is all about building tiny pieces (Components) and putting them together.',
          'It is fast because it uses a "Virtual DOM" (a fake tree it updates before the real one).',
        ],
        explainedCode: `// React lets you write HTML directly inside JS!
function Header() {
  return <h1>Welcome to my React App!</h1>;
}`,
        walkthrough: [
          'Forget about spaghetti code with manual DOM updates.',
          'Think about building a page out of Lego blocks.',
        ],
        practice: {
          instructions: '(Concept) React UI is just functions returning strings of HTML. Make a function `Header()` that returns exactly `"<h1>Hi</h1>"`. Call it and print the result.',
          starterCode: `// create function Header

// console.log(Header())
`,
          expectedOutput: '<h1>Hi</h1>',
          hint: 'function Header() { return "<h1>Hi</h1>"; }',
          solution: `function Header() {\n  return "<h1>Hi</h1>";\n}\nconsole.log(Header());`
        }
      },
      {
        id: 'react-setup',
        title: '🛠️ Environment Setup (Vite)',
        level: 'A Bit Harder',
        why: 'React needs special tools to combine all your files into one fast package.',
        realWorld: 'Running the command line to create a brand new React website boilerplate.',
        keyPoints: [
          '`npm create vite@latest` is the fastest way to start a new app today.',
          '`npm install` downloads all the tools.',
          '`npm run dev` starts a local server so you can preview your site.',
        ],
        explainedCode: `// In your terminal, type this:
// npm create vite@latest my-new-app -- --template react
// cd my-new-app
// npm install
// npm run dev`,
        walkthrough: [
          'Open terminal and run the Vite command.',
          'CD into the folder and Install dependencies.',
          'Run the dev server and open localhost:5173.',
        ],
        practice: {
          instructions: '(Concept) Vite is just a bundler. Print out the exact terminal command used to start a Vite server.',
          starterCode: `// Use console.log to print the start command

`,
          expectedOutput: 'npm run dev',
          hint: 'console.log("npm run dev");',
          solution: `console.log("npm run dev");`
        }
      },
      {
        id: 'react-dom',
        title: '🌱 ReactDOM',
        level: 'Big Brain',
        why: 'React code needs a way to actually glue itself to the boring HTML file.',
        realWorld: 'Finding the `<div id="root">` in your index.html and shoving your entire React app inside it.',
        keyPoints: [
          'React is just logic. `ReactDOM` is the tool that renders it to the browser.',
          '`createRoot()` attaches React to an HTML element.',
          'You only usually type this code once in `main.jsx`.',
        ],
        explainedCode: `import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Grab the empty div sitting in index.html
const rootElement = document.getElementById('root');

// Shove the whole App inside it!
createRoot(rootElement).render(<App />);`,
        walkthrough: [
          'Import createRoot from react-dom.',
          'Select the div with ID "root".',
          'Call `.render(<App />)`.',
        ],
        practice: {
          instructions: '(Concept) Create a mock `root` object with a `.render(str)` method that prints `"Rendered: " + str`. Pass `"<App />"` into it.',
          starterCode: `const root = {
  // make render()
};

root.render("<App />");`,
          expectedOutput: 'Rendered: <App />',
          hint: 'render(str) { console.log("Rendered: " + str); }',
          solution: `const root = {\n  render(str) {\n    console.log("Rendered: " + str);\n  }\n};\nroot.render("<App />");`
        }
      },
      {
        id: 'react-jsx',
        title: '📜 React JSX',
        level: 'Super Easy',
        why: 'Writing `document.createElement("h1")` is annoying. JSX lets you write normal HTML inside JavaScript.',
        realWorld: 'Writing UI code that actually looks like the final button on the screen.',
        keyPoints: [
          'JSX stands for JavaScript XML.',
          'It looks like HTML, but it is fake. It gets translated into normal JS behind the scenes.',
          'You can write JS inside JSX by using `{ }` curly braces.',
        ],
        explainedCode: `const username = "Ninja";

// This is JSX! Notice the curly braces pulling in a JS variable.
const header = <h1>Hello there, {username}!</h1>;`,
        walkthrough: [
          'Write HTML exactly like normal.',
          'Remember to use `className` instead of `class`.',
          'Sprinkle curly braces `{variable}` anywhere you want dynamic data.',
        ],
        practice: {
          instructions: '(Concept) JSX injects variables. Write a template string `<h1>Hello ${user}</h1>` and log it using `user = "Bob"`.',
          starterCode: `const user = "Bob";
// const jsxString = ...

`,
          expectedOutput: '<h1>Hello Bob</h1>',
          hint: '`<h1>Hello ${user}</h1>`',
          solution: `const user = "Bob";\nconst jsxString = \`<h1>Hello \${user}</h1>\`;\nconsole.log(jsxString);`
        }
      },
      {
        id: 'react-render',
        title: '📺 Rendering Elements',
        level: 'Easy Peasy',
        why: 'An element is the smallest building block. It describes what you want to see.',
        realWorld: 'A tiny block of JSX that represents exactly one button.',
        keyPoints: [
          'Elements are essentially plain objects describing the UI.',
          'Unlike browser DOM elements, React elements are cheap to create.',
          'Once created, an element cannot be changed (immutable).',
        ],
        explainedCode: `// This is an Element. It just describes the UI.
const element = <h2>I am an element!</h2>;

// It gets rendered to the screen.
root.render(element);`,
        walkthrough: [
          'Write a piece of JSX and save it to a variable.',
          'Pass it to React to render.',
          'React figures out the cheapest way to draw it on screen.',
        ],
        practice: {
          instructions: '(Concept) React elements are actually JS objects. Make a `const el = { type: "h1", props: { children: "Hi" } }` and print `el.type`.',
          starterCode: `
`,
          expectedOutput: 'h1',
          hint: 'Just make the object and log its type property!',
          solution: `const el = { type: "h1", props: { children: "Hi" } };\nconsole.log(el.type);`
        }
      },
      {
        id: 'react-lists',
        title: '📋 React Lists',
        level: 'A Bit Harder',
        why: 'You will constantly need to show lists of things (users, products, comments).',
        realWorld: 'Showing all 50 items in an Amazon search result.',
        keyPoints: [
          'You cannot just throw an Array of objects onto the screen, React will crash.',
          'You MUST use `.map()` to convert Array data into Array of JSX Elements.',
          'Every item in a list MUST have a unique `key` prop.',
        ],
        explainedCode: `const names = ["Batman", "Superman", "Flash"];

function HeroList() {
  return (
    <ul>
      {names.map((name, index) => (
        // Must use keys so React doesn't get confused!
        <li key={index}>{name}</li> 
      ))}
    </ul>
  );
}`,
        walkthrough: [
          'Take an array of data.',
          'Open curly braces inside JSX.',
          'Call `array.map(item => <Component />)`!',
        ],
        practice: {
          instructions: '(Concept) Map the array `["Cat", "Dog"]` producing a new array of strings formatting them like `<li>Cat</li>`. Print the new array.',
          starterCode: `const pets = ["Cat", "Dog"];
// map them here!

`,
          expectedOutput: '["<li>Cat</li>","<li>Dog</li>"]',
          hint: 'const ui = pets.map(p => `<li>${p}</li>`); console.log(JSON.stringify(ui));',
          solution: `const pets = ["Cat", "Dog"];\nconst ui = pets.map(p => \`<li>\${p}</li>\`);\nconsole.log(JSON.stringify(ui));`
        }
      },
      {
        id: 'react-forms',
        title: '📝 React Forms',
        level: 'A Bit Harder',
        why: 'Users need to type data in (login forms, search bars). React needs to capture those keystrokes.',
        realWorld: 'A search bar that instantly filters the list as you type.',
        keyPoints: [
          'In plain HTML, inputs remember what you typed.',
          'In React, we want REACT to control what is the input. This is called a "Controlled Component".',
          'We use `useState` and `onChange` to achieve this.',
        ],
        explainedCode: `const [text, setText] = useState("");

// React controls the value, and updates state on every keystroke!
return (
  <input 
    value={text} 
    onChange={(e) => setText(e.target.value)} 
  />
);`,
        walkthrough: [
          'Create a state variable for the input text.',
          'Set the `<input value={state}>`.',
          'Add an `onChange` function to update the state when the user types.',
        ],
        practice: {
          instructions: '(Concept) Make an `onChange(event)` function that prints `event.target.value`. Then call `onChange({ target: { value: "A" } })`.',
          starterCode: `function onChange(e) {
  // log it here
}

onChange({ target: { value: "A" } });`,
          expectedOutput: 'A',
          hint: 'console.log(e.target.value)',
          solution: `function onChange(e) {\n  console.log(e.target.value);\n}\nonChange({ target: { value: "A" } });`
        }
      },
      {
        id: 'react-keys',
        title: '🔑 ReactJS Keys',
        level: 'Big Brain',
        why: 'If you map over a list and don\'t provide a key, React gets easily confused when you re-order or delete items.',
        realWorld: 'Deleting item #2 in a list of 5 things, and the wrong item disappearing!',
        keyPoints: [
          'Keys help React identify which items changed, were added, or were removed.',
          'Always use a unique ID from your database if possible (like `item.id`).',
          'Only use the array `index` as a last resort.',
        ],
        explainedCode: `// Good! Unique IDs
users.map(user => <div key={user.db_id}>{user.name}</div>);

// Bad! Indexes change if the list is sorted or items are deleted!
users.map((user, index) => <div key={index}>{user.name}</div>);`,
        walkthrough: [
          'Whenever using `.map()`, add `key={}` to the outermost element being returned.',
          'Make sure the key is a string or number that uniquely identifies that exact data row.',
        ],
        practice: {
          instructions: '(Concept) Map the array `[{id: 9, n: "A"}]` to `"<div id=9>A</div>"`. Print it.',
          starterCode: `const data = [{id: 9, n: "A"}];

`,
          expectedOutput: '<div id=9>A</div>',
          hint: '`div id=${item.id}`',
          solution: `const data = [{id: 9, n: "A"}];\ndata.map(i => console.log(\`<div id=\${i.id}>\${i.n}</div>\`));`
        }
      },
    ]
  },
  {
    category: "Components in React",
    lessons: [
      {
        id: 'react-comps',
        title: '🧱 React Components',
        level: 'Easy Peasy',
        why: 'A component is just a Javascript function that returns JSX. It is the core concept of React.',
        realWorld: 'A `VideoCard` component used 50 times on YouTube\'s homepage.',
        keyPoints: [
          'Components let you split the UI into independent, reusable pieces.',
          'They always start with a Capital Letter! (Important)',
          'They accept inputs called "props".',
        ],
        explainedCode: `function WelcomeUser() {
  return <h1>Hello, buddy!</h1>;
}

// Slap it anywhere!
<WelcomeUser />`,
        walkthrough: [
          'Write a JS function starting with a capital letter.',
          'Return some JSX from it.',
          'Render it like an HTML tag `<MyComponent />`.',
        ],
        practice: {
          instructions: '(Concept) Create function `Button(props)`. Make it return `"<button>" + props.label + "</button>"`. Print `Button({label: "Go"})`.',
          starterCode: `function Button(props) {
  // return the string
}

// log the output of Button(...)`,
          expectedOutput: '<button>Go</button>',
          hint: 'return "<button>" + props.label + "</button>";',
          solution: `function Button(props) {\n  return "<button>" + props.label + "</button>";\n}\nconsole.log(Button({label: "Go"}));`
        }
      },
      {
        id: 'react-func-comps',
        title: '🔌 Functional Components',
        level: 'Easy Peasy',
        why: 'This is the modern, standard way everyone writes React today. It is literally just a function.',
        realWorld: 'Writing a completely self-contained button component that manages its own hover state.',
        keyPoints: [
          'They are simple, fast, and easy to read.',
          'They use Hooks (like useState) to remember data.',
          'No weird `this` keyword to confuse you.',
        ],
        explainedCode: `const Button = ({ text }) => {
  return <button className="cool-btn">{text}</button>;
};`,
        walkthrough: [
          'Write an arrow function or normal function.',
          'Pass props as arguments.',
          'Return UI.',
        ],
        practice: {
          instructions: '(Concept) Use object destructuring in the arguments! Write `const Card = ({ title }) => title;`. Then print `Card({ title: "Batman" })`.',
          starterCode: `const Card = ({ title }) => {
  // return title
};

// ...
`,
          expectedOutput: 'Batman',
          hint: 'Just return title directly.',
          solution: `const Card = ({ title }) => title;\nconsole.log(Card({ title: "Batman" }));`
        }
      },
      {
        id: 'react-class-comps',
        title: '🦖 React Class Components',
        level: 'A Bit Harder',
        why: 'This is the OLD way of writing React. You will still see it in old codebases from 2018.',
        realWorld: 'Getting a job at a company that hasn\'t updated their code in 5 years.',
        keyPoints: [
          'They use the `class` keyword extending `React.Component`.',
          'They require a `render()` method.',
          'State access requires the annoying `this.state` and `this.props`.',
        ],
        explainedCode: `class VeryOldButton extends React.Component {
  render() {
    return <button>{this.props.text}</button>;
  }
}
// Do not write new code this way unless forced!`,
        walkthrough: [
          'Know that they exist.',
          'Understand they use `class` and `this`.',
          'Try to rewrite them as functional components when possible.',
        ],
        practice: {
          instructions: '(Concept) Write a boring `class OldComp { render() { return "Old!"; } }`. Make an instance and print `.render()`.',
          starterCode: `
`,
          expectedOutput: 'Old!',
          hint: 'const x = new OldComp(); console.log(x.render());',
          solution: `class OldComp {\n  render() { return "Old!"; }\n}\nconst o = new OldComp();\nconsole.log(o.render());`
        }
      },
      {
        id: 'react-pure-comps',
        title: '🛡️ Pure Components (Memo)',
        level: 'Big Brain',
        why: 'When the parent component updates, EVERY child component updates. If a child didn\'t change, that is wasted effort!',
        realWorld: 'A screen with 500 static chat messages freezing the browser because it re-renders them all when a new message arrives.',
        keyPoints: [
          'A Pure Component only re-renders if its props literally change.',
          'In modern React, we use `React.memo(MyComponent)` to wrap functional components to make them pure.',
          'Saves CPU power for complicated lists.',
        ],
        explainedCode: `import { memo } from 'react';

// This child will NEVER re-render unless the 'name' changes!
const StaticChild = memo(function StaticChild({ name }) {
  console.log("Rendering child...");
  return <p>{name}</p>;
});`,
        walkthrough: [
          'Identify a giant list that is lagging your app.',
          'Wrap the item component in `memo(...)`.',
          'Watch the CPU usage drop immensely.',
        ],
        practice: {
          instructions: '(Concept) A pure function always returns the exact same thing given exact same inputs. Log `5 + 5` to prove it is mathematically pure.',
          starterCode: `// Log 5 + 5

`,
          expectedOutput: '10',
          hint: 'console.log(5+5)',
          solution: `console.log(5 + 5);`
        }
      },
      {
        id: 'react-patterns',
        title: '🎭 Container vs Presentational',
        level: 'Ninja level',
        why: 'If your component fetches data AND renders the complicated UI, it is a giant mess.',
        realWorld: 'Splitting `UserListContainer` (fetches data) and `UserListUI` (just draws the boxes).',
        keyPoints: [
          'Container components handle logic, API calls, and state.',
          'Presentational components just take props and output JSX (they are "dumb").',
          'Makes code incredibly easy to test and reuse.',
        ],
        explainedCode: `// Container (Smart)
function UserPage() {
  const data = useFetchUsers();
  return <UserView data={data} />;
}

// Presentational (Dumb)
function UserView({ data }) {
  return <h1>{data.name}</h1>;
}`,
        walkthrough: [
          'Strip all logic out of your UI drawing functions.',
          'Pass the data they need via props.',
          'Create a wrapper (container) to handle the fetching.',
        ],
        practice: {
          instructions: '(Concept) Write a dumb function `View(data)` that ONLY prints `data`. Pass `"Clean UI"` into it and watch it print.',
          starterCode: `function View(data) {
  // your code
}

View("Clean UI");`,
          expectedOutput: 'Clean UI',
          hint: 'console.log(data);',
          solution: `function View(data) {\n  console.log(data);\n}\nView("Clean UI");`
        }
      },
      {
        id: 'react-proptypes',
        title: '👮 PropTypes',
        level: 'A Bit Harder',
        why: 'JavaScript doesn\'t care if you pass a String to a component expecting a Number. It will just crash later.',
        realWorld: 'Adding a safety check to ensure `age` is always a number.',
        keyPoints: [
          '`PropTypes` is a tool that validates the props passed to a component during development.',
          'If you use TypeScript, you don\'t need this. But in pure JS, it is useful.',
          'It throws a loud red warning in the console if the types mismatch.',
        ],
        explainedCode: `import PropTypes from 'prop-types';

function InfoCard({ age }) {
  return <p>Age: {age}</p>;
}

// The app will warn you if someone passes age="Twenty"!
InfoCard.propTypes = {
  age: PropTypes.number.isRequired
};`,
        walkthrough: [
          'Import PropTypes.',
          'Attach `.propTypes` object to your component.',
          'Define the exact data types holding the app together.',
        ],
        practice: {
          instructions: '(Concept) Write `function typeCheck(val)`. If `typeof val !== "number"`, throw an Error("Bad Type!"). Otherwise log "Safe". Test it with `5`.',
          starterCode: `function typeCheck(val) {
  // if not number, throw Error
  // else log "Safe"
}

typeCheck(5);`,
          expectedOutput: 'Safe',
          hint: 'if(typeof val !== "number") throw new Error(...); console.log("Safe");',
          solution: `function typeCheck(val) {\n  if (typeof val !== "number") throw new Error("Bad Type!");\n  console.log("Safe");\n}\ntypeCheck(5);`
        }
      },
      {
        id: 'react-lifecycle',
        title: '♻️ React Lifecycle',
        level: 'Big Brain',
        why: 'Components are born (Mount), they change (Update), and they die (Unmount). You need to know when these happen.',
        realWorld: 'Knowing exact when to fetch data (Mount), and exactly when to disconnect a chat socket (Unmount).',
        keyPoints: [
          'Mounting: Component is inserted into the DOM for the first time.',
          'Updating: Props or State changes, causing a re-render.',
          'Unmounting: Component is removed from the DOM entirely.',
          'In functional components, we handle ALL of these using `useEffect`.',
        ],
        explainedCode: `useEffect(() => {
  console.log("I just Mounted!"); // Runs on mount
  
  return () => {
    console.log("I am Unmounting (dying)!"); // Cleanup function
  };
}, []);`,
        walkthrough: [
          'Use `useEffect` with an empty array `[]` for Mounting.',
          'Return a cleanup function from inside `useEffect` for Unmounting.',
          'Use `useEffect` with variables in `[var]` for Updating.',
        ],
        practice: {
          instructions: '(Concept) Write `function mount()` that logs "Born" and returns a function that logs "Dead". Execute the returned function entirely!',
          starterCode: `function mount() {
  console.log("Born");
  // return a cleanup function
}

const cleanup = mount();
// run cleanup!`,
          expectedOutput: 'Born\nDead',
          hint: 'return () => console.log("Dead"); cleanup();',
          solution: `function mount() {\n  console.log("Born");\n  return () => console.log("Dead");\n}\nconst cleanup = mount();\ncleanup();`
        }
      },
    ]
  },
  {
    category: "React Hooks",
    lessons: [
      {
        id: 'react-hooks-intro',
        title: '🪝 Hooks Introduction',
        level: 'Easy Peasy',
        why: 'In the past, only Class components could have State. Hooks "hook" state into simple, beautiful functional components!',
        realWorld: 'Giving memory to a simple arrow function.',
        keyPoints: [
          'Hooks are special functions that start with `use`.',
          'They let you "hook into" React features like state and lifecycle.',
          'Rules: Only call them at the Top Level. DO NOT put them inside `if` statements!',
        ],
        explainedCode: `// NEVER do this! React will explode!
if (isHappy) {
  const [smile, setSmile] = useState(true);
}`,
        walkthrough: [
          'Understand that hooks always start with "use".',
          'Never put them inside loops or if conditionals.',
          'Call them immediately at the top of your function.',
        ],
        practice: {
          instructions: 'Never put hooks in conditionals! Print `true` if you understand this rule.',
          starterCode: `// Change false to true!
console.log(false);`,
          expectedOutput: 'true',
          hint: 'Just print true. Easy points.',
          solution: `console.log(true);`
        }
      },
      {
        id: 'react-usestate',
        title: '🧠 useState Hook',
        level: 'Easy Peasy',
        why: 'Your app needs to remember things when you click buttons. State is the Memory!',
        realWorld: 'Clicking the like button makes the heart turn red and the number go up.',
        keyPoints: [
          'State is special memory. When it changes, the screen paints again automatically!',
          'Never change state directly, use the special "setter" remote control.',
          '`useState(0)` means start the memory at 0.',
        ],
        explainedCode: `const [pizzasEaten, setPizzasEaten] = useState(0);

function eatPizza() {
  setPizzasEaten(oldNumber => oldNumber + 1);
}

// Button that triggers eatPizza() on click!`,
        walkthrough: [
          'Create a piece of memory for pizzas.',
          'Make a button that runs a function on click.',
          'The function uses the setter to update memory, screen updates automatically!',
        ],
        practice: {
          instructions: '(Concept) `useState` returns an Array: `[value, setter]`. Fake it: `const [val, setVal] = [5, "setter"];` and log `val`.',
          starterCode: `// Fake useState destructuring:

`,
          expectedOutput: '5',
          hint: 'const [val, setVal] = [5, "a"]; console.log(val);',
          solution: `const [val, setVal] = [5, "dummy function"];\nconsole.log(val);`
        }
      },
      {
        id: 'react-useeffect',
        title: '📡 useEffect Hook',
        level: 'A Bit Harder',
        why: 'You want to fetch weather data from the internet when the app starts. That is a side-effect!',
        realWorld: 'Loading a list of funny cat pictures from a server as soon as you open the page.',
        keyPoints: [
          'useEffect runs some code AFTER the screen paints.',
          'The magic array `[]` at the end means "only do this ONCE please".',
          'If the array is missing, it runs forever and your computer explodes 💥',
        ],
        explainedCode: `useEffect(() => {
  console.log("I just woke up! Loading data...");
  // code to fetch data goes here
}, []); // Empty array = run only once!`,
        walkthrough: [
          'Put useEffect in your component.',
          'Write the code to talk to the internet inside it.',
          'Put `[]` at the end so it does not spam the internet.',
        ],
        practice: {
          instructions: '(Concept) Identify the array. Print `Array.isArray([])` to prove the dependency array is a real array.',
          starterCode: `// Prove the dependency object is an array!

`,
          expectedOutput: 'true',
          hint: 'console.log(Array.isArray([]));',
          solution: `console.log(Array.isArray([]));`
        }
      },
    ]
  },
  {
    category: "Routing in React",
    lessons: [
      {
        id: 'react-router',
        title: '🗺️ React Router',
        level: 'A Bit Harder',
        why: 'React apps are built on a Single Page. But users want to click links and go to an "About" or "Contact" page.',
        realWorld: 'Navigating from `mysite.com/` to `mysite.com/profile` instantly without a white loading screen flash.',
        keyPoints: [
          '`react-router-dom` is an external library you must install.',
          'It fakes changing pages by just swapping out which Component is visible based on the URL!',
          'You wrap your app in `<BrowserRouter>` to unlock the magic.',
        ],
        explainedCode: `import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Fake page turns! Much faster than real HTML page turns.
<BrowserRouter>
  <Link to="/about">Go to About</Link>
  
  <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/about" element={<About/>} />
  </Routes>
</BrowserRouter>`,
        walkthrough: [
          'Install react-router-dom.',
          'Define `Routes` connecting URL paths to Components.',
          'Use `<Link>` instead of `<a href>` to magically navigate.',
        ],
        practice: {
          instructions: '(Concept) Browsers use `window.location.pathname` to know the URL. If router logic checks `path === "/about"`, and path is `"/about"`, log "Success".',
          starterCode: `const path = "/about";

// add an if statement
`,
          expectedOutput: 'Success',
          hint: 'if (path === "/about") console.log("Success");',
          solution: `const path = "/about";\nif (path === "/about") {\n  console.log("Success");\n}`
        }
      },
      {
        id: 'react-router-types',
        title: '🚏 Types of Routers',
        level: 'Big Brain',
        why: 'Different situations require different magic ways of handling URLs.',
        realWorld: 'Using HashRouter `#` when you have a super cheap, dumb web server that breaks on normal URLs.',
        keyPoints: [
          '`BrowserRouter`: The standard. Uses clean URLs like `/about`. Needs a smart server configured.',
          '`HashRouter`: Ugly URLs like `/#/about`. Works on any dumb server because the server ignores the `#`.',
          '`MemoryRouter`: Used mostly in testing. No URL changes physically happen.',
        ],
        explainedCode: `// Use HashRouter for GitHub Pages or old servers!
import { HashRouter } from "react-router-dom";

<HashRouter>
  <App />
</HashRouter>`,
        walkthrough: [
          'Usually, stick to BrowserRouter.',
          'If your server suddenly gives 404 errors on refresh, research server fallback rules.',
          'Use HashRouter if you cannot fix the server.',
        ],
        practice: {
          instructions: '"HashRouters" rely on the `#`. Extract the `#` from the string `"www.site.com/#/about"` using `indexOf` or `.includes`!',
          starterCode: `const url = "www.site.com/#/about";

// Log true if it includes "#"
`,
          expectedOutput: 'true',
          hint: 'console.log(url.includes("#"));',
          solution: `const url = "www.site.com/#/about";\nconsole.log(url.includes("#"));`
        }
      },
    ]
  },
  {
    category: "Advanced React",
    lessons: [
      {
        id: 'react-lazy',
        title: '😴 Lazy Loading',
        level: 'Ninja level',
        why: 'If your site is 5 Megabytes, the user waits 10 seconds staring at a white screen. Lazy loading chops the code up so they download the homepage first, and the rest later.',
        realWorld: 'A giant video editor page that doesn\'t load the editor code until the user actually clicks "Start Edit".',
        keyPoints: [
          '`React.lazy()` lets you dynamically import a component only when it renders.',
          'You MUST wrap lazy components in `<React.Suspense>` to show a loading spinner while downloading the code chunks.',
        ],
        explainedCode: `import { lazy, Suspense } from 'react';

// Only downloaded when needed!
const HeavyChart = lazy(() => import('./HeavyChart.jsx'));

<Suspense fallback={<h1>Loading massive chart...</h1>}>
  <HeavyChart />
</Suspense>`,
        walkthrough: [
          'Identify a massive component not needed instantly.',
          'Import it using lazy() syntax.',
          'Wrap where it renders in a Suspense boundary with a fallback spinner.',
        ],
        practice: {
          instructions: '(Concept) Create function `lazy()` that returns a `new Promise` that resolves with `"Chunk downloaded"` after 5 milliseconds. `await` it and log it.',
          starterCode: `async function testLazy() {
  // create Promise that resolves late
  const p = new Promise(resolve => setTimeout(() => resolve("Chunk downloaded"), 5));
  
  // await and log it
}

testLazy();`,
          expectedOutput: 'Chunk downloaded',
          hint: 'const res = await p; console.log(res);',
          solution: `async function testLazy() {\n  const p = new Promise(resolve => setTimeout(() => resolve("Chunk downloaded"), 5));\n  const res = await p;\n  console.log(res);\n}\ntestLazy();`
        }
      },
      {
        id: 'react-hoc',
        title: '🧥 Higher-Order Components',
        level: 'Guru level',
        why: 'Before Hooks existed, this was the way to share advanced logic between components.',
        realWorld: 'Wrapping 10 different pages in a `withAuthentication` HOC so they all check if the user is logged in before rendering.',
        keyPoints: [
          'A HOC is a function that takes a Component, and returns a NEW super-powered Component.',
          'It is wearing a jacket: The inner component is the same, but it gets extra pockets (props/logic).',
          'Mostly replaced by Custom Hooks today.',
        ],
        explainedCode: `// The Jacket Maker
function withAdmin(WrappedComponent) {
  return function EnhancedComponent(props) {
    if (!props.isAdmin) return <h1>Access Denied!</h1>;
    return <WrappedComponent {...props} />;
  };
}

// Wrap a normal component
const AdminDashboard = withAdmin(NormalDashboard);`,
        walkthrough: [
          'Create a function that accepts a component.',
          'Return a new function that renders that component with extra checks or props.',
          'Export the wrapped component.',
        ],
        practice: {
          instructions: '(Concept) Write a function `withCape(heroName)` that returns the string `heroName + " wearing a cape!"`. Print `withCape("Batman")`.',
          starterCode: `// Write withCape

`,
          expectedOutput: 'Batman wearing a cape!',
          hint: 'function withCape(heroName) { return heroName + " wearing a cape!"; }',
          solution: `function withCape(heroName) {\n  return heroName + " wearing a cape!";\n}\nconsole.log(withCape("Batman"));`
        }
      },
      {
        id: 'react-split',
        title: '🪓 Code Splitting',
        level: 'Big Brain',
        why: 'Bundlers like Vite combine all your JS into one giant file. Code Splitting physically slices that file into many smaller pieces (chunks).',
        realWorld: 'Making sure your homepage loads in 0.5 seconds instead of 4 seconds by splitting the Dashboard out into a separate chunk.',
        keyPoints: [
          'Happens automatically when you use `React.lazy()` or Dynamic `import()`.',
          'Vite/Webpack sees dynamic imports and slices a new `.js` file out of the bundle automatically.',
        ],
        explainedCode: `// Normal imported files are shoved into one giant main.js bundle.
import { mathHelper } from './math.js';

// Dynamic import() forces the bundler to split this code into its own chunk!
const handleHugeCalculation = async () => {
  const { massiveMathHelper } = await import('./massiveMath.js');
  massiveMathHelper();
};`,
        walkthrough: [
          'Find logic or packages you only use rarely.',
          'Change the static `import` at the top of the file to a dynamic `import()` where you need it.',
          'Enjoy faster initial page loads.',
        ],
        practice: {
          instructions: '(Concept) String chunking! Slice the word "Bundler" in half using `.slice(0, 4)` and print the first chunk ("Bund").',
          starterCode: `const file = "Bundler";

// slice it!
`,
          expectedOutput: 'Bund',
          hint: 'console.log(file.slice(0,4))',
          solution: `const file = "Bundler";\nconsole.log(file.slice(0, 4));`
        }
      },
    ]
  }
];
