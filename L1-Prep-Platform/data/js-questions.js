// JavaScript, jQuery & Bootstrap Questions
const jsQuestions = [
  {
    question: "What kind of language is JavaScript?",
    options: ["Object Oriented", "Assembly Language", "Static", "Object-Based"],
    correct: 3,
    explanation: "JavaScript is an Object-Based language, not a pure Object-Oriented language. It supports objects but doesn't have true class-based inheritance (in ES5). It uses prototype-based inheritance. ES6 added class syntax but it's syntactic sugar over prototypes.",
    whyWrong: ["Object Oriented implies class-based inheritance — JS uses prototype-based.", "Assembly Language is low-level machine code.", "Static languages require type declarations — JS is dynamic."],
    tip: "JavaScript = Object-Based (prototype-based). Java/C# = Object-Oriented (class-based). JS ES6 added class syntax but it's still prototype-based underneath."
  },
  {
    question: "State True or False: In JavaScript, all variables are of object type.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. In JavaScript, all variables are ultimately objects or can be treated as objects. Primitive types (string, number, boolean) have wrapper objects (String, Number, Boolean). Even functions are objects in JavaScript.",
    whyWrong: ["FALSE is incorrect — JavaScript treats everything as an object."],
    tip: "JS data types: string, number, boolean, null, undefined, symbol, bigint (primitives) + object. Primitives auto-box to objects when methods are called."
  },
  {
    question: "In JavaScript, which looping structure is NOT available?",
    options: ["while", "do-while", "for", "foreach"],
    correct: 3,
    explanation: "JavaScript does NOT have a 'foreach' loop keyword. JavaScript has: for, while, do-while, for...in (object properties), for...of (iterables). The Array.forEach() is a method, not a loop keyword.",
    whyWrong: ["while IS available in JavaScript.", "do-while IS available in JavaScript.", "for IS available in JavaScript."],
    tip: "JS loops: for, while, do-while, for...in, for...of. No 'foreach' keyword! Array.forEach() is a method, not a loop."
  },
  {
    question: "The JavaScript programming language offers _______ programming principles.",
    options: ["Imperative/Functional", "Procedural", "Object Oriented", "All of the above"],
    correct: 3,
    explanation: "JavaScript is a multi-paradigm language supporting: imperative (step-by-step), functional (functions as first-class citizens, closures), and object-oriented (prototype-based objects) programming principles.",
    whyWrong: ["Imperative/Functional alone is incomplete.", "Procedural alone is incomplete.", "Object Oriented alone is incomplete."],
    tip: "JavaScript is multi-paradigm: imperative, functional, AND object-oriented. All of the above is correct."
  },
  {
    question: "In JavaScript, 'NaN' stands for what?",
    options: ["Number and Null", "None and None", "Not adjustable Number", "Not a Number"],
    correct: 3,
    explanation: "NaN stands for 'Not a Number'. It is returned when a mathematical operation fails or when a value cannot be converted to a number. Example: parseInt('abc') returns NaN. typeof NaN === 'number' (paradoxically).",
    whyWrong: ["Number and Null is incorrect.", "None and None is incorrect.", "Not adjustable Number is incorrect."],
    tip: "NaN = Not a Number. Check with isNaN(value). typeof NaN === 'number' (quirk!). NaN !== NaN (NaN is not equal to itself)."
  },
  {
    question: "Which of the following statements about JavaScript is INACCURATE?",
    options: ["It's a poorly typed language", "Lower the number of lines of code", "It can't change the page dynamically", "None of the above"],
    correct: 2,
    explanation: "The INACCURATE statement is 'It can't change the page dynamically'. JavaScript CAN and DOES change pages dynamically — that's its primary purpose (DOM manipulation). JavaScript is loosely typed and can reduce code lines.",
    whyWrong: ["JavaScript IS loosely/poorly typed — variables can change type.", "JavaScript CAN reduce lines of code with concise syntax.", "Option C is the inaccurate statement."],
    tip: "JavaScript IS dynamic — it can change HTML, CSS, and DOM at runtime. That's the whole point of client-side scripting!"
  },
  {
    question: "State True or False: The term 'undefined value' in JavaScript refers to a variable that doesn't exist or hasn't been assigned a value.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. In JavaScript, 'undefined' means a variable has been declared but not assigned a value, or a property doesn't exist on an object. It's different from null (explicitly set to no value).",
    whyWrong: ["FALSE is incorrect — the definition is accurate."],
    tip: "undefined = declared but not assigned. null = explicitly set to no value. typeof undefined === 'undefined'. typeof null === 'object' (JS quirk)."
  },
  {
    question: "What is true about the toLocaleString() method in JavaScript?",
    options: ["Returns local time in string format", "Returns a localised object representation", "Returns a localized string representation of the object", "Returns a parsed string"],
    correct: 2,
    explanation: "toLocaleString() returns a string representation of the object formatted according to the locale (language/region settings). For numbers it formats with locale-specific separators. For dates it formats in locale-specific date format.",
    whyWrong: ["toLocaleString() doesn't specifically return local time — that's toLocaleTimeString().", "It returns a string, not an object.", "It doesn't parse — it converts to string."],
    tip: "toLocaleString() = locale-aware string conversion. (1234567).toLocaleString() might return '1,234,567' in US locale."
  },
  {
    question: "The term _______ refers to a collection of unordered properties with a name and a value in JavaScript.",
    options: ["Object", "String", "Array", "HashTable"],
    correct: 0,
    explanation: "An Object in JavaScript is a collection of unordered key-value pairs (properties). Each property has a name (key) and a value. Example: { name: 'John', age: 30 }.",
    whyWrong: ["String is a sequence of characters, not key-value pairs.", "Array is an ordered collection with numeric indices.", "HashTable is a data structure concept, not a JavaScript type."],
    tip: "JS Object = unordered key-value pairs. Array = ordered indexed collection. Map = ordered key-value pairs (ES6)."
  },
  {
    question: "To set the URL, which Window property do we use in JavaScript?",
    options: ["URI", "Navigation", "Location", "Redirect"],
    correct: 2,
    explanation: "window.location is the property used to get or set the current URL. window.location.href gets/sets the full URL. window.location.assign(url) navigates to a new URL.",
    whyWrong: ["window.URI does not exist.", "window.Navigation does not exist.", "window.Redirect does not exist."],
    tip: "window.location.href = get/set URL. window.location.reload() = refresh. window.location.assign(url) = navigate. window.location.replace(url) = navigate without history."
  },
  {
    question: "If variable names are identical, which one takes precedence?",
    options: ["Global variable", "Local variable", "Throws exception 'Can't create variable with same name'", "None of the above"],
    correct: 1,
    explanation: "Local variable takes precedence over global variable when they have the same name. This is called variable shadowing. The local variable 'shadows' the global one within its scope.",
    whyWrong: ["Global variable does NOT take precedence — local scope wins.", "No exception is thrown — JavaScript allows same-named variables in different scopes.", "Local variable is the correct answer."],
    tip: "Variable scope: local > global. Local variable shadows global. Use window.varName to explicitly access global variable."
  },
  {
    question: "What will be used to invoke a function definition expression in JavaScript?",
    options: ["Function declaration", "Function literal", "Function calling", "Function prototype"],
    correct: 0,
    explanation: "A function definition expression (function expression) is invoked using a function declaration or by calling the variable that holds it. The term 'function declaration' refers to the named function syntax used to invoke expressions.",
    whyWrong: ["Function literal is another name for function expression — not the invocation method.", "Function calling is the act, not the mechanism.", "Function prototype is for inheritance, not invocation."],
    tip: "Function declaration: function foo() {}. Function expression: var foo = function() {}. Both are called the same way: foo()."
  },
  {
    question: "Which JavaScript operator determines whether a particular property exists in an object?",
    options: ["Exists", "Contains", "WithIn", "in"],
    correct: 3,
    explanation: "The 'in' operator checks if a property exists in an object or its prototype chain. Example: 'name' in person returns true if person has a 'name' property.",
    whyWrong: ["'Exists' is not a JavaScript operator.", "'Contains' is not a JavaScript operator.", "'WithIn' is not a JavaScript operator."],
    tip: "JS operators: 'in' (property exists), 'instanceof' (object type), 'typeof' (data type), 'delete' (remove property)."
  },
  {
    question: "When the operator's value is NULL, the typeof returned by the unary operator is _______",
    options: ["undefined", "object", "boolean", "string"],
    correct: 1,
    explanation: "typeof null === 'object' is a well-known JavaScript quirk/bug. It was introduced in the first version of JavaScript and kept for backward compatibility. null is NOT actually an object, but typeof returns 'object'.",
    whyWrong: ["typeof null is NOT 'undefined' — undefined has its own typeof.", "typeof null is NOT 'boolean'.", "typeof null is NOT 'string'."],
    tip: "typeof quirks: typeof null === 'object' (bug!), typeof undefined === 'undefined', typeof function === 'function', typeof [] === 'object'."
  },
  {
    question: "When an exception is thrown in a jump statement, what should the interpreter do?",
    options: ["The interpreter will stop working", "The interpreter will throw another exception", "The interpreter will jump to the nearest enclosing exception handler", "The interpreter throws an error"],
    correct: 2,
    explanation: "When an exception is thrown, the JavaScript interpreter jumps to the nearest enclosing try-catch block (exception handler). If no handler is found in the current function, it unwinds the call stack looking for one.",
    whyWrong: ["The interpreter does NOT stop — it looks for a handler.", "It doesn't throw another exception automatically.", "It doesn't just 'throw an error' — it looks for a catch block."],
    tip: "Exception handling: throw → nearest catch block. If no catch found → unwind call stack → if no handler → uncaught exception error."
  },
  {
    question: "Which of the following allows you to apply multiline comments in JavaScript?",
    options: ["{…..}", "# ... #", "/* ….. */", "$----$"],
    correct: 2,
    explanation: "/* ... */ is the multiline comment syntax in JavaScript (same as C/C++/Java). Single-line comments use //. There is no # comment syntax in JavaScript (that's Python/Ruby).",
    whyWrong: ["{} are code blocks, not comments.", "# is not a comment character in JavaScript.", "$----$ is not valid JavaScript syntax."],
    tip: "JS comments: // single line, /* multiline */. HTML comments <!-- --> also work in JS but are legacy. # is NOT a JS comment."
  },
  {
    question: "Predict the outcome: var res = '10' + 12 + 2",
    options: ["1014", "10122", "24", "undefined"],
    correct: 1,
    explanation: "'10' + 12 + 2: First, '10' + 12 = '1012' (string concatenation because '10' is a string). Then '1012' + 2 = '10122' (still string concatenation). JavaScript evaluates left to right.",
    whyWrong: ["1014 would be '10' + 4 (if 12+2 evaluated first).", "24 would be if all were numbers.", "undefined is not the result."],
    tip: "JS type coercion: string + number = string concatenation. number + number = addition. '10' + 12 + 2 = '10122'. 12 + 2 + '10' = '1410'."
  },
  {
    question: "What will we get if we use the less than operator to compare 'author' with 20? ('author' < 20)",
    options: ["NaN", "Undefined", "TRUE", "FALSE"],
    correct: 3,
    explanation: "Comparing a string 'author' with a number 20 using < returns FALSE. JavaScript tries to convert 'author' to a number — it becomes NaN. NaN < 20 is false. Any comparison with NaN returns false.",
    whyWrong: ["NaN is the result of converting 'author' to number, but the comparison result is false.", "Undefined is not returned.", "TRUE is not returned — NaN comparisons always return false."],
    tip: "NaN comparisons: NaN < x, NaN > x, NaN == x all return FALSE. Only NaN !== NaN returns TRUE."
  },
  {
    question: "Which is the Equality operator used to check if two numbers are equal in JavaScript?",
    options: ["equals", "areEqual", "==", "==="],
    correct: 2,
    explanation: "== is the equality operator that checks value equality with type coercion. === is the strict equality operator that checks both value AND type without coercion. For checking if two numbers are equal, == works.",
    whyWrong: ["'equals' is not a JavaScript operator.", "'areEqual' is not a JavaScript operator.", "=== is strict equality (checks type too) — == is the basic equality operator."],
    tip: "== (loose equality, type coercion): 1 == '1' is TRUE. === (strict equality, no coercion): 1 === '1' is FALSE. Always prefer === in practice."
  },
  {
    question: "In a switch statement, which operator compares the expression to the identifiers?",
    options: ["===", "==", "equals", "typeof"],
    correct: 0,
    explanation: "The switch statement uses === (strict equality) to compare the expression with each case value. This means both value AND type must match. switch('1') will NOT match case 1 (number).",
    whyWrong: ["== would allow type coercion — switch uses strict comparison.", "'equals' is not a JavaScript operator.", "'typeof' is a type-checking operator, not used in switch comparison."],
    tip: "switch uses === internally. switch('1') { case 1: } will NOT match because '1' !== 1 (different types)."
  },
  {
    question: "What will be the result of this JavaScript function?\nvar name1 = 'JS will, JS will rock you!';\nname1 = name1.replace('JS', 'JavaScript');\ndocument.write(name1);",
    options: ["JS will, JS will rock you!", "JavaScript will, JS will rock you!", "JavaScript will, JavaScript will rock you!", "Welcome to Capgemini"],
    correct: 1,
    explanation: "String.replace() with a string argument replaces only the FIRST occurrence. 'JS will, JS will rock you!'.replace('JS', 'JavaScript') replaces only the first 'JS', giving 'JavaScript will, JS will rock you!'",
    whyWrong: ["Original string — no replacement happened.", "JavaScript will, JavaScript will rock you! — replace() with string only replaces FIRST occurrence.", "Welcome to Capgemini — that's name2, not name1."],
    tip: "str.replace('old', 'new') = replaces FIRST occurrence only. str.replace(/old/g, 'new') = replaces ALL occurrences (use regex with g flag)."
  },
  {
    question: "Which jQuery method is used to get JSON data using an AJAX HTTP GET request?",
    options: ["$.ajax()", "$.getJSON()", "$.convertJSON()", "$.putJSON()"],
    correct: 1,
    explanation: "$.getJSON(url, callback) is the jQuery shorthand method for making an AJAX GET request and parsing the response as JSON. It's equivalent to $.ajax({ url: url, dataType: 'json' }).",
    whyWrong: ["$.ajax() is the full AJAX method — works but requires more configuration.", "$.convertJSON() does not exist in jQuery.", "$.putJSON() does not exist in jQuery."],
    tip: "jQuery AJAX shortcuts: $.get(), $.post(), $.getJSON(), $.getScript(). All are wrappers around $.ajax()."
  },
  {
    question: "GLYPHICONS is described as:",
    options: ["Carousel", "A library of monochromatic icons and symbols with emphasis on simplicity", "Typography", "Jumbotron"],
    correct: 1,
    explanation: "GLYPHICONS is a library of precisely prepared monochromatic icons and symbols, created with an emphasis on simplicity and easy orientation. It was included in Bootstrap 3 as icon fonts.",
    whyWrong: ["Carousel is a Bootstrap component for image slideshows.", "Typography refers to text styling.", "Jumbotron is a Bootstrap component for hero/banner sections."],
    tip: "Bootstrap 3 included GLYPHICONS icon font. Bootstrap 4+ removed it. Use Font Awesome or Bootstrap Icons instead."
  },
  {
    question: "What will be the output when this JavaScript code executes?\nvar mArr = new Array();\nmArr[0]=1; mArr[2]=2; mArr[3]=3;\nfor(var i=0; i<=3; i++) { document.write(mArr[i]); }",
    options: ["123", "1empty23", "1undefined23", "Error"],
    correct: 2,
    explanation: "mArr[1] was never assigned, so it is undefined. The loop prints: mArr[0]=1, mArr[1]=undefined, mArr[2]=2, mArr[3]=3. document.write(undefined) outputs the string 'undefined'.",
    whyWrong: ["123 skips the undefined at index 1.", "1empty23 — JavaScript outputs 'undefined', not 'empty'.", "No error — accessing unassigned array index returns undefined."],
    tip: "Unassigned array elements are undefined. document.write(undefined) prints 'undefined'. Sparse arrays are valid in JavaScript."
  },
  {
    question: "What will be the output of document.write(document.forms.length) when the page has 2 forms?",
    options: ["1", "2", "0", "Error"],
    correct: 1,
    explanation: "document.forms is an HTMLCollection of all <form> elements on the page. With 2 forms (myform1 and myform2), document.forms.length returns 2.",
    whyWrong: ["1 would be if there was only one form.", "0 would be if there were no forms.", "No error — document.forms is a standard DOM property."],
    tip: "document.forms = all forms. document.images = all images. document.links = all links. document.getElementById() = specific element."
  }
];

