// Angular & TypeScript Questions
const angularQuestions = [
  {
    question: "Which of the following is the correct way to define two-way data binding in Angular?",
    options: ["<input [(ngModel)]=\"name\">", "<input {ngModel}=\"name\">", "<input [ngModel]=\"name\">", "<input (ngModel)=\"name\">"],
    correct: 0,
    explanation: "[(ngModel)] is the banana-in-a-box syntax for two-way binding. [] is property binding (one-way, component to view). () is event binding (one-way, view to component). [()] combines both for two-way binding.",
    whyWrong: ["{ngModel} is not valid Angular binding syntax.", "[ngModel] is one-way property binding only (component → view).", "(ngModel) is event binding only (view → component)."],
    tip: "Angular binding: [prop]=one-way in, (event)=one-way out, [(ngModel)]=two-way. Remember: banana [()] in a box []."
  },
  {
    question: "State True or False: AngularJS is based on MVC, whereas Angular (2+) is based on components.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. AngularJS (1.x) uses the MVC (Model-View-Controller) pattern with controllers. Angular 2+ is component-based — everything is a component. Components replaced controllers as the primary building block.",
    whyWrong: ["FALSE is incorrect — this is a fundamental difference between AngularJS and Angular."],
    tip: "AngularJS = MVC with $scope and controllers. Angular 2+ = Component-based with @Component decorator. Major architectural shift."
  },
  {
    question: "State True or False: The constructor of the component class is called before any other component lifecycle hook.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. The constructor is called first when Angular creates a component, before any lifecycle hooks. The lifecycle hook order is: constructor → ngOnChanges → ngOnInit → ngDoCheck → ngAfterContentInit → ngAfterContentChecked → ngAfterViewInit → ngAfterViewChecked.",
    whyWrong: ["FALSE is incorrect — constructor always runs before lifecycle hooks."],
    tip: "Lifecycle order: constructor → ngOnChanges → ngOnInit → ngDoCheck → ngAfterContentInit → ngAfterViewInit → ngOnDestroy."
  },
  {
    question: "Which lifecycle hook responds when Angular (re)sets data-bound input properties?",
    options: ["ngOnInit()", "ngOnChanges()", "ngAfterViewInit()", "ngDoCheck()"],
    correct: 1,
    explanation: "ngOnChanges() is called whenever Angular detects changes to data-bound INPUT properties (@Input). It receives a SimpleChanges object with current and previous values. It's called before ngOnInit on first change.",
    whyWrong: ["ngOnInit() is called once after first ngOnChanges — for initialization logic.", "ngAfterViewInit() is called after the component's view is initialized.", "ngDoCheck() is called on every change detection cycle — for custom change detection."],
    tip: "ngOnChanges = @Input property changed. ngOnInit = component initialized. ngDoCheck = every change detection. ngOnDestroy = component destroyed."
  },
  {
    question: "To create a custom event in Angular, we need to create an instance of EventEmitter annotated by:",
    options: ["@Input()", "@Get()", "@Output()", "@Set()"],
    correct: 2,
    explanation: "@Output() decorator marks a property as an output event that parent components can listen to. Combined with EventEmitter, it allows child-to-parent communication. Example: @Output() myEvent = new EventEmitter<string>();",
    whyWrong: ["@Input() is for receiving data FROM parent — opposite direction.", "@Get() is not an Angular decorator.", "@Set() is not an Angular decorator."],
    tip: "@Input() = parent → child data flow. @Output() + EventEmitter = child → parent event flow. This is Angular's component communication pattern."
  },
  {
    question: "The _______ directive substitutes the normal href property and makes it easier to work with route links in Angular.",
    options: ["RouterLink", "RouterRend", "RouterLike", "RouterLayer"],
    correct: 0,
    explanation: "RouterLink directive is used instead of href for navigation in Angular. It works with the Angular Router to navigate without full page reload. Example: <a [routerLink]=\"['/home']\">Home</a>",
    whyWrong: ["RouterRend does not exist in Angular.", "RouterLike does not exist in Angular.", "RouterLayer does not exist in Angular."],
    tip: "RouterLink = Angular navigation. routerLinkActive = add CSS class when route is active. routerLinkActiveOptions = exact matching."
  },
  {
    question: "To get started with Angular, you need to have _______ installed.",
    options: ["Node.js", "npm", "CLI", "Git"],
    correct: 0,
    explanation: "Node.js is the primary requirement to get started with Angular. npm (Node Package Manager) comes with Node.js. The Angular CLI is installed via npm. So Node.js is the foundational requirement.",
    whyWrong: ["npm comes with Node.js — Node.js is the prerequisite.", "Angular CLI is installed after Node.js/npm.", "Git is for version control — not required to run Angular."],
    tip: "Angular setup: Install Node.js → npm comes with it → npm install -g @angular/cli → ng new my-app → ng serve."
  },
  {
    question: "The _______ decorator allows us to define the pipe name that is globally available for use in any template.",
    options: ["pipeName", "pipeDeco", "@Pipe", "pipeData"],
    correct: 2,
    explanation: "@Pipe decorator defines a pipe in Angular. The name property in @Pipe({ name: 'myPipe' }) sets the pipe name used in templates: {{ value | myPipe }}. Pipes must be declared in a module to be available.",
    whyWrong: ["pipeName is not a decorator.", "pipeDeco is not a decorator.", "pipeData is not a decorator."],
    tip: "@Pipe({ name: 'myPipe' }) + implement PipeTransform interface + transform() method. Use in template: {{ value | myPipe }}."
  },
  {
    question: "To define routes for an application, which code snippet is used after creating a Routes configuration?",
    options: ["Router.forRoot(routes)", "RouterModule.forRoot(routes)", "const routes: Routes = [{path:'', redirectTo:'home'}]", "None of the above"],
    correct: 1,
    explanation: "RouterModule.forRoot(routes) is used in the root AppModule to configure the application's routes. forRoot() creates the Router service and registers the routes. Use forChild() in feature modules.",
    whyWrong: ["Router.forRoot() — Router is a service, not a module. RouterModule is the module.", "const routes: Routes = [...] is just the route definition array, not the registration.", "RouterModule.forRoot() is the correct answer."],
    tip: "Root module: RouterModule.forRoot(routes). Feature modules: RouterModule.forChild(routes). forRoot() creates the Router singleton."
  },
  {
    question: "Which of the following is correct about Components in Angular?",
    options: [
      "AngularJS had a focus of Controllers but Angular 2 changed focus to Components over Controllers",
      "Components help to build applications into many modules",
      "This helps in better maintaining the application over a period of time",
      "All of the above"
    ],
    correct: 3,
    explanation: "All three statements are correct. Angular 2+ shifted from controllers to components. Components enable modular architecture. Component-based design improves maintainability. All of the above is the correct answer.",
    whyWrong: ["Option A alone is incomplete.", "Option B alone is incomplete.", "Option C alone is incomplete."],
    tip: "Angular components: self-contained, reusable UI building blocks. Each has template, styles, and logic. Replaces AngularJS controllers."
  },
  {
    question: "Which lifecycle hook should be used in this HeroListComponent that calls service.getHeroes() in ngOnInit?",
    options: ["OnInit", "OnChanges", "DoCheck", "AfterViewInit"],
    correct: 0,
    explanation: "ngOnInit is the correct hook for initialization logic like fetching data from a service. It's called once after the component's inputs are set. Using the constructor for service calls is bad practice — use ngOnInit.",
    whyWrong: ["OnChanges fires when @Input properties change — not for initialization.", "DoCheck fires on every change detection cycle — too frequent for service calls.", "AfterViewInit fires after view is initialized — too late for data fetching."],
    tip: "ngOnInit = best place for initialization and service calls. Constructor = only for dependency injection. Never make HTTP calls in constructor."
  },
  {
    question: "The NgFor and NgIf directives use the _______ symbol to indicate that the user is dealing with a directive that creates a template.",
    options: ["hash (#)", "escape (\\)", "asterisk (*)", "percent (%)"],
    correct: 2,
    explanation: "The asterisk (*) prefix on structural directives like *ngFor and *ngIf is syntactic sugar. Angular transforms *ngFor into a <ng-template [ngFor]...> behind the scenes. The * indicates it's a structural directive that creates/destroys DOM elements.",
    whyWrong: ["# is used for template reference variables (#myVar).", "\\ is an escape character.", "% is not used as a directive prefix in Angular."],
    tip: "Structural directives use *: *ngFor, *ngIf, *ngSwitch. They modify DOM structure. Attribute directives use []: [ngClass], [ngStyle]."
  },
  {
    question: "What will be the Total Cost if user enters 8 as product quantity at runtime? (ng-init='quantity=1; price=6', Total Cost: {{quantity * price}})",
    options: ["6", "48", "8", "undefined"],
    correct: 1,
    explanation: "When user enters 8 as quantity, ng-model updates quantity to 8. price remains 6 (from ng-init). Total Cost = quantity * price = 8 * 6 = 48. AngularJS two-way binding updates the expression automatically.",
    whyWrong: ["6 = 1*6 (initial value, before user input).", "8 is just the quantity, not the total.", "undefined — both variables are defined."],
    tip: "AngularJS ng-model creates two-way binding. When input changes, the bound variable updates, and all expressions using it re-evaluate."
  },
  {
    question: "Which is the correct way to define the style for a component in Angular?",
    options: [
      "@Component({ styles: ['host { position: absolute; top: 10%; }'] })",
      "@Component({ style: ['host { position: absolute; top: 10%; }'] })",
      "@Component({ style: 'host { position: absolute; top: 10%; }' })",
      "@Component({ styles: 'host { position: absolute; top: 10%; }' })"
    ],
    correct: 0,
    explanation: "The correct property is 'styles' (plural) and it takes an ARRAY of strings. @Component({ styles: ['h1 { color: red; }'] }). Alternatively use styleUrls: ['./component.css'] for external files.",
    whyWrong: ["'style' (singular) is not a valid @Component property.", "'style' with a string (not array) is invalid.", "'styles' with a string (not array) is invalid — must be an array."],
    tip: "@Component styles: styles=['css string'] (inline array) OR styleUrls=['./file.css'] (external file). Always an array!"
  },
  {
    question: "Components conduct a provider lookup upwards since each component has its own built-in _______ which is specific to it.",
    options: ["service", "instance", "hook", "injector"],
    correct: 3,
    explanation: "Each Angular component has its own Injector. When a component requests a dependency, Angular looks up the injector hierarchy — from the component's injector upward to parent components, then to the module injector.",
    whyWrong: ["Service is what's being injected, not the lookup mechanism.", "Instance refers to the component instance.", "Hook refers to lifecycle hooks."],
    tip: "Angular DI hierarchy: Component Injector → Parent Component Injector → Module Injector → Root Injector. Each component has its own injector."
  },
  {
    question: "Which statement is correct about: @Output() myEvent = new EventEmitter()?",
    options: [
      "Declares an output property that fires events you cannot subscribe to",
      "Declares an output property that fires events you can subscribe to with an event binding",
      "Declares an output property that overrides events",
      "Declares an output property that subscribes to events"
    ],
    correct: 1,
    explanation: "@Output() myEvent = new EventEmitter() declares an output property. Parent components can subscribe to it using event binding: <child (myEvent)='handleEvent($event)'>. The child emits events, parent listens.",
    whyWrong: ["You CAN subscribe to @Output events — that's their purpose.", "@Output doesn't override events.", "@Output emits events, it doesn't subscribe to them."],
    tip: "@Output() + EventEmitter = child emits, parent subscribes. Child: this.myEvent.emit(data). Parent: <child (myEvent)='handler($event)'>"
  },
  {
    question: "_______ is the entry-point for our app and it bootstraps our application.",
    options: ["AppModule", "AppComponent", "main.ts", "index.html"],
    correct: 0,
    explanation: "AppModule (app.module.ts) is the root module that bootstraps the application. It declares the root component (AppComponent) in the bootstrap array. main.ts calls platformBrowserDynamic().bootstrapModule(AppModule).",
    whyWrong: ["AppComponent is the root component, not the entry module.", "main.ts is the entry file but AppModule is what bootstraps the app.", "index.html is the HTML shell but AppModule does the bootstrapping."],
    tip: "Bootstrap chain: main.ts → bootstrapModule(AppModule) → AppModule.bootstrap=[AppComponent] → AppComponent renders in <app-root>."
  },
  {
    question: "Which is the correct way to inject a HeroService into a component?",
    options: [
      "constructor(private heroService: HeroService) {}",
      "constructor(heroService: HeroService) {}",
      "constructor(private heroService) {}",
      "constructor(HeroService) {}"
    ],
    correct: 0,
    explanation: "constructor(private heroService: HeroService) {} is the correct Angular DI syntax. The 'private' access modifier automatically creates a class property. TypeScript type annotation (: HeroService) tells Angular what to inject.",
    whyWrong: ["Without 'private', the parameter is not stored as a class property.", "Without the type annotation, Angular doesn't know what to inject.", "Just the class name without parameter name is invalid TypeScript."],
    tip: "Angular DI: constructor(private serviceName: ServiceClass) {}. The type annotation is what Angular uses to resolve the dependency."
  },
  {
    question: "@Injectable is a decorator that informs Angular 2 that the service has some dependencies itself.",
    options: ["TRUE", "FALSE", "Can't Say", "Maybe"],
    correct: 0,
    explanation: "TRUE. @Injectable() decorator marks a class as available for dependency injection. When a service itself has dependencies (injected via constructor), @Injectable() is required so Angular can inject those dependencies.",
    whyWrong: ["FALSE is incorrect — @Injectable() does exactly this.", "Can't Say is incorrect — this is a definitive fact.", "Maybe is incorrect."],
    tip: "@Injectable() is required when a service has its own dependencies. Best practice: always add @Injectable() to all services."
  },
  {
    question: "State True or False: Observable is an array whose elements arrive asynchronously over time.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. An Observable is like an asynchronous array — it emits values over time. Unlike a Promise (single value), an Observable can emit multiple values. Used extensively in Angular for HTTP calls, events, and reactive programming.",
    whyWrong: ["FALSE is incorrect — this is an accurate description of Observable."],
    tip: "Observable vs Promise: Observable = multiple values over time, lazy, cancellable. Promise = single value, eager, not cancellable. Use RxJS with Angular."
  },
  {
    question: "Which is the equivalent arrow function for: var remainder = function(num, num2) { return num % num2; }",
    options: [
      "var remainder = num => num % num2",
      "var remainder = (num, num2) => num % num2",
      "var remainder = (num, num2) => { num % num2 }",
      "var remainder = (num, num2) => return num % num2"
    ],
    correct: 1,
    explanation: "Arrow function with two parameters: (num, num2) => num % num2. Multiple parameters need parentheses. Single expression body doesn't need braces or return keyword — it's implicitly returned.",
    whyWrong: ["num => num % num2 — only one parameter, missing num2.", "(num, num2) => { num % num2 } — braces without return means undefined is returned.", "(num, num2) => return num % num2 — 'return' is not used with implicit return arrow functions."],
    tip: "Arrow functions: (params) => expression (implicit return). (params) => { return expression; } (explicit return). Single param: param => expression."
  },
  {
    question: "Which is the correct way to define a rest parameter in TypeScript/JavaScript?",
    options: ["function sum(...params) {}", "function sum($params) {}", "function sum(, params) {}", "function sum(%params) {}"],
    correct: 0,
    explanation: "Rest parameters use the ... (spread/rest) syntax: function sum(...params) {}. This collects all remaining arguments into an array named 'params'. Example: sum(1,2,3) → params = [1,2,3].",
    whyWrong: ["$params — $ prefix is not rest parameter syntax.", ", params — comma before parameter is invalid syntax.", "%params — % prefix is not rest parameter syntax."],
    tip: "Rest parameter: ...paramName must be the LAST parameter. function f(a, b, ...rest) {}. rest is an array of remaining arguments."
  },
  {
    question: "Which is the correct way to define a default parameter in a TypeScript function?",
    options: [
      "function add(a, b = 1) { return a + b; }",
      "function add(a, default b = 1) { return a + b; }",
      "function add(a, b: 1) { return a + b; }",
      "function add(a, default b) { return a + b; }"
    ],
    correct: 0,
    explanation: "Default parameters use = syntax: function add(a, b = 1). If b is not provided or is undefined, it defaults to 1. This is standard ES6/TypeScript syntax.",
    whyWrong: ["'default' keyword before parameter is not valid syntax.", "b: 1 is TypeScript type annotation syntax, not a default value.", "'default b' without = is not valid syntax."],
    tip: "Default parameters: function f(a, b = defaultValue). Default params must come AFTER required params. TypeScript: function f(a: number, b: number = 1)."
  },
  {
    question: "Which is the correct way to create an object and access properties in JavaScript?",
    options: [
      "var prod = new Product(10, 'Pen'); document.write(prod.prodID); document.write(prod.prodName);",
      "var prod = Product(10, 'Pen'); document.write(Product.prodID);",
      "var prod = new Product(10, 'Pen'); document.write(Product.prodID);",
      "document.write(Product.prodID); document.write(Product.prodName);"
    ],
    correct: 0,
    explanation: "Use 'new' to create an object instance, then access properties via the instance variable (prod.prodID, prod.prodName). Accessing via the class name (Product.prodID) would only work for static properties.",
    whyWrong: ["Product(10,'Pen') without 'new' doesn't create an instance properly.", "Product.prodID accesses static property, not instance property.", "Without creating an instance, you can't access instance properties."],
    tip: "Create instance: var obj = new ClassName(args). Access instance property: obj.property. Access static property: ClassName.property."
  }
];

