export const quizQuestions = [
  {
    id: 'q1',
    question: 'What is the best way to open a box that you NEVER want to change?',
    options: ['Use const', 'Use let', 'Use var and pray'],
    answer: 'Use const',
    explain: 'const is safe forever! No one can secretly change your variables.',
  },
  {
    id: 'q2',
    question: 'How do you tell React to update the screen for a new high score?',
    options: ['Yell at the computer', 'Change the variable directly', 'Use the State setter function'],
    answer: 'Use the State setter function',
    explain: 'React will only paint the screen again if you use the special Set function (like setScore).',
  },
  {
    id: 'q3',
    question: 'Arrays: What kicks out the small numbers from the train?',
    options: ['map()', 'filter()', 'reduce()'],
    answer: 'filter()',
    explain: 'Filter is the bouncer of the club. It kicks out data that fails the test!',
  },
  {
    id: 'q4',
    question: 'Promises: What do you say to JavaScript to make it pause and wait?',
    options: ['hold_up', 'freeze', 'await'],
    answer: 'await',
    explain: 'Using await tells JS to pause that function until the Promise is ready.',
  },
  {
    id: 'q5',
    question: 'Context API: What acts as the giant megaphone?',
    options: ['The Provider', 'The Consumer', 'The Yeller'],
    answer: 'The Provider',
    explain: 'The Provider wraps around components and shouts the value down to them.',
  },
  {
    id: 'q6',
    question: 'What is the absolute number one rule of React Hooks?',
    options: ['Never use them in loops or ifs', 'Always use them in loops', 'Only use them on Tuesdays'],
    answer: 'Never use them in loops or ifs',
    explain: 'Hooks must always execute in the exact same order every render!',
  },
  {
    id: 'q7',
    question: 'What does a Pure Component (React.memo) do?',
    options: ['Cleans viruses', 'Stops re-renders if props did not change', 'Makes code smaller'],
    answer: 'Stops re-renders if props did not change',
    explain: 'It is a shield that blocks useless re-renders, saving CPU.',
  },
];

export const realWorldProjects = [
  {
    title: '✅ ToDo App using ReactJS',
    stack: 'React State + Events',
    problem: 'I forget my chores and my mom yells at me.',
    implementation: [
      'Create an input field controlled by useState.',
      'Create an array of strings in state to hold the tasks.',
      'Map over the array to show <li> tags with a delete button that filters the array.',
    ],
    outcome: 'You remember your chores and get an allowance.',
  },
  {
    title: '🧠 Quiz App using ReactJS',
    stack: 'React State + Conditionals',
    problem: 'I want to test my friends on useless movie trivia.',
    implementation: [
      'Keep track of CurrentQuestionIndex in state.',
      'Show 4 buttons for answers.',
      'If they click right, add +1 to Score state. Either way, +1 to Index state.',
      'If Index == Total questions, swap the screen to the Score Screen using an `if` statement in JSX.',
    ],
    outcome: 'Your friends hate your trivia but the app works flawlessly.',
  },
  {
    title: '🪙 Coin Flipping App',
    stack: 'Events + Math.random',
    problem: 'Need to settle an argument but I have no physical money.',
    implementation: [
      'Create a button that triggers a flip function.',
      'Inside the function: `Math.random() > 0.5 ? "Heads" : "Tails"`.',
      'Set the state to the result and optionally toggle a CSS animation class.',
    ],
    outcome: 'Arguments settled instantly across the internet.',
  },
  {
    title: '🎨 Color-Box App',
    stack: 'DOM + State + Inline Styles',
    problem: 'I want to test if my monitor colors are broken.',
    implementation: [
      'Create a Grid of 10x10 tiny `div` components using `.map`.',
      'Pass a random HEX color string into their `style={{ backgroundColor }}` prop.',
      'Clicking a box randomizes its color again using state.',
    ],
    outcome: 'A beautiful, useless grid of random colors.',
  },
  {
    title: '🎲 Dice Rolling App',
    stack: 'Components + Props + Math',
    problem: 'Playing Dungeons and Dragons but the dog ate the dice.',
    implementation: [
      'Create a `<Die />` component that accepts a `value` prop (1-6).',
      'A massive "ROLL" button that loops through all `<Die />` components in state.',
      'Sets their value to `Math.floor(Math.random() * 6) + 1`.',
    ],
    outcome: 'The dog is safe and the game continues.',
  },
  {
    title: '🔢 Guess the Number',
    stack: 'Form Inputs + Logic + State',
    problem: 'Need a game to distract a child for exactly 5 minutes.',
    implementation: [
      'Generate a secret number between 1-100 on load.',
      'Have an input field and a "Guess" button.',
      'React updates a message state: "Too High!", "Too Low!", or "You Win!".',
    ],
    outcome: 'Child is distracted. Peace is achieved.',
  },
];