// ===== BATCH 7: Missing JS questions =====
const jsBatch7 = [
  {
    question: "State True or False: JavaScript language can read and write to HTML elements, and it can also be used to validate forms.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. JavaScript can: (1) Read HTML elements using document.getElementById(), querySelector(), etc. (2) Write/modify HTML using innerHTML, textContent, setAttribute(). (3) Validate forms by checking input values before submission.",
    whyWrong: ["FALSE is incorrect — all three capabilities are core JavaScript features."],
    tip: "JavaScript core capabilities: DOM manipulation (read/write HTML), event handling, form validation, AJAX, animations. It runs in the browser."
  },
  {
    question: "Which is the correct way to define a rest parameter in a function?",
    options: ["function sum(params) {}", "function sum($params) {}", "function sum(...params) {}", "function sum(%params) {}"],
    correct: 2,
    explanation: "Rest parameters use the ... (three dots/spread) syntax: function sum(...params) {}. This collects all remaining arguments into an array. Example: sum(1,2,3,4) → params = [1,2,3,4].",
    whyWrong: ["params without ... is just a regular parameter.", "$params — $ prefix is not rest parameter syntax.", "%params — % prefix is not rest parameter syntax."],
    tip: "Rest parameter: ...paramName. Must be the LAST parameter. function f(a, b, ...rest) {} — rest collects remaining args as array."
  }
];

