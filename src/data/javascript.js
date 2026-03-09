export const javascriptTrack = [
  {
    category: "JavaScript Basics",
    lessons: [
      {
        id: 'js-intro',
        title: '👋 Introduction to JavaScript',
        level: 'Super Easy',
        why: 'HTML builds the house, CSS paints it, but JavaScript turns on the lights and makes the TV work!',
        realWorld: 'A button that goes "BOING" when you click it.',
        keyPoints: [
          'JavaScript is the brain of a website.',
          'It runs directly inside your web browser (Chrome, Safari, etc).',
          'You can use it to change text, play sounds, or talk to databases.',
        ],
        explainedCode: `// This shows a popup on the screen!
alert("Hello World! I am alive!");`,
        walkthrough: [
          'Open your browser.',
          'Type the JS code.',
          'Watch the browser do exactly what you told it.',
        ],
        practice: {
          instructions: 'Welcome to the Sandbox! Write a simple console.log() command to print exactly "I am a JS Hacker!".',
          starterCode: `// Write your code here:
`,
          expectedOutput: 'I am a JS Hacker!',
          hint: 'Use console.log("I am a JS Hacker!")',
          solution: `console.log("I am a JS Hacker!");`
        }
      },
      {
        id: 'js-vars',
        title: '📦 Variables and Datatypes',
        level: 'Super Easy',
        why: 'You need boxes to put stuff in, like holding a high score or saving a username.',
        realWorld: 'A game remembering that you have 5 lives left.',
        keyPoints: [
          'Use `const` for a box that cannot be opened and changed (safe!).',
          'Use `let` for a box where you change the toy inside (like a changing score).',
          'Datatypes: Strings (words), Numbers (math), Booleans (true/false).',
        ],
        explainedCode: `const myName = "Batman"; // String type
let enemiesBeaten = 5; // Number type
let isTired = false; // Boolean type

enemiesBeaten = 6; // Boom! Another one down`,
        walkthrough: [
          'Create a shiny new box with a name using let or const.',
          'Put a number, word, or true/false inside the box.',
          'Use the box later to read what it holds.',
        ],
        practice: {
          instructions: 'Create a `const` variable called `food` and set it to `"pizza"`. Then print it using `console.log(food)`.',
          starterCode: `// Create your box here!

`,
          expectedOutput: 'pizza',
          hint: 'const food = "pizza";',
          solution: `const food = "pizza";\nconsole.log(food);`
        }
      },
      {
        id: 'js-operators',
        title: '➕ JavaScript Operators',
        level: 'Easy Peasy',
        why: 'You need to do math, combine words, or check if somebody is old enough to play a game.',
        realWorld: 'Adding tax to a pizza price before checking out.',
        keyPoints: [
          'Math operators: `+`, `-`, `*` (multiply), `/` (divide).',
          'Comparison operators: `>` (greater), `<` (less), `===` (exactly equal).',
          'Combine words: `"Hello" + "World"` makes `"HelloWorld"`.',
        ],
        explainedCode: `const pizzaPrice = 10;
const tax = 2;
const total = pizzaPrice + tax; 

const isExpensive = total > 15; // This is false!`,
        walkthrough: [
          'Take two numbers.',
          'Use an operator like + to combine them.',
          'Store the result in a new variable.',
        ],
        practice: {
          instructions: 'Multiply 50 and 5, save it to a variable, and print the result.',
          starterCode: `// Do some math!

`,
          expectedOutput: '250',
          hint: 'const answer = 50 * 5;',
          solution: `const answer = 50 * 5;\nconsole.log(answer);`
        }
      },
      {
        id: 'js-control',
        title: '🚦 Control Statements (If/Else)',
        level: 'Easy Peasy',
        why: 'Your code needs to make decisions. "If it is raining, take an umbrella!"',
        realWorld: 'Showing an error if a user types the wrong password.',
        keyPoints: [
          'Use `if` to check a condition.',
          'Use `else if` for a second backup check.',
          'Use `else` for what to do when everything else is false.',
        ],
        explainedCode: `const age = 15;

if (age >= 18) {
  console.log("You can drive a car! 🚗");
} else {
  console.log("You must ride a bicycle! 🚲");
}`,
        walkthrough: [
          'Write `if` and give it a true/false condition in parentheses ( ).',
          'Open brackets { } and write what to do if it is true.',
          'Write `else` and brackets { } for what to do if it is false.',
        ],
        practice: {
          instructions: 'Write an if/else block. If `hunger` is > 10, print "Eat cake". Else print "Skip dessert".',
          starterCode: `const hunger = 20;

// Write your if/else here:

`,
          expectedOutput: 'Eat cake',
          hint: 'if (hunger > 10) { console.log(...) } else { ... }',
          solution: `const hunger = 20;\nif (hunger > 10) {\n  console.log("Eat cake");\n} else {\n  console.log("Skip dessert");\n}`
        }
      },
    ]
  },
  {
    category: "Array & String",
    lessons: [
      {
        id: 'js-arrays',
        title: '🚂 JavaScript Arrays',
        level: 'A Bit Harder',
        why: 'When you have lots of toys, you put them in a train with many carriages. Arrays are trains!',
        realWorld: 'A shopping cart holding 10 different grocery items.',
        keyPoints: [
          'Arrays hold lists of things inside square brackets `[ ]`.',
          'You count cars in the train starting from exactly 0.',
          'You can mix numbers, words, and booleans in one array (but usually you shouldn\'t).',
        ],
        explainedCode: `const myToys = ["Teddy Bear", "Lego", "Water Gun"];
console.log(myToys[0]); // Prints "Teddy Bear"!
console.log(myToys[2]); // Prints "Water Gun"!`,
        walkthrough: [
          'Create a variable.',
          'Open square brackets `[ ]`.',
          'Put items inside separated by commas.',
        ],
        practice: {
          instructions: 'Create an array called `colors` with "red" and "blue". Print the second item ("blue").',
          starterCode: `// Create array and print index 1

`,
          expectedOutput: 'blue',
          hint: 'Remember that arrays start at index 0!',
          solution: `const colors = ["red", "blue"];\nconsole.log(colors[1]);`
        }
      },
      {
        id: 'js-array-methods',
        title: '🛠️ Array Methods (map, filter, reduce)',
        level: 'A Bit Harder',
        why: 'You want to change all the toys in your train at once without going one by one.',
        realWorld: 'Filtering out all expensive items from a shopping list.',
        keyPoints: [
          '`filter()` kicks out the toys you hate from the train.',
          '`map()` paints all your toys a new color and gives you a new train.',
          '`reduce()` melts all your toys into one giant mega toy (like adding prices).',
        ],
        explainedCode: `const prices = [10, 50, 100];
const cheapPrices = prices.filter(p => p < 60); // [10, 50]

const doubledPrices = prices.map(p => p * 2); // [20, 100, 200]`,
        walkthrough: [
          'Take an existing array.',
          'Attach `.map` or `.filter` to it.',
          'Provide a tiny rule (function) to apply to every item.',
        ],
        practice: {
          instructions: 'Use `.map()` to multiply every number in `nums` by 10. Print the new array stringified.',
          starterCode: `const nums = [1, 2, 3];

const hugeNums = []; // Replace this with map!

console.log(JSON.stringify(hugeNums));`,
          expectedOutput: '[10,20,30]',
          hint: 'nums.map(n => n * 10)',
          solution: `const nums = [1, 2, 3];\nconst hugeNums = nums.map(n => n * 10);\nconsole.log(JSON.stringify(hugeNums));`
        }
      },
      {
        id: 'js-strings',
        title: '🧵 JavaScript Strings',
        level: 'Super Easy',
        why: 'Words and sentences are just strings of letters tied together.',
        realWorld: 'Showing a welcome message with the user\'s name.',
        keyPoints: [
          'Strings are wrapped in quotes: `"hello"`, `\'hello\'`, or ``hello``.',
          'Backticks `` let you inject variables directly into the string easily (Template Literals!).',
        ],
        explainedCode: `const petName = "Fluffy";
// Using backticks is super clean!
const message = \`My cat is named \${petName}\`;
console.log(message);`,
        walkthrough: [
          'Create a variable with backticks ``.',
          'Write text.',
          'Use `${variable}` to pull a box\'s contents right into the text.',
        ],
        practice: {
          instructions: 'Use backticks `` to print "Hello Batman" using the `hero` variable.',
          starterCode: `const hero = "Batman";

// Use template literals here:
const greeting = "";

console.log(greeting);`,
          expectedOutput: 'Hello Batman',
          hint: '`Hello ${hero}`',
          solution: `const hero = "Batman";\nconst greeting = \`Hello \${hero}\`;\nconsole.log(greeting);`
        }
      },
      {
        id: 'js-string-methods',
        title: '✂️ String Methods',
        level: 'Easy Peasy',
        why: 'You want to yell a word, chop a word in half, or replace bad words with stars.',
        realWorld: 'Converting a whispered username to ALL CAPS to force yell it.',
        keyPoints: [
          '`.toUpperCase()` turns "hi" to "HI".',
          '`.slice()` chops the string.',
          '`.replace()` swaps a word out for another word.',
        ],
        explainedCode: `let dirtyWord = "I hate broccoli";
let cleanWord = dirtyWord.replace("hate", "love");
console.log(cleanWord.toUpperCase()); // "I LOVE BROCCOLI"`,
        walkthrough: [
          'Take a string variable.',
          'Use `.replace(old, new)`.',
          'Watch the word change instantly.',
        ],
        practice: {
          instructions: 'Replace the word "sad" with "happy" in the string, then print it.',
          starterCode: `const mood = "I am very sad today.";

const betterMood = ""; // Modify mood

console.log(betterMood);`,
          expectedOutput: 'happy',
          hint: 'mood.replace("sad", "happy")',
          solution: `const mood = "I am very sad today.";\nconst betterMood = mood.replace("sad", "happy");\nconsole.log(betterMood);`
        }
      },
    ]
  },
  {
    category: "Function & Object",
    lessons: [
      {
        id: 'js-functions',
        title: '🤖 Functions in JavaScript',
        level: 'Easy Peasy',
        why: 'Lazy people love functions. Make a robot do the same boring job 100 times.',
        realWorld: 'A robot that barks like a dog whenever you press a button.',
        keyPoints: [
          'Give your robot a clear name like "makeDogBark".',
          'Give the robot things to work with (inputs/arguments).',
          'Make the robot hand you back the result (`return`).',
        ],
        explainedCode: `function feedTheMonster(burgers) {
  const newWeight = burgers * 2; 
  return newWeight;
}

const finalWeight = feedTheMonster(5);
console.log(finalWeight); // 10`,
        walkthrough: [
          'Write the word `function` and name it.',
          'Give it inputs in `()`.',
          'Write logic inside `{}` and `return` the answer.',
        ],
        practice: {
          instructions: 'Create `function getHealth(bulletsHit)`. It should return `100 - (bulletsHit * 20)`. Try it with 3 bullets.',
          starterCode: `// Write your function here:



console.log("Health left:", getHealth(3));`,
          expectedOutput: '40',
          hint: 'function getHealth(bulletsHit) { return 100 - ... }',
          solution: `function getHealth(bulletsHit) {\n  return 100 - (bulletsHit * 20);\n}\nconsole.log("Health left:", getHealth(3));`
        }
      },
      {
        id: 'js-func-expr',
        title: '🎭 Arrow Functions',
        level: 'A Bit Harder',
        why: 'Old functions take up too much typing space. Arrow functions are the cool shortcut.',
        realWorld: 'Writing tiny, fast functions inside a `.map()` or `.filter()`.',
        keyPoints: [
          'You can save a function inside a variable!',
          'Arrow `=>` replaces the word `function`.',
          'If it is one line, you don\'t even need `{}` or the word `return`.',
        ],
        explainedCode: `// The old boring way
function add1(a, b) { return a + b; }

// The super cool arrow way 🏹
const add2 = (a, b) => a + b;

console.log(add2(10, 5)); // 15`,
        walkthrough: [
          'Create a variable with `const`.',
          'Put `(arguments) =>` after the equals sign.',
          'Write the logic you want to return.',
        ],
        practice: {
          instructions: 'Convert this normal function into a 1-line Arrow function: `function greet(name) { return "Hi " + name; }`',
          starterCode: `const greet = null; // write arrow function here

console.log(greet("Bob"));`,
          expectedOutput: 'Hi Bob',
          hint: 'const greet = (name) => "Hi " + name;',
          solution: `const greet = (name) => "Hi " + name;\nconsole.log(greet("Bob"));`
        }
      },
      {
        id: 'js-func-overload',
        title: '🏋️ Function Default Args',
        level: 'Big Brain',
        why: 'Sometimes you want a function to do different things depending on how many arguments you give it.',
        realWorld: 'A search function that can search by just name, or by name AND city.',
        keyPoints: [
          'JavaScript doesn\'t have true "overloading" like C#.',
          'Use default parameters `function do(a = "default")` to allow missing arguments safely.',
        ],
        explainedCode: `function sayHello(name, greeting = "Hello") {
  // If greeting is missing, it uses "Hello" automatically!
  console.log(greeting + " " + name);
}

sayHello("Batman"); // Hello Batman
sayHello("Joker", "HaHaHa"); // HaHaHa Joker`,
        walkthrough: [
          'Write a function with arguments.',
          'Add `= "something"` next to an argument.',
          'Call the function with or without that argument!',
        ],
        practice: {
          instructions: 'Fix the function so if someone forgets the `title`, it defaults to "Sir".',
          starterCode: `function callMe(name, title) {
  console.log(title + " " + name);
}

callMe("Lancelot"); // Should print "Sir Lancelot"`,
          expectedOutput: 'Sir Lancelot',
          hint: 'Change (name, title) to (name, title = "Sir")',
          solution: `function callMe(name, title = "Sir") {\n  console.log(title + " " + name);\n}\ncallMe("Lancelot");`
        }
      },
      {
        id: 'js-objects',
        title: '🚙 Objects in JavaScript',
        level: 'Easy Peasy',
        why: 'Arrays are just dumb lists. Objects are smart! They have labeled properties (like a car\'s color and speed).',
        realWorld: 'Saving a User\'s profile data: name, age, and profile picture.',
        keyPoints: [
          'Objects use curly braces `{ }`.',
          'They store data in Key-Value pairs (e.g., `color: "red"`).',
          'You can access the data using a dot `.`.',
        ],
        explainedCode: `const userAccount = {
  username: "ninja_guy",
  level: 42,
  isBanned: false
};

console.log("User is level " + userAccount.level);`,
        walkthrough: [
          'Create a variable and open curly braces `{}`.',
          'Add keys (words) and values separated by a colon `:`.',
          'Use `variable.key` to get the value out.',
        ],
        practice: {
          instructions: 'Create a `dog` object with a `name` ("Rex") and `age` (3). Print its name.',
          starterCode: `const dog = {
  // keys go here
};

// console.log it!`,
          expectedOutput: 'Rex',
          hint: 'console.log(dog.name);',
          solution: `const dog = { name: "Rex", age: 3 };\nconsole.log(dog.name);`
        }
      },
      {
        id: 'js-obj-construct',
        title: '🏭 Object Constructors',
        level: 'A Bit Harder',
        why: 'If you need to make 100 User objects, you don\'t want to type `{}` 100 times. You need a factory!',
        realWorld: 'Spawning 50 enemy goblins in a video game.',
        keyPoints: [
          'A constructor is just a blueprint (factory) for making objects.',
          'It is a function that starts with a capital letter.',
          'Use the word `new` to activate the factory.',
        ],
        explainedCode: `function Goblin(name, health) {
  this.name = name;
  this.health = health;
  this.attack = function() {
    console.log(this.name + " hits you!");
  };
}

const g1 = new Goblin("Zog", 50);
g1.attack(); // Zog hits you!`,
        walkthrough: [
          'Create a function starting with a capital letter.',
          'Use `this.property = value` to set up the object.',
          'Use `new Goblin()` to spawn one.',
        ],
        practice: {
          instructions: 'Create a `Sword(damage)` constructor. Make `this.damage = damage`. Create a `new Sword(99)` and print its damage.',
          starterCode: `function Sword(damage) {
  // setup
}

// create and print
`,
          expectedOutput: '99',
          hint: 'const mySw = new Sword(99); console.log(mySw.damage);',
          solution: `function Sword(damage) {\n  this.damage = damage;\n}\nconst coolSw = new Sword(99);\nconsole.log(coolSw.damage);`
        }
      },
    ]
  },
  {
    category: "OOP",
    lessons: [
      {
        id: 'js-oop',
        title: '🏛️ Object Oriented Programming (OOP)',
        level: 'Big Brain',
        why: 'When your code gets massive, you organize everything into isolated structures (Objects) that talk to each other.',
        realWorld: 'Designing an entire system: A "Bank" object talks to "Account" objects which talk to "Transaction" objects.',
        keyPoints: [
          'OOP is a style of coding.',
          'Everything is modeled as real-world objects with properties (data) and methods (actions).',
          'It keeps code neat and reusable.',
        ],
        explainedCode: `// OOP Concept Check
// Instead of loose variables floating around:
// let dogName = "Rex"; let dogAge = 3; function bark() {}

// We bundle it strictly:
const Dog = {
  name: "Rex",
  bark() { console.log(this.name + " says WOOF"); }
};`,
        walkthrough: [
          'Stop using random loose variables.',
          'Group related logic and data into a single object container.',
        ],
        practice: {
          instructions: 'Bundle a `speed` of 100, and a `drive()` function that prints "Vroom at " + this.speed into a `Car` object.',
          starterCode: `const Car = {
  // ...
};

Car.drive();`,
          expectedOutput: 'Vroom at 100',
          hint: 'drive() { console.log("Vroom at " + this.speed); }',
          solution: `const Car = {\n  speed: 100,\n  drive() { console.log("Vroom at " + this.speed); }\n};\nCar.drive();`
        }
      },
      {
        id: 'js-classes',
        title: '🏫 Classes and Objects',
        level: 'Big Brain',
        why: 'Classes are the modern, clean way to build constructors (factories) in JavaScript.',
        realWorld: 'Defining what every standard User profile MUST have when they sign up.',
        keyPoints: [
          'A `class` is exactly the same as a Constructor function, just prettier to look at.',
          'It has a special `constructor()` block inside it.',
          'You build them with the `new` keyword.',
        ],
        explainedCode: `class Car {
  constructor(brand) {
    this.brand = brand;
  }
  honk() {
    console.log(this.brand + " goes BEEP!");
  }
}

const myCar = new Car("Ford");
myCar.honk();`,
        walkthrough: [
          'Write the word `class` and the name.',
          'Write exactly `constructor() {}` inside to handle the setup.',
          'Create normal functions underneath it for actions.',
        ],
        practice: {
          instructions: 'Write a `class Alien`. Give it a `constructor(planet)` that saves `this.planet`. Create a new Alien from "Mars" and log it.',
          starterCode: `class Alien {
  // ...
}

`,
          expectedOutput: 'Mars',
          hint: 'const bob = new Alien("Mars"); console.log(bob.planet);',
          solution: `class Alien {\n  constructor(planet) {\n    this.planet = planet;\n  }\n}\nconst zorb = new Alien("Mars");\nconsole.log(zorb.planet);`
        }
      },
      {
        id: 'js-modifiers',
        title: '🛡️ Access Modifiers (Private)',
        level: 'Ninja level',
        why: 'You don\'t want other programmers messing with your object\'s internal sensitive data directly.',
        realWorld: 'A bank account where no one can manually do `account.balance = 1000000`.',
        keyPoints: [
          'In older JS, we just put an underscore `_balance` and hoped people wouldn\'t touch it.',
          'In modern JS, putting a `#` makes it STRICTLY private.',
          'Only the class itself can see `#` variables.',
        ],
        explainedCode: `class BankAccount {
  #money = 0; // The # makes it super secret!
  
  deposit(amount) {
    this.#money += amount; // We can touch it from inside
  }
}

const myBank = new BankAccount();
// myBank.#money = 99999; // CRASH! You are arrested by JS police!`,
        walkthrough: [
          'Inside a class, name a variable starting with `#`.',
          'Create a public function that interacts with the `#` variable.',
          'Try to touch the `#` variable from outside to watch JS block you.',
        ],
        practice: {
          instructions: 'Create a class `Vault` with a private `#password`. Add a `checkPass()` method that returns `this.#password`. Log checking the pass.',
          starterCode: `class Vault {
  #password = "1234";
  
  // write checkPass
}

const v = new Vault();
// console.log(v.checkPass())`,
          expectedOutput: '1234',
          hint: 'checkPass() { return this.#password; }',
          solution: `class Vault {\n  #password = "1234";\n  checkPass() {\n    return this.#password;\n  }\n}\nconst v = new Vault();\nconsole.log(v.checkPass());`
        }
      },
      {
        id: 'js-constructor-method',
        title: '👷 Constructor Method',
        level: 'A Bit Harder',
        why: 'When you build a house, the builders need instructions the moment they start. That\'s what a constructor does.',
        realWorld: 'Setting a player\'s health to 100 the exact instant the game starts.',
        keyPoints: [
          '`constructor()` is a special method inside a class.',
          'It runs AUTOMATICALLY the moment you type `new ClassName()`.',
          'It is used to catch arguments and setup initial state.',
        ],
        explainedCode: `class Hero {
  // This runs instantly on creation!
  constructor(heroName) {
    console.log("A hero is born!");
    this.name = heroName;
    this.hp = 100;
  }
}

const batman = new Hero("Batman"); // Console prints: A hero is born!`,
        walkthrough: [
          'Open a class.',
          'Write `constructor(args) { ... }`.',
          'Instantiate the class to see the constructor run immediately.',
        ],
        practice: {
          instructions: 'Inside `class Timer`, write a constructor that instantly console logs "Started!". Create a new Timer.',
          starterCode: `class Timer {
  // add a constructor here
}

// create one`,
          expectedOutput: 'Started!',
          hint: 'constructor() { console.log("Started!"); }',
          solution: `class Timer {\n  constructor() {\n    console.log("Started!");\n  }\n}\nnew Timer();`
        }
      },
    ]
  },
  {
    category: "Asynchronous JavaScript",
    lessons: [
      {
        id: 'js-async',
        title: '⏱️ Asynchronous JavaScript',
        level: 'Big Brain',
        why: 'JavaScript can only do ONE thing at a time. If it waits 10 seconds for a large image to load, the whole website freezes unless it works "Asynchronously".',
        realWorld: 'A chef putting the turkey in the oven, and then making salad while waiting, instead of staring at the oven.',
        keyPoints: [
          'Synchronous means step-by-step blocking.',
          'Asynchronous means starting a long task and moving on to other tasks while waiting.',
          'Timers (`setTimeout`) and Internet Requests (`fetch`) are inherently async.',
        ],
        explainedCode: `console.log("1. I chop onions.");
setTimeout(() => {
  console.log("3. The turkey is done in the oven!");
}, 2000); // Wait 2 seconds
console.log("2. I make salad."); // This prints BEFORE the turkey!`,
        walkthrough: [
          'Write a fast synchronous log.',
          'Start a slow asynchronous timer.',
          'Write another fast synchronous log and watch it jump the line!',
        ],
        practice: {
          instructions: 'Use `setTimeout` to print "Hello from the future" after waiting a tiny bit (1 millisecond). Print "Fast" synchronously.',
          starterCode: `setTimeout(() => {
  // ...
}, 1);

console.log("Fast");`,
          expectedOutput: 'Fast\nHello from the future',
          hint: 'setTimeout is async, so "Fast" will always print first!',
          solution: `setTimeout(() => {\n  console.log("Hello from the future");\n}, 1);\nconsole.log("Fast");`
        }
      },
      {
        id: 'js-callbacks',
        title: '☎️ Callbacks',
        level: 'Big Brain',
        why: 'When an async task finishes, it needs a way to "Call you back" to tell you it is done.',
        realWorld: 'Giving your phone number to a restaurant so they call you when your table is ready.',
        keyPoints: [
          'A callback is literally just a function you pass into another function.',
          'The second function promises to execute (call back) your function when it finishes its job.',
          'Too many callbacks creates "Callback Hell".',
        ],
        explainedCode: `function downloadFile(callback) {
  console.log("Downloading huge file...");
  setTimeout(() => {
    callback("Minecraft.exe"); // Execute the function passed to us
  }, 2000);
}

downloadFile((fileName) => {
  console.log("Yay! Finished " + fileName);
});`,
        walkthrough: [
          'Create a function that takes a `callback` parameter.',
          'Inside that function, run `callback()` when the async work completes.',
          'When using the function, pass an arrow function into it.',
        ],
        practice: {
          instructions: 'Create `function boilWater(callback)`. Have it instantly run `callback()`. Use it and print "Water is hot!".',
          starterCode: `function boilWater(callback) {
  // call it immediately
}

// use the function
`,
          expectedOutput: 'Water is hot!',
          hint: 'boilWater(() => console.log("Water is hot!"));',
          solution: `function boilWater(callback) {\n  callback();\n}\nboilWater(() => console.log("Water is hot!"));`
        }
      },
      {
        id: 'js-promises',
        title: '🤝 JavaScript Promises',
        level: 'Ninja level',
        why: 'Callbacks got too messy (Callback Hell). Promises are the modern receipt system for waiting on things.',
        realWorld: 'Ordering a burger at McDonald\'s. You get a receipt (Promise) with a number. Later, they call the number and give you the burger (Resolved).',
        keyPoints: [
          'A Promise starts "Pending".',
          'It can either "Resolve" (Success!) or "Reject" (Error/Burned burger).',
          'You attach `.then()` to catch the success, and `.catch()` to catch errors.',
        ],
        explainedCode: `const getBurger = new Promise((resolve, reject) => {
  const burgerBurned = false;
  
  if (burgerBurned) reject("Ew, burned!");
  else resolve("Delicious Cheeseburger");
});

getBurger
  .then(food => console.log("Eating " + food))
  .catch(err => console.log("Complaining: " + err));`,
        walkthrough: [
          'Create `new Promise((resolve, reject) => ...)`.',
          'Call `resolve()` when successful.',
          'Call `getBurger.then()` to handle the resolved data.',
        ],
        practice: {
          instructions: 'Create a Promise that immediately calls `resolve("Gold!")`. Then catch the result using `.then(res => console.log(res))`.',
          starterCode: `const p = new Promise((resolve) => {
  // resolve something
});

// hook up .then()
`,
          expectedOutput: 'Gold!',
          hint: 'p.then(res => console.log(res));',
          solution: `const p = new Promise(resolve => resolve("Gold!"));\np.then(res => console.log(res));`
        }
      },
      {
        id: 'js-eventloop',
        title: '🎢 The Event Loop',
        level: 'Guru level',
        why: 'To understand HOW JavaScript can do Asynchronous things when it only has ONE brain (single-threaded).',
        realWorld: 'A theme park line. Normal people go in the fast line, web requests get sent to the waiting area, and jump to the back of the normal line when ready.',
        keyPoints: [
          'The "Call Stack" executes fast code instantly.',
          'The "Web APIs" handle the slow waiting (timers, fetch).',
          'The "Event Queue" holds the finished slow stuff.',
          'The "Event Loop" constantly grabs things from the Queue and pushes them to the Stack if it\'s empty.',
        ],
        explainedCode: `// Event Loop trick question! What prints first?
console.log("A");
setTimeout(() => console.log("B"), 0); // 0 seconds delay!
console.log("C");

// Answer: A, C, then B. 
// Even with 0 delay, setTimeout was banished to the Queue!`,
        walkthrough: [
          'Understand that `setTimeout` always gets sent out of the main brain.',
          'The main brain finishes exactly what it is doing first.',
          'Then it checks the queue for returning tasks.',
        ],
        practice: {
          instructions: 'Prove you understand the loop. Print "1". Then a timeout for "3". Then print "2".',
          starterCode: `// Print 1

// Timeout 3

// Print 2
`,
          expectedOutput: '1\n2\n3',
          hint: 'Sync code runs first, async runs last!',
          solution: `console.log("1");\nsetTimeout(() => console.log("3"), 0);\nconsole.log("2");`
        }
      },
      {
        id: 'js-asyncawait',
        title: '✨ Async and Await',
        level: 'Ninja level',
        why: '`.then()` chains get messy. `async/await` makes Asynchronous code look like clean, normal line-by-line code.',
        realWorld: 'Telling a robot block of code to literally pause execution until the Netflix movie downloads.',
        keyPoints: [
          'Put `async` before a function so it can use magic.',
          'Put `await` before a Promise to stop the function there until it finishes.',
          'It is just "syntactic sugar" (a fake wrapper) over Promises to make them look prettier.',
        ],
        explainedCode: `async function grabData() {
  console.log("1. Calling server...");
  
  // The function literally freezes here until fetch finishes!
  const response = await fetch("https://api.github.com/users/octocat");
  const data = await response.json();
  
  console.log("2. Got data for " + data.name);
}

grabData();`,
        walkthrough: [
          'Add `async` to a function.',
          'Put `await` next to a Promise or fetch request.',
          'Read the code beautifully from top to bottom!',
        ],
        practice: {
          instructions: 'Make a function `async run()`. Inside, `await` a `Promise.resolve("Done")` and log the result to the console.',
          starterCode: `// Write async function run()

// run()`,
          expectedOutput: 'Done',
          hint: 'const res = await Promise.resolve("Done");',
          solution: `async function run() {\n  const res = await Promise.resolve("Done");\n  console.log(res);\n}\nrun();`
        }
      },
    ]
  },
  {
    category: "Exception Handling",
    lessons: [
      {
        id: 'js-errors',
        title: '💥 Errors and Exceptions',
        level: 'Easy Peasy',
        why: 'Code breaks. Servers go down. Internet dies. If you don\'t handle it, your website goes completely blank.',
        realWorld: 'A user types "apple" instead of an age. The PC panics.',
        keyPoints: [
          'An "Exception" is a fancy word for "Crash".',
          'JavaScript stops dead in its tracks if it hits an unhandled error.',
          'You must anticipate things failing.',
        ],
        explainedCode: `const myBox = null;
// myBox.open(); // This would crash the whole app! Uncaught TypeError!

console.log("Code after the crash never runs.");`,
        walkthrough: [
          'Acknowledge that external data is dangerous.',
          'Prepare to wrap dangerous things in safety nets (try/catch).',
        ],
        practice: {
          instructions: 'Crash the program on purpose by dividing by a variable that does not exist. Then comment it out so it runs.',
          starterCode: `// Delete the "//" to watch it break, then put it back to pass the test!
// const result = 100 / definitelyDoesNotExist; 

console.log("Survived!");`,
          expectedOutput: 'Survived!',
          hint: 'Just ensure the program survives!',
          solution: `// const result = 100 / definitelyDoesNotExist;\nconsole.log("Survived!");`
        }
      },
      {
        id: 'js-trycatch',
        title: '🛟 Try and Catch',
        level: 'A Bit Harder',
        why: 'The safety net. You try a dangerous stunt, and if you fall, the catch block catches you so the app survives.',
        realWorld: 'Trying to load a corrupted save file in a game, but catching the error to load a new game instead.',
        keyPoints: [
          '`try { }` wraps the dangerous code.',
          '`catch (error) { }` runs ONLY if the try block explodes.',
          '`finally { }` runs at the end no matter what happens (optional).',
        ],
        explainedCode: `try {
  console.log("Trying dangerous stunt...");
  fakeFunctionThatDoesNotExist(); // BOOM!
  console.log("This line NEVER runs!");
} catch (err) {
  console.log("Caught you! The error was: " + err.message);
}

console.log("The app is still alive! Yay!");`,
        walkthrough: [
          'Wrap a risky `JSON.parse` or API call in a `try` block.',
          'Add a `catch (err)` block right underneath to show a nice UI error to the user if it breaks.',
        ],
        practice: {
          instructions: 'Write a `try { boom() } catch(err) { console.log("Saved") }`.',
          starterCode: `// Wrap boom() in safety!
boom();
`,
          expectedOutput: 'Saved',
          hint: 'try { boom() } catch(err) { ... }',
          solution: `try {\n  boom();\n} catch(err) {\n  console.log("Saved");\n}`
        }
      },
      {
        id: 'js-customerr',
        title: '🚧 Custom Errors (Throw)',
        level: 'Big Brain',
        why: 'Sometimes JS thinks the code is fine, but business logic says NO. You need to manually cause a crash.',
        realWorld: 'A user tries to withdraw $500, but their balance is $10. JS can do math, but the bank throws an error!',
        keyPoints: [
          '`throw` is how you manually detonate a bomb (an Error).',
          '`new Error("message")` creates the bomb payload.',
          'You throw errors so the parent `catch` block can deal with them.',
        ],
        explainedCode: `function withdraw(money) {
  if (money > 100) {
    throw new Error("You are too poor for this!"); // BOOM!
  }
  return "Here is your cash.";
}

try {
  withdraw(500); 
} catch (err) {
  console.log("Bank rejected you: " + err.message);
}`,
        walkthrough: [
          'Check for a bad business condition (like invalid password).',
          'Use `throw new Error("msg")`.',
          'Let the outer `try/catch` handle your custom grenade.',
        ],
        practice: {
          instructions: 'If `age` is less than 18, use `throw new Error("Too young!")` inside a try block, and catch it.',
          starterCode: `const age = 15;
try {
  // if < 18, throw
} catch(err) {
  console.log(err.message);
}`,
          expectedOutput: 'Too young!',
          hint: 'if (age < 18) throw new Error("Too young!");',
          solution: `const age = 15;\ntry {\n  if (age < 18) throw new Error("Too young!");\n} catch(err) {\n  console.log(err.message);\n}`
        }
      },
      {
        id: 'js-typeerror',
        title: '💀 TypeError',
        level: 'A Bit Harder',
        why: 'You will see TypeError 1,000,000 times in your career. Better learn what it means.',
        realWorld: 'Trying to use array `.map()` on a string, or accessing `.name` on `null`.',
        keyPoints: [
          'TypeError means "You tried to do a specific action to a box, but the toy in the box does not support that action".',
          'Example: Calling `sort()` on a number, or `.toUpperCase()` on null.',
        ],
        explainedCode: `const myNumber = 55;
try {
  // Numbers don't have a map function!
  myNumber.map(n => n * 2); 
} catch(err) {
  console.log(err.name); // Prints: TypeError
}`,
        walkthrough: [
          'Trigger a TypeError by doing something impossible.',
          'Read the red text in the console carefully.',
          'Fix it by ensuring the variable is the DataType you thought it was.',
        ],
        practice: {
          instructions: 'Purposely trigger a TypeError by using `.toUpperCase()` on a number! Catch it and print `err.name`.',
          starterCode: `const num = 10;
try {
  // do something dumb!
} catch(err) {
  console.log(err.name);
}`,
          expectedOutput: 'TypeError',
          hint: 'num.toUpperCase()',
          solution: `const num = 10;\ntry {\n  num.toUpperCase();\n} catch(err) {\n  console.log(err.name);\n}`
        }
      },
    ]
  },
  {
    category: "DOM",
    lessons: [
      {
        id: 'js-dom',
        title: '🌳 HTML DOM',
        level: 'A Bit Harder',
        why: 'JavaScript is useless in a browser if it can\'t talk to the HTML. The DOM is the bridge.',
        realWorld: 'The DOM is literally the visual tree of boxes (divs) you see on screen.',
        keyPoints: [
          'DOM stands for Document Object Model.',
          'The browser reads your ugly HTML text and creates a giant interactive JS Object out of it.',
          'That giant object is called `document`.',
        ],
        explainedCode: `// Talk to the document!
console.log(document.title); // Prints the tab name
document.body.style.backgroundColor = "yellow"; // Boom, page flips yellow!`,
        walkthrough: [
          'Type `document` in the console.',
          'Explore its properties.',
          'Realize that changing `document` actually updates the screen visually.',
        ],
        practice: {
          instructions: 'Use `document.createElement("div")` to make a fake div, then print its nodeName.',
          starterCode: `// Make a div!

`,
          expectedOutput: 'DIV',
          hint: 'const d = document.createElement("div"); console.log(d.nodeName);',
          solution: `const d = document.createElement("div");\nconsole.log(d.nodeName);`
        }
      },
      {
        id: 'js-dom-select',
        title: '🎯 Selecting Elements',
        level: 'A Bit Harder',
        why: 'Before you can change a button to red, you have to FIND the button in the giant document.',
        realWorld: 'Googling someone\'s name to find their specific profile.',
        keyPoints: [
          '`document.getElementById("my-id")` finds ONE thing very fast.',
          '`document.querySelector(".my-class")` finds the FIRST thing that matches CSS rules.',
          '`document.querySelectorAll()` grabs a list of EVERYTHING that matches.',
        ],
        explainedCode: `// Assuming <h1 id="main-title">Hello</h1> exists

const title = document.querySelector("#main-title");
title.innerText = "I have been HACKED by JS!";`,
        walkthrough: [
          'Put an `id="test"` on an HTML div.',
          'Use `querySelector("#test")` to grab it and save it to a variable.',
          'Change its `.innerText`.',
        ],
        practice: {
          instructions: 'Since Sandbox doesn\'t have an HTML file attached, write exactly `console.log(typeof document.querySelector)` to prove it exists.',
          starterCode: `// Check the type!

`,
          expectedOutput: 'function',
          hint: 'console.log(typeof document.querySelector);',
          solution: `console.log(typeof document.querySelector);`
        }
      },
      {
        id: 'js-events',
        title: '🖱️ Event Listeners',
        level: 'Big Brain',
        why: 'The page needs to wait for the user to DO something (click, scroll, type) before reacting.',
        realWorld: 'A mouse-trap sitting completely still until a mouse touches it. SNAP!',
        keyPoints: [
          'Use `element.addEventListener("action", callbackFunction)`.',
          'Common actions: `"click"`, `"mouseenter"`, `"keydown"`.',
          'The function you pass only fires WHEN the action happens.',
        ],
        explainedCode: `const btn = document.querySelector(".my-button");

btn.addEventListener("click", () => {
  console.log("Ouch! You clicked me!");
});`,
        walkthrough: [
          'Select an element from the DOM.',
          'Call `addEventListener` on it.',
          'Tell it what event to listen for ("click") and what function to run.',
        ],
        practice: {
          instructions: 'Fake it! Write a custom `document.addEventListener("boom", () => console.log("Exploded"))`. Then `document.dispatchEvent(new Event("boom"))`',
          starterCode: `// Write listener

// Dispatch it!
`,
          expectedOutput: 'Exploded',
          hint: 'document.addEventListener("boom", ...) ; document.dispatchEvent(new Event("boom"))',
          solution: `document.addEventListener("boom", () => console.log("Exploded"));\ndocument.dispatchEvent(new Event("boom"));`
        }
      },
      {
        id: 'js-customevent',
        title: '📢 Custom Events',
        level: 'Ninja level',
        why: 'Browser clicks are boring. What if you want to trigger a totally made-up event like "userAtePizza"?',
        realWorld: 'A shopping cart component firing a "cartUpdated" custom event when an item drops in.',
        keyPoints: [
          'Use `new CustomEvent("eventName", { detail })` to create it.',
          'Use `element.dispatchEvent(event)` to shout it out to the world.',
          'Listen for it normally using `addEventListener`.',
        ],
        explainedCode: `// Megaphone!
const pizzaEvent = new CustomEvent("pizzaTime", { detail: { slices: 4 } });

document.addEventListener("pizzaTime", (e) => {
  console.log("Eating " + e.detail.slices + " slices!");
});
document.dispatchEvent(pizzaEvent);`,
        walkthrough: [
          'Create a new CustomEvent passing the string and data detail.',
          'Listen for it.',
          'Dispatch it physically!',
        ],
        practice: {
          instructions: 'Fire a `new CustomEvent("magic", { detail: "🪄" })`. Listeners will catch it.',
          starterCode: `document.addEventListener("magic", (e) => console.log(e.detail));

// Dispatch the magic custom event!
`,
          expectedOutput: '🪄',
          hint: 'document.dispatchEvent(new CustomEvent("magic", { detail: "🪄" }));',
          solution: `document.addEventListener("magic", (e) => console.log(e.detail));\ndocument.dispatchEvent(new CustomEvent("magic", { detail: "🪄" }));`
        }
      },
    ]
  },
  {
    category: "Advanced Topics",
    lessons: [
      {
        id: 'js-closure',
        title: '🎒 Closure in JavaScript',
        level: 'Ninja level',
        why: 'Sometimes a function needs a secret backpack to remember things securely.',
        realWorld: 'A bank app keeping your account balance completely hidden from other code.',
        keyPoints: [
          'A closure is when a function remembers the variables around it, even after it finishes running!',
          'It is perfect for hiding secrets.',
          'React Hooks (like useState) use closures under the hood!',
        ],
        explainedCode: `function createSecretCounter() {
  let secretCount = 0; // Hiding in the backpack
  return function() {
    secretCount++;
    console.log("Count is now: " + secretCount);
  };
}

const clickIt = createSecretCounter();
clickIt(); // Count is now: 1
clickIt(); // Count is now: 2`,
        walkthrough: [
          'Make an outer function that has a variable.',
          'Return an inner function that uses that variable.',
          'The inner function remembers the variable forever in its secret backpack!',
        ],
        practice: {
          instructions: 'Fill in the `counter` function to return an inner function that logs the `count` var.',
          starterCode: `function bag() {
  let item = "Sword";
  // return an inner function that logs the item
}

const lookInside = bag();
// run lookInside!`,
          expectedOutput: 'Sword',
          hint: 'return function() { console.log(item) }; lookInside();',
          solution: `function bag() {\n  let item = "Sword";\n  return () => console.log(item);\n}\nconst lookInside = bag();\nlookInside();`
        }
      },
      {
        id: 'js-hoisting',
        title: '🏗️ Hoisting',
        level: 'Big Brain',
        why: 'Sometimes you can call a function BEFORE you even wrote it in the file. Wait, what?',
        realWorld: 'JS runs a quick scan of the whole file and "hoists" (lifts) functions to the absolute top of the file invisibly.',
        keyPoints: [
          '`function dummy() {}` gets hoisted. You can call it anywhere.',
          '`let` and `const` DO NOT get hoisted. You must define them before using them (which is safer!).',
        ],
        explainedCode: `// This actually works! Because JS hoisted the function.
sayHello();

function sayHello() {
  console.log("How did I run first? HOISTING MAGIC!");
}

// But this crashes:
// console.log(myName); // ERROR!
// const myName = "Batman";`,
        walkthrough: [
          'Write a function at the bottom of the file.',
          'Call it at the top of the file.',
          'Realize that `let` and `const` prevent this chaos, which is a good thing.',
        ],
        practice: {
          instructions: 'Call `floatUp()` at the VERY TOP of the box, before defining it as `function floatUp() { console.log("Float!") }`.',
          starterCode: `// call here!


// define here!
`,
          expectedOutput: 'Float!',
          hint: 'floatUp(); function floatUp() { console.log("Float!"); }',
          solution: `floatUp();\nfunction floatUp() { console.log("Float!"); }`
        }
      },
      {
        id: 'js-scope',
        title: '🔭 Scope of Variables',
        level: 'A Bit Harder',
        why: 'Boxes (variables) created inside a room (function) cannot be seen by people standing outside the house.',
        realWorld: 'Your password variable inside login() cannot be read by the cart() function.',
        keyPoints: [
          'Global Scope: A variable at the top level. Everyone can see it.',
          'Block/Function Scope: A variable inside `{ }` or a function. It is invisible from the outside!',
        ],
        explainedCode: `const earthName = "Earth"; // Global! Everyone sees this.

function house() {
  const secretSafe = "Diamond"; // Local scope
  console.log(earthName); // Works!
}

house();
// console.log(secretSafe); // ERROR! The safe is invisible here.`,
        walkthrough: [
          'Create a global variable.',
          'Create a variable inside a function.',
          'Try logging both from outside the function and watch one crash.',
        ],
        practice: {
          instructions: 'Try to read `local` from outside its scope. Watch it crash, then fix it by wrapping the log in a try/catch and printing "Hidden".',
          starterCode: `function map() {
  const local = "Treasure";
}

// try to console.log(local) inside a try block
`,
          expectedOutput: 'Hidden',
          hint: 'try { console.log(local) } catch { console.log("Hidden") }',
          solution: `function map() {\n  const local = "Treasure";\n}\ntry {\n  console.log(local);\n} catch(err) {\n  console.log("Hidden");\n}`
        }
      },
      {
        id: 'js-higherorder',
        title: '👑 Higher Order Functions',
        level: 'Guru level',
        why: 'In JS, functions are just data. You can pass a function into another function, or return a function from a function!',
        realWorld: 'The `.map()` array tool! You literally pass an arrow function INSIDE the map function.',
        keyPoints: [
          'Any function that takes another function as an argument, or returns a function, is a Higher Order Function.',
          'It sounds scary but you use it every day (`.map`, `.filter`, `setTimeout`).',
        ],
        explainedCode: `// doMath is a Higher Order Function! it takes "operation"
function doMath(a, b, operation) {
  return operation(a, b);
}

const multiplyFunction = (x, y) => x * y;

// Pass the function in!
console.log(doMath(5, 5, multiplyFunction)); // 25!`,
        walkthrough: [
          'Understand that functions can be passed like normal variables.',
          'Write a function that accepts an argument called `callback`.',
          'Execute `callback()` inside the function.',
        ],
        practice: {
          instructions: 'Create `runTwice(fn) { fn(); fn(); }`. Pass an arrow function into it that prints "Run!".',
          starterCode: `// Write runTwice


// Call it
`,
          expectedOutput: 'Run!\nRun!',
          hint: 'function runTwice(fn) { fn(); fn(); } runTwice(() => console.log("Run!"));',
          solution: `function runTwice(fn) { fn(); fn(); }\nrunTwice(() => console.log("Run!"));`
        }
      },
      {
        id: 'js-debugging',
        title: '🐛 Debugging',
        level: 'Easy Peasy',
        why: 'Because 90% of your job is figuring out why your code doesn\'t work.',
        realWorld: 'Looking for a needle in a haystack made of text.',
        keyPoints: [
          '`console.log()` is your best friend. Put it everywhere to see what variables hold.',
          'The Browser "DevTools" (F12) shows the Console and Network tabs.',
          'Writing `debugger;` in your code physically freezes the browser so you can inspect memory!',
        ],
        explainedCode: `function trickyMath(a) {
  const result = a * 2;
  console.log("The result is currently: ", result); // Step 1 check
  
  // debugger; // Uncomment this to freeze the browser exactly here!
  
  return result + NaN; // Oh no, a bug!
}`,
        walkthrough: [
          'Open Chrome DevTools (F12 or Right Click -> Inspect).',
          'Check the "Console" tab for angry red text.',
          'Sprinkle `console.log("I am here", variable)` to trace execution.',
        ],
        practice: {
          instructions: 'There is a bug. Remove `buggyText` so the log prints exactly "Clean".',
          starterCode: `const text = "Clean" + buggyText;
console.log(text);`,
          expectedOutput: 'Clean',
          hint: 'Just erase the "+ buggyText" part.',
          solution: `const text = "Clean";\nconsole.log(text);`
        }
      },
    ]
  }
];