export const practiceChallenges = [
  {
    id: 'p1',
    title: 'The Zombie Health Function',
    topic: 'Functions',
    instructions: 'Create a cool function getHealth(bulletsHit). Zombie health starts at 100. Each bullet takes 20 health. Return the remaining health. Test with 3 bullets.',
    starterCode: `function getHealth(bulletsHit) {
  // your code here
}

console.log("Health left:", getHealth(3));`,
    expectedOutput: '40',
    hint: 'Subtract (bulletsHit * 20) from 100!',
    solution: `function getHealth(bulletsHit) {
  const health = 100 - (bulletsHit * 20);
  return health;
}
console.log("Health left:", getHealth(3));`,
  },
  {
    id: 'p2',
    title: 'Gold Coins Total!',
    topic: 'Array Reduce',
    instructions: 'You have bag pouches of gold. Use reduce() to find the total sum and print it!',
    starterCode: `const bags = [50, 100, 20];

const totalGold = 0; // replace 0 with your reduce magic

console.log(totalGold);`,
    expectedOutput: '170',
    hint: 'Use bags.reduce((sum, bag) => sum + bag, 0);',
    solution: `const bags = [50, 100, 20];
const totalGold = bags.reduce((sum, bag) => sum + bag, 0);
console.log(totalGold);`,
  },
  {
    id: 'p3',
    title: 'Scream Machine',
    topic: 'Array Map',
    instructions: 'Convert weak words to CAPS using map() so they sound loud! Print the result as a string.',
    starterCode: `const words = ["hello", "stop", "no"];

// change these words using map() and .toUpperCase()
const loudWords = []; 

console.log(JSON.stringify(loudWords));`,
    expectedOutput: '["HELLO","STOP","NO"]',
    hint: 'words.map(w => w.toUpperCase()) will do the trick!',
    solution: `const words = ["hello", "stop", "no"];
const loudWords = words.map(w => w.toUpperCase());
console.log(JSON.stringify(loudWords));`,
  },
  {
    id: 'p4',
    title: 'Magic Button Maker',
    topic: 'DOM Manipulation',
    instructions: 'There is a div with id "box". Use JS to change its text to "I AM ALIVE!"',
    starterCode: `// Pretend there is a <div id="box"></div> in the HTML
// Write the code to change its text

const box = document.createElement("div"); // mock setup
box.id = "box"; 

// YOUR CODE HERE:


console.log(box.innerText);`,
    expectedOutput: 'I AM ALIVE!',
    hint: 'Use box.innerText = "..."',
    solution: `const box = document.createElement("div");
box.id = "box"; 
box.innerText = "I AM ALIVE!";
console.log(box.innerText);`,
  },
  {
    id: 'p5',
    title: 'The Rejecting Bank',
    topic: 'Exceptions (Throw)',
    instructions: 'Write a withdraw(amount) function that throws an Error("Broke") if amount > 10. Call it in a try/catch.',
    starterCode: `function withdraw(amount) {
  // if amount > 10, throw an error
}

try {
  withdraw(100);
} catch(err) {
  console.log("Error caught: " + err.message);
}`,
    expectedOutput: 'Error caught: Broke',
    hint: 'throw new Error("Broke");',
    solution: `function withdraw(amount) {
  if (amount > 10) throw new Error("Broke");
}

try {
  withdraw(100);
} catch(err) {
  console.log("Error caught: " + err.message);
}`,
  },
];

export const quickTips = [
  '👾 Break stuff to see why it breaks!',
  '🛑 Staring at an error? Drink water.',
  '🚨 NEVER use var. It is cursed!',
  '🌍 Console.log is a developer\'s best friend.',
  '⚛️ React components must start with a Capital letter.',
];

export const funMessages = [
  'Wow, what a nerdy hacker you are becoming! 💻',
  'You coded that? Looks like magic 🧙‍♂️',
  'Bug found. Exterminating with extreme prejudice 🔫',
  'Did you drink coffee today? Your code looks fast. ☕',
  'Code is just telling a very dumb rock (CPU) what to do. 🪨',
  'If it works on your machine, ship your machine to the customer! 📦',
  'Copy pasting from StackOverflow is 90% of the job. 🤫',
];