const allJsFinal = [...jsQuestions, ...jsBatch7];

// ===== BATCH A: Missing JS questions =====
const jsBatchA = [
  {
    question: "What is true about the toLocaleString() method in JavaScript?",
    options: [
      "It returns local time in string format",
      "It returns a localised object representation",
      "It returns a localized string representation of the object",
      "It returns a parsed string"
    ],
    correct: 2,
    explanation: "toLocaleString() returns a string representation of the object formatted according to the locale (language/region settings). For numbers it adds locale-specific separators. For dates it formats in locale-specific date/time format.",
    whyWrong: ["toLocaleTimeString() returns local time — not toLocaleString().", "It returns a STRING, not an object.", "It converts to string — it doesn't parse."],
    tip: "toLocaleString() = locale-aware string. (1234567).toLocaleString('en-US') = '1,234,567'. new Date().toLocaleString() = locale date+time string."
  },
  {
    question: "In JavaScript, which of the following looping structures is NOT available?",
    options: ["while", "do-while", "for", "foreach"],
    correct: 3,
    explanation: "JavaScript does NOT have a 'foreach' loop keyword. JavaScript has: for, while, do-while, for...in (object properties), for...of (iterables). Array.forEach() is a METHOD, not a loop keyword.",
    whyWrong: ["while IS available in JavaScript.", "do-while IS available in JavaScript.", "for IS available in JavaScript."],
    tip: "JS loops: for, while, do-while, for...in, for...of. No 'foreach' keyword! Array.forEach() is a method, not a loop statement."
  },
  {
    question: "In a switch statement, which operator is used to compare the expression to the identifiers?",
    options: ["===", "==", "equals", "typeof"],
    correct: 0,
    explanation: "The switch statement uses === (strict equality) internally to compare the expression with each case value. This means both value AND type must match. switch('1') will NOT match case 1 (number vs string).",
    whyWrong: ["== allows type coercion — switch uses strict comparison.", "'equals' is not a JavaScript operator.", "'typeof' is a type-checking operator, not used in switch comparison."],
    tip: "switch uses === internally. switch('1') { case 1: } will NOT match because '1' !== 1 (different types). Always be aware of types in switch."
  }
];

const allJsFinal2 = [...allJsFinal, ...jsBatchA];

// ===== BATCH G: Final missing questions =====
const jsBatchG = [
  {
    question: "In JavaScript, which of the following looping structures is NOT available?",
    options: ["while", "do-while", "for", "foreach"],
    correct: 3,
    explanation: "JavaScript does NOT have a 'foreach' loop keyword. JavaScript has: for, while, do-while, for...in (object properties), for...of (iterables). Array.forEach() is a METHOD, not a loop keyword.",
    whyWrong: ["while IS available in JavaScript.", "do-while IS available in JavaScript.", "for IS available in JavaScript."],
    tip: "JS loops: for, while, do-while, for...in, for...of. No 'foreach' keyword! Array.forEach() is a method, not a loop statement."
  }
];
const allJsFinal3 = [...allJsFinal2, ...jsBatchG];