// ===== BATCH 5: Missing Angular questions =====
const angularBatch5 = [
  {
    question: "Which is the correct way to access Hobbies array on app.component.html?\nHobbies = ['Singing', 'dancing', 'Reading']",
    options: [
      "<select><option *ngFor='let i of Hobbies'>{{i}}</option></select>",
      "<p *ngFor='let i of Hobbies'>{{i}}</p>",
      "Both 1 and 2",
      "None of the above"
    ],
    correct: 2,
    explanation: "Both options are correct ways to iterate over the Hobbies array using *ngFor. Option 1 uses a select/option dropdown. Option 2 uses paragraph tags. Both are valid Angular template syntax for iterating arrays.",
    whyWrong: ["Option 1 alone is incomplete — option 2 is also valid.", "Option 2 alone is incomplete — option 1 is also valid.", "None of the above is wrong — both are valid."],
    tip: "*ngFor='let item of array' works with any HTML element. Both <option> and <p> are valid. 'Both 1 and 2' is the answer."
  },
  {
    question: "_______ is the entry-point for our app and it bootstraps our application.",
    options: ["main.ts", "module.ts", "component.ts", "app.ts"],
    correct: 0,
    explanation: "main.ts is the entry point of an Angular application. It calls platformBrowserDynamic().bootstrapModule(AppModule) to bootstrap the root module. This is the first file executed when the app starts.",
    whyWrong: ["module.ts is not a standard Angular file name.", "component.ts is for component definitions, not bootstrapping.", "app.ts is not the standard entry point file name."],
    tip: "Angular startup: main.ts → bootstrapModule(AppModule) → AppModule.bootstrap=[AppComponent] → renders <app-root>."
  },
  {
    question: "@Injectable is a decorator that informs Angular that the service has some dependencies itself. State True or False.",
    options: ["TRUE", "FALSE", "Can't Say", "Maybe"],
    correct: 0,
    explanation: "TRUE. @Injectable() decorator marks a class as a participant in the dependency injection system. When a service itself has dependencies injected via its constructor, @Injectable() is required so Angular can inject those dependencies.",
    whyWrong: ["FALSE is incorrect.", "Can't Say is incorrect — this is a definitive fact.", "Maybe is incorrect."],
    tip: "@Injectable() is required when a service has its own dependencies. Best practice: always add @Injectable({ providedIn: 'root' }) to all services."
  },
  {
    question: "State True or False: Observable is an array whose elements arrive asynchronously over time.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. An Observable is conceptually like an asynchronous array — it emits values over time. Unlike a Promise (single value), an Observable can emit multiple values asynchronously. It's the foundation of reactive programming in Angular (RxJS).",
    whyWrong: ["FALSE is incorrect — this is an accurate description of Observable."],
    tip: "Observable: multiple async values, lazy (starts on subscribe), cancellable. Promise: single value, eager. Use RxJS operators: map, filter, switchMap, etc."
  }
];

