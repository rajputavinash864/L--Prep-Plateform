// Testing (TDD, Selenium, BDD) Questions
const testingQuestions = [
  {
    question: "Identify the CLR component that converts IL code into Native Code.",
    options: ["CSharp Virtual Machine", "CSharp Parser", "CSharp Debugger", "JIT Compiler"],
    correct: 3,
    explanation: "JIT (Just-In-Time) Compiler is the CLR component that converts IL (Intermediate Language / MSIL) code into native machine code at runtime. It compiles code just before execution, hence 'Just-In-Time'.",
    whyWrong: ["CSharp Virtual Machine does not exist.", "CSharp Parser parses C# source code — not IL to native.", "CSharp Debugger is for debugging, not compilation."],
    tip: "CLR compilation: C# source → C# Compiler → IL/MSIL → JIT Compiler → Native Code → Execution."
  },
  {
    question: "Identify the FALSE statement about TDD:",
    options: [
      "Testing happens even before any coding begins",
      "100% coverage test is not achieved — every single line of code is not tested",
      "100% coverage test is achieved — every single line of code is tested",
      "The more thorough the tests are, the less is the risk profile of the application"
    ],
    correct: 2,
    explanation: "The FALSE statement is: '100% coverage test is achieved — every single line of code is tested.' In TDD, 100% coverage is NOT always achieved. TDD focuses on writing tests for requirements, not necessarily every line.",
    whyWrong: ["Testing before coding IS true in TDD — you write the test first.", "100% coverage NOT achieved IS true — TDD doesn't guarantee 100% coverage.", "More thorough tests = less risk IS true."],
    tip: "TDD does NOT guarantee 100% code coverage. It ensures requirements are tested. Coverage is a metric, not the goal of TDD."
  },
  {
    question: "Which WebDriver class method is used to read the title of the currently loaded web page?",
    options: ["readTitle()", "getTitle()", "Title()", "fetchTitle()"],
    correct: 1,
    explanation: "driver.getTitle() is the Selenium WebDriver method that returns the title of the current web page. It reads the content of the <title> tag in the HTML.",
    whyWrong: ["readTitle() does not exist in Selenium WebDriver.", "Title() does not exist as a method.", "fetchTitle() does not exist in Selenium WebDriver."],
    tip: "Selenium WebDriver key methods: getTitle(), getCurrentUrl(), getPageSource(), findElement(), findElements(), navigate(), manage()."
  },
  {
    question: "Which of the following are the intentions of Software Testing? (1-Demonstrating lack of quality, 2-Demonstrating gap between specs and product, 3-Finding defects)",
    options: ["1, 2, 3", "1, 2", "1, 3", "2, 3"],
    correct: 0,
    explanation: "All three are intentions of software testing: (1) Demonstrating lack of quality — testing shows where quality is insufficient. (2) Demonstrating gap between specifications and actual product. (3) Finding defects — the primary goal.",
    whyWrong: ["1 and 2 alone misses finding defects.", "1 and 3 alone misses the spec-product gap.", "2 and 3 alone misses demonstrating lack of quality."],
    tip: "Testing goals: find defects, demonstrate quality gaps, verify against requirements, build confidence, prevent defects."
  },
  {
    question: "Which testing technique is categorized as dynamic testing?",
    options: ["Code Review", "Walkthrough", "Desk Checking", "Code Coverage"],
    correct: 3,
    explanation: "Code Coverage is dynamic testing — it requires executing the code to measure which lines/branches are covered. Static testing (Code Review, Walkthrough, Desk Checking) analyzes code without executing it.",
    whyWrong: ["Code Review is static — reviewing code without running it.", "Walkthrough is static — team walks through code manually.", "Desk Checking is static — developer checks code at their desk without running it."],
    tip: "Static testing = no code execution (reviews, walkthroughs, inspections). Dynamic testing = code is executed (unit tests, integration tests, code coverage)."
  },
  {
    question: "State True or False:\n1. Verification ensures software correctly implements a specific function.\n2. Validation ensures the software built is traceable to customer requirements.",
    options: [
      "Statement 1 True, Statement 2 False",
      "Both are True",
      "Statement 1 False, Statement 2 True",
      "Both are False"
    ],
    correct: 1,
    explanation: "Both are TRUE. Verification = 'Are we building the product right?' (internal quality, specs). Validation = 'Are we building the right product?' (customer requirements). Both are essential quality activities.",
    whyWrong: ["Statement 2 is also true.", "Statement 1 is also true.", "Both are true."],
    tip: "Verification = building product RIGHT (process quality). Validation = building the RIGHT product (customer needs). V&V are both needed."
  },
  {
    question: "'Safety Critical Software is tested differently compared to an e-commerce application.' Which testing principle is depicted?",
    options: ["Early testing", "Exhaustive testing is impossible", "Testing is context dependent", "Absence of Errors fallacy"],
    correct: 2,
    explanation: "Testing is context dependent — the testing approach varies based on the type of software. Safety-critical systems (medical, aviation) require much more rigorous testing than e-commerce applications.",
    whyWrong: ["Early testing = test as early as possible in the lifecycle.", "Exhaustive testing impossible = can't test all combinations.", "Absence of Errors fallacy = finding no bugs doesn't mean software is good."],
    tip: "7 Testing Principles: Early testing, Exhaustive testing impossible, Defect clustering, Pesticide paradox, Testing is context dependent, Absence of errors fallacy, Testing shows presence of defects."
  },
  {
    question: "What is the correct order of steps in TDD?",
    options: [
      "Red: Create test and make it fail → Green: Make test pass → Refactor: Remove duplication",
      "Green: Make test pass → Red: Create test → Refactor: Remove duplication",
      "Red: Create test → Refactor: Remove duplication → Green: Make test pass",
      "Refactor → Green → Red"
    ],
    correct: 0,
    explanation: "TDD cycle: RED (write a failing test first) → GREEN (write minimum code to make it pass) → REFACTOR (clean up code while keeping tests passing). This cycle repeats for each feature.",
    whyWrong: ["Green before Red means writing code before tests — not TDD.", "Refactor before Green means refactoring before making tests pass — wrong order.", "Refactor → Green → Red is completely wrong order."],
    tip: "TDD = Red → Green → Refactor. Write failing test FIRST, then make it pass, then clean up. Never write code without a failing test first."
  },
  {
    question: "Which of the following is NOT true about Acceptance TDD?",
    options: [
      "Acceptance TDD is an activity reserved for QA team",
      "Issues are raised faster in Acceptance TDD",
      "Acceptance TDD is less expensive",
      "Acceptance TDD actively pilots the project from the start"
    ],
    correct: 0,
    explanation: "Acceptance TDD is NOT reserved only for the QA team. It involves the entire team — developers, testers, business analysts, and customers. It's a collaborative activity where acceptance tests are written before development.",
    whyWrong: ["Issues ARE raised faster — TRUE.", "Acceptance TDD IS less expensive — TRUE (early defect detection).", "Acceptance TDD DOES pilot the project from start — TRUE."],
    tip: "Acceptance TDD (ATDD): whole team activity. Write acceptance tests before coding. Involves customers/business. Also called BDD when using Gherkin."
  },
  {
    question: "Which Selenium WebDriver method simulates typing and sets the value to an element?",
    options: ["SendKeys()", "SetValue()", "SetKeys()", "SendValue()"],
    correct: 0,
    explanation: "sendKeys() is the Selenium WebDriver method that simulates keyboard input. It types text into input fields, text areas, or any focusable element. Example: driver.findElement(By.id('username')).sendKeys('admin')",
    whyWrong: ["SetValue() does not exist in Selenium WebDriver.", "SetKeys() does not exist in Selenium WebDriver.", "SendValue() does not exist in Selenium WebDriver."],
    tip: "Selenium key methods: findElement(By.id/name/xpath), sendKeys(), click(), getText(), getAttribute(), clear(), submit()."
  },
  {
    question: "State True or False about Gherkin:\n1. Feature acts as a heading for a Scenario.\n2. Backgrounds are used with scenarios which have common functionalities.",
    options: [
      "Statement 1 True, Statement 2 False",
      "Both are True",
      "Statement 1 False, Statement 2 True",
      "Both are False"
    ],
    correct: 1,
    explanation: "Both are TRUE. In Gherkin: Feature is the heading/title for a group of scenarios. Background is used to define steps that are common to all scenarios in a feature file — they run before each scenario.",
    whyWrong: ["Statement 2 is also true — Background runs before each scenario.", "Statement 1 is also true — Feature is the heading.", "Both are true."],
    tip: "Gherkin structure: Feature → Background (optional, runs before each scenario) → Scenario → Given/When/Then steps."
  },
  {
    question: "State True or False:\n1. Selenium is a functional testing tool for Console applications.\n2. Selenium can be used to easily record and play tests.",
    options: [
      "Statement 1 True, Statement 2 False",
      "Both are True",
      "Statement 1 False, Statement 2 True",
      "Both are False"
    ],
    correct: 2,
    explanation: "Statement 1 is FALSE: Selenium is for WEB application testing, not console applications. Statement 2 is TRUE: Selenium IDE allows recording and playing back tests without coding.",
    whyWrong: ["Statement 1 is false — Selenium tests web apps, not console apps.", "Both true is wrong — Statement 1 is false.", "Statement 2 is true — Selenium IDE has record/playback."],
    tip: "Selenium: web browser automation tool. Selenium IDE = record/playback. Selenium WebDriver = programmatic control. Selenium Grid = parallel testing."
  },
  {
    question: "Which is the correct code snippet to initialize a Chrome WebDriver in Selenium?",
    options: [
      "WebDriver chromeDriver = new ChromeWebDriver()",
      "WebDriver chromeDriver = new ChromeWebDriver()",
      "WebDriver chromeDriver = new ChromeDriver()",
      "IWebDriver chromeDriver = new ChromeDriver()"
    ],
    correct: 3,
    explanation: "IWebDriver chromeDriver = new ChromeDriver() is the correct syntax in C# Selenium. IWebDriver is the interface, ChromeDriver is the implementation. You need the ChromeDriver NuGet package and chromedriver.exe.",
    whyWrong: ["ChromeWebDriver does not exist — it's ChromeDriver.", "WebDriver is not the correct interface name in C# — it's IWebDriver.", "WebDriver with ChromeWebDriver — both are wrong."],
    tip: "C# Selenium: IWebDriver driver = new ChromeDriver(). Java Selenium: WebDriver driver = new ChromeDriver(). Interface type on left, implementation on right."
  },
  {
    question: "State True or False: Continuous Integration ensures bugs are caught earlier in the development cycle.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. CI automatically builds and runs tests on every code commit. This catches bugs immediately when introduced — much cheaper to fix than bugs found late. CI is a core DevOps practice.",
    whyWrong: ["FALSE is incorrect — early bug detection is the primary benefit of CI."],
    tip: "CI benefits: early bug detection, automated testing, always-deployable code, faster feedback loops. Tools: Jenkins, Azure DevOps, GitHub Actions, CircleCI."
  },
  {
    question: "Which of the following is the correct way to define routes using RouterModule?",
    options: [
      "Router.forRoot(routes, { useHash: true })",
      "RouterModule.forRoot(routes)",
      "RouterModule.forChild(routes)",
      "RouterModule.configure(routes)"
    ],
    correct: 1,
    explanation: "RouterModule.forRoot(routes) registers routes in the root AppModule. It creates the Router service singleton. forChild() is used in feature modules. forRoot() should only be called once in the app.",
    whyWrong: ["Router.forRoot() — Router is a service, RouterModule is the module.", "forChild() is for feature modules, not the root module.", "RouterModule.configure() does not exist."],
    tip: "Root module: RouterModule.forRoot(routes). Feature modules: RouterModule.forChild(routes). Never call forRoot() in feature modules."
  }
];

// ===== BATCH D: Missing Testing questions =====
const testingBatchD = [
  {
    question: "Identify the FALSE statement about TDD:",
    options: [
      "Testing happens even before any coding begins",
      "100% coverage test is NOT achieved — every single line of code is not tested",
      "100% coverage test IS achieved — every single line of code is tested",
      "The more thorough the tests are, the less is the risk profile of the application"
    ],
    correct: 2,
    explanation: "The FALSE statement is: '100% coverage test IS achieved — every single line of code is tested.' In TDD, 100% coverage is NOT always achieved. TDD focuses on writing tests for requirements, not necessarily every line of code.",
    whyWrong: ["Testing before coding IS true in TDD — you write the test first.", "100% coverage NOT achieved IS true — TDD doesn't guarantee 100% coverage.", "More thorough tests = less risk IS true."],
    tip: "TDD does NOT guarantee 100% code coverage. It ensures requirements are tested. Coverage is a metric, not the goal of TDD."
  },
  {
    question: "Which Selenium WebDriver method simulates typing and sets the value to an element?",
    options: ["SendKeys()", "SetValue()", "SetKeys()", "SendValue()"],
    correct: 0,
    explanation: "sendKeys() is the Selenium WebDriver method that simulates keyboard input. It types text into input fields, text areas, or any focusable element. Example: driver.findElement(By.id('username')).sendKeys('admin')",
    whyWrong: ["SetValue() does not exist in Selenium WebDriver.", "SetKeys() does not exist in Selenium WebDriver.", "SendValue() does not exist in Selenium WebDriver."],
    tip: "Selenium key methods: findElement(By.id/name/xpath), sendKeys(), click(), getText(), getAttribute(), clear(), submit(), getTitle()."
  },
  {
    question: "State True or False:\n1. Selenium is a functional testing tool for Console applications.\n2. Selenium can be used to easily record and play tests.",
    options: [
      "Statement 1 True, Statement 2 False",
      "Both are True",
      "Statement 1 False, Statement 2 True",
      "Both are False"
    ],
    correct: 2,
    explanation: "Statement 1 is FALSE: Selenium is for WEB application testing, NOT console applications. Statement 2 is TRUE: Selenium IDE allows recording and playing back tests without writing code.",
    whyWrong: ["Statement 1 is false — Selenium tests web apps, not console apps.", "Both true is wrong — Statement 1 is false.", "Statement 2 is true — Selenium IDE has record/playback."],
    tip: "Selenium: web browser automation tool. Selenium IDE = record/playback. Selenium WebDriver = programmatic control. Selenium Grid = parallel testing."
  },
  {
    question: "'Safety Critical Software is tested differently compared to an e-commerce application.' Which testing principle is depicted?",
    options: [
      "Early testing",
      "Exhaustive testing is impossible",
      "Testing is context dependent",
      "Absence of Errors fallacy"
    ],
    correct: 2,
    explanation: "Testing is context dependent — the testing approach varies based on the type of software. Safety-critical systems (medical, aviation) require much more rigorous testing than e-commerce applications.",
    whyWrong: ["Early testing = test as early as possible in the lifecycle.", "Exhaustive testing impossible = can't test all combinations.", "Absence of Errors fallacy = finding no bugs doesn't mean software is good."],
    tip: "7 Testing Principles: Early testing, Exhaustive testing impossible, Defect clustering, Pesticide paradox, Testing is context dependent, Absence of errors fallacy, Testing shows presence of defects."
  }
];

const allTestingFinal = [...testingQuestions, ...testingBatchD];

// ===== BATCH G3: Final missing Testing + SQL =====
const testingBatchG3 = [
  {
    question: "Which Selenium WebDriver method simulates typing and sets the value to an element in Web Driver?",
    options: ["SendKeys()", "SetValue()", "SetKeys()", "SendValue()"],
    correct: 0,
    explanation: "sendKeys() is the Selenium WebDriver method that simulates keyboard input — it types text into input fields. Example: driver.findElement(By.id('username')).sendKeys('admin'). It also supports special keys like Keys.ENTER.",
    whyWrong: ["SetValue() does not exist in Selenium WebDriver.", "SetKeys() does not exist in Selenium WebDriver.", "SendValue() does not exist in Selenium WebDriver."],
    tip: "Selenium key methods: findElement(), sendKeys(), click(), getText(), getAttribute(), clear(), submit(), getTitle(), getCurrentUrl()."
  }
];
const allTestingFinal2 = [...allTestingFinal, ...testingBatchG3];