const allAngularFinal = [...angularQuestions, ...angularBatch5];

// ===== BATCH E: Missing Angular questions =====
const angularBatchE = [
  {
    question: "To get started with Angular, you need to have _______ installed.",
    options: ["Node.js", "npm", "Angular CLI", "Git"],
    correct: 0,
    explanation: "Node.js is the primary requirement to get started with Angular. npm (Node Package Manager) comes bundled with Node.js. The Angular CLI is then installed via npm. So Node.js is the foundational requirement.",
    whyWrong: ["npm comes with Node.js — Node.js is the prerequisite.", "Angular CLI is installed after Node.js/npm are available.", "Git is for version control — not required to run Angular."],
    tip: "Angular setup order: Install Node.js → npm comes with it → npm install -g @angular/cli → ng new my-app → ng serve."
  },
  {
    question: "The NgFor and NgIf directives use the _______ symbol to indicate that the user is dealing with a directive that creates a template.",
    options: ["hash (#)", "escape (\\)", "asterisk (*)", "percent (%)"],
    correct: 2,
    explanation: "The asterisk (*) prefix on structural directives like *ngFor and *ngIf is syntactic sugar. Angular transforms *ngFor into a <ng-template [ngFor]...> behind the scenes. The * indicates it's a structural directive that creates/destroys DOM elements.",
    whyWrong: ["# is used for template reference variables (#myVar).", "\\ is an escape character.", "% is not used as a directive prefix in Angular."],
    tip: "Structural directives use *: *ngFor, *ngIf, *ngSwitch. They modify DOM structure. Attribute directives use []: [ngClass], [ngStyle]. Remember: * = structural."
  }
];

const allAngularFinal2 = [...allAngularFinal, ...angularBatchE];
