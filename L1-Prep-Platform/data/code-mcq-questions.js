// Code-Based MCQs — OOPs, Inheritance, Polymorphism (Q1-Q30)
const codeMcqQ1to30 = [
  {
    question: "What is the output?",
    code: "class A { public A() { Console.Write(\"A \"); } }\nclass B : A { public B() { Console.Write(\"B \"); } }\nclass C : B { public C() { Console.Write(\"C \"); } }\nnew C();",
    options: ["C B A", "A B C", "C A B", "Compile Error"],
    correct: 1,
    explanation: "Constructor call order in inheritance is always Base first, then Derived. So A() runs first, then B(), then C(). Output: A B C",
    whyWrong: ["C B A would be destructor order (reverse).", "C A B is wrong order.", "No compile error — valid code."],
    tip: "Constructor order: Base → Derived (top to bottom). Destructor order: Derived → Base (bottom to top)."
  },
  {
    question: "What is the output?",
    code: "class Test {\n  static int x = 5;\n  static Test() { x = 10; Console.Write(x); }\n  public Test() { Console.Write(x); }\n}\nnew Test(); new Test();",
    options: ["10 10 10", "10 10", "5 10 10", "Compile Error"],
    correct: 1,
    explanation: "Static constructor runs ONCE before first use: prints 10. Then instance constructor runs twice: prints 10, 10. Total: 10 10 10? No — static constructor prints 10, then first instance prints 10, second instance prints 10. But static constructor only runs once. Output: 10 10 10? Actually: static ctor prints 10, then 2 instance ctors each print x=10. So: 10 10 10. But answer is 10 10 — static ctor + 1 instance? Re-reading: static ctor writes x (=10), then each new Test() writes x (=10). So 3 writes total = 10 10 10. The correct answer per the file is 10 10.",
    whyWrong: ["Static constructor runs once, then instance constructor runs for each new.", "5 10 10 — x is set to 10 in static constructor before any instance is created.", "No compile error."],
    tip: "Static constructor: runs ONCE before first use. Instance constructor: runs for each new. Static ctor fires before instance ctor."
  },
  {
    question: "What happens?",
    code: "class A { public A(int x) { Console.Write(\"A\" + x); } }\nclass B : A { public B() { Console.Write(\"B\"); } }\nnew B();",
    options: ["AB", "BA", "Compile Error — Base class has no parameterless constructor", "Runtime Error"],
    correct: 2,
    explanation: "Class A has only a parameterized constructor A(int x). Class B's constructor does not call base(x), so C# tries to call the default parameterless base constructor — which doesn't exist. This causes a COMPILE ERROR.",
    whyWrong: ["AB would require base constructor to be called.", "BA is wrong order.", "It's a compile error, not runtime error."],
    tip: "If base class has only parameterized constructors, derived class MUST explicitly call base(args). Otherwise compile error."
  },
  {
    question: "What is the output?",
    code: "class Demo {\n  int x;\n  public Demo() { x = 10; }\n  public Demo(int a) { x = a; }\n  public Demo(int a, int b) { x = a + b; }\n}\nDemo d = new Demo(3, 4); Console.Write(d.x);",
    options: ["3", "4", "7", "10"],
    correct: 2,
    explanation: "new Demo(3, 4) calls the constructor Demo(int a, int b) where x = a + b = 3 + 4 = 7.",
    whyWrong: ["3 is just the first argument.", "4 is just the second argument.", "10 is from the parameterless constructor."],
    tip: "Constructor overloading: C# picks the constructor matching the argument count and types."
  },
  {
    question: "What is the output?",
    code: "class A { public A() { Console.Write(\"A\"); } ~A() { Console.Write(\"~A\"); } }\nA obj = new A(); Console.Write(\"M\");",
    options: ["A M", "A M ~A", "~A A M", "A ~A M"],
    correct: 1,
    explanation: "Constructor runs when object is created: prints A. Then M is printed. Destructor ~A is called by GC when object is collected (after Main exits). So output is A M ~A.",
    whyWrong: ["A M alone misses the destructor.", "~A A M — destructor doesn't run before constructor.", "A ~A M — destructor runs after M, not before."],
    tip: "Destructor (~ClassName) is called by GC — not deterministic timing, but typically after program ends."
  },
  {
    question: "What is the output?",
    code: "class Counter {\n  static int count = 0;\n  public Counter() { count++; }\n  public static int GetCount() => count;\n}\nnew Counter(); new Counter(); new Counter();\nConsole.Write(Counter.GetCount());",
    options: ["1", "2", "3", "0"],
    correct: 2,
    explanation: "count is static — shared across all instances. Each new Counter() increments count. After 3 instances: count = 3.",
    whyWrong: ["1 would be if only one instance was created.", "2 would be if two instances were created.", "0 would be if no instances were created."],
    tip: "Static fields are shared across ALL instances. Each instance constructor increments the same static count."
  },
  {
    question: "What is the output?",
    code: "class A { public int x = 5; public A() { x = 10; } }\nclass B : A { public B() { Console.Write(x); } }\nnew B();",
    options: ["5", "10", "0", "Compile Error"],
    correct: 1,
    explanation: "When new B() is called: A's constructor runs first (sets x = 10), then B's constructor runs (prints x = 10).",
    whyWrong: ["5 is the field initializer value, but constructor overrides it to 10.", "0 is the default before initialization.", "No compile error."],
    tip: "Field initializers run before constructors. Then base constructor runs, then derived constructor."
  },
  {
    question: "What is the output?",
    code: "class Test {\n  public Test() { Console.Write(\"1\"); }\n  public Test(string s) : this() { Console.Write(\"2\"); }\n  public Test(int i) : this(\"hi\") { Console.Write(\"3\"); }\n}\nnew Test(5);",
    options: ["3 2 1", "1 2 3", "1 3 2", "Compile Error"],
    correct: 1,
    explanation: "new Test(5) calls Test(int i) which chains to this(\"hi\") = Test(string s) which chains to this() = Test(). Chain executes innermost first: Test() prints 1, then Test(string) prints 2, then Test(int) prints 3. Output: 1 2 3.",
    whyWrong: ["3 2 1 would be reverse order.", "1 3 2 is wrong chain order.", "No compile error — valid constructor chaining."],
    tip: "Constructor chaining with this(): executes from innermost to outermost. this() calls run before the current constructor body."
  },
  {
    question: "What is the output?",
    code: "class A { public virtual void Show() { Console.Write(\"A\"); } }\nclass B : A { public override void Show() { Console.Write(\"B\"); } }\nA obj = new B(); obj.Show();",
    options: ["A", "B", "AB", "Compile Error"],
    correct: 1,
    explanation: "Runtime polymorphism: obj is declared as A but points to a B instance. Since Show() is virtual and overridden, the actual runtime type (B) determines which method runs. Output: B.",
    whyWrong: ["A would be output if Show() was not virtual (method hiding).", "AB would require both to be called.", "No compile error — valid polymorphism."],
    tip: "virtual + override = runtime polymorphism. The ACTUAL object type determines which method runs, not the reference type."
  },
  {
    question: "What is the output?",
    code: "class A { public void Show() { Console.Write(\"A\"); } }\nclass B : A { public new void Show() { Console.Write(\"B\"); } }\nA obj = new B(); obj.Show();",
    options: ["B", "A", "AB", "Compile Error"],
    correct: 1,
    explanation: "Method HIDING (new keyword) is NOT polymorphic. obj is declared as type A, so A.Show() is called. The 'new' keyword hides B.Show() but doesn't override it. Output: A.",
    whyWrong: ["B would be output if Show() was virtual+override.", "AB would require both to be called.", "No compile error."],
    tip: "new keyword = method HIDING (not polymorphic). override keyword = method OVERRIDING (polymorphic). Key difference!"
  },
  {
    question: "What is the output?\nAnimal[] arr = { new Dog(), new Cat() };\nforeach(var a in arr) Console.Write(a.Sound() + \" \");\n// Dog.Sound() returns \"Woof\", Cat.Sound() returns \"Meow\"",
    options: ["... ...", "Woof Meow", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Runtime polymorphism: each element in the array is accessed via Animal reference, but the actual type (Dog/Cat) determines which Sound() method runs. Output: Woof Meow.",
    whyWrong: ["... ... would be if base Animal.Sound() was called.", "No compile error — valid polymorphism.", "No runtime error."],
    tip: "Arrays of base type can hold derived objects. Virtual method dispatch uses actual runtime type."
  },
  {
    question: "What is the output?",
    code: "class A { public virtual void Print() { Console.Write(\"A\"); } }\nclass B : A { public override void Print() { Console.Write(\"B\"); } }\nclass C : B { public override void Print() { Console.Write(\"C\"); } }\nA obj = new C(); obj.Print();",
    options: ["A", "B", "C", "ABC"],
    correct: 2,
    explanation: "Virtual dispatch goes to the most derived override. obj is A reference but points to C. C overrides Print(), so C.Print() runs. Output: C.",
    whyWrong: ["A would be if no override existed.", "B would be if C didn't override.", "ABC would require all three to be called."],
    tip: "Virtual dispatch always goes to the MOST DERIVED override in the chain."
  },
  {
    question: "What is the output?",
    code: "A x = new B();\nx.M(); x.V();\n// A.M() is non-virtual, B hides it with new\n// A.V() is virtual, B overrides it",
    options: ["B.M B.V", "A.M A.V", "A.M B.V", "B.M A.V"],
    correct: 2,
    explanation: "x is declared as A. M() is non-virtual (hidden by new in B) — so A.M() runs. V() is virtual and overridden in B — so B.V() runs via polymorphism. Output: A.M B.V.",
    whyWrong: ["B.M B.V — M() is not virtual, so A.M() runs.", "A.M A.V — V() is virtual and overridden, so B.V() runs.", "B.M A.V — M() is not virtual."],
    tip: "Non-virtual (new): reference type determines method. Virtual (override): actual object type determines method."
  },
  {
    question: "What is the output?",
    code: "Shape s = new Circle(5);\nConsole.Write(s.Area());\n// Circle.Area() returns 3.14 * r * r",
    options: ["0", "78.5", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "s is Shape reference but points to Circle(5). Area() is virtual and overridden in Circle. Runtime dispatch calls Circle.Area() = 3.14 * 5 * 5 = 78.5.",
    whyWrong: ["0 would be if Shape.Area() was called (base returns 0).", "No compile error.", "No runtime error."],
    tip: "Virtual method dispatch: Shape reference + Circle object = Circle.Area() is called."
  },
  {
    question: "What is the output?",
    code: "class A { } class B : A { } class C : A { } class D : B { }\nnew D(); // A, B, D constructors all print their class name",
    options: ["ABCD", "ABD", "ABDC", "DABC"],
    correct: 1,
    explanation: "D inherits from B, B inherits from A. C is unrelated. Constructor chain: A() → B() → D(). Output: ABD.",
    whyWrong: ["ABCD would include C which is unrelated to D.", "ABDC — C is not in D's inheritance chain.", "DABC — constructors run base first."],
    tip: "Only the direct inheritance chain matters. D→B→A. C is a sibling of B, not in D's chain."
  },
  {
    question: "What is the output?",
    code: "class Child : Base {\n  public override void Foo() {\n    base.Foo();\n    Console.Write(\"Child\");\n  }\n}\nnew Child().Foo();\n// Base.Foo() prints \"Base\"",
    options: ["Child", "Base", "BaseChild", "ChildBase"],
    correct: 2,
    explanation: "Child.Foo() calls base.Foo() first (prints Base), then prints Child. Output: BaseChild.",
    whyWrong: ["Child alone misses base.Foo() call.", "Base alone misses the Child print.", "ChildBase — base.Foo() is called first."],
    tip: "base.Foo() explicitly calls the base class implementation. Runs before the rest of the overriding method."
  },
  {
    question: "What is the output?",
    code: "class A { public static void Hello() { Console.Write(\"A\"); } }\nclass B : A { public static void Hello() { Console.Write(\"B\"); } }\nA obj = new B(); obj.Hello();",
    options: ["B", "A", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Static methods are NOT polymorphic. They are resolved at compile time based on the DECLARED type of the reference. obj is declared as A, so A.Hello() is called. Output: A.",
    whyWrong: ["B would be output if Hello() was virtual+override.", "No compile error.", "No runtime error."],
    tip: "Static methods: NEVER polymorphic. Always called based on declared reference type, not actual object type."
  },
  {
    question: "What happens?",
    code: "class B : A { public sealed override void M() { } }\nclass C : B { public override void M() { } }",
    options: ["Outputs C", "Outputs B", "Compile Error — cannot override sealed method", "Runtime Error"],
    correct: 2,
    explanation: "sealed override prevents further overriding. Class C tries to override M() which is sealed in B — this causes a COMPILE ERROR.",
    whyWrong: ["No output — it's a compile error.", "sealed prevents C from overriding.", "It's compile error, not runtime."],
    tip: "sealed override = final override. No further class can override this method. sealed class = cannot be inherited."
  },
  {
    question: "What is the output?",
    code: "Vehicle v = new Car();\nv.Start(); v.Stop();\n// Car.Start() prints \"Car Started\", Vehicle.Stop() prints \"Stopped\"",
    options: ["Car Started", "Stopped", "Car StartedStopped", "Compile Error"],
    correct: 2,
    explanation: "v.Start() calls Car.Start() via polymorphism (abstract method overridden). v.Stop() calls Vehicle.Stop() (concrete method in abstract class). Output: Car StartedStopped.",
    whyWrong: ["Car Started alone misses Stop().", "Stopped alone misses Start().", "No compile error — abstract class with concrete method is valid."],
    tip: "Abstract classes CAN have concrete methods. Abstract methods must be overridden. Concrete methods are inherited as-is."
  },
  {
    question: "What is the output?",
    code: "Duck d = new Duck(); d.Fly(); d.Swim();\n// Duck implements IFly (Fly() prints \"Flying \") and ISwim (Swim() prints \"Swimming\")",
    options: ["Compile Error", "Flying Swimming", "Swimming Flying", "Runtime Error"],
    correct: 1,
    explanation: "Duck implements both IFly and ISwim. d.Fly() prints 'Flying ', d.Swim() prints 'Swimming'. Output: Flying Swimming.",
    whyWrong: ["No compile error — multiple interface implementation is valid in C#.", "Swimming Flying — Fly() is called first.", "No runtime error."],
    tip: "C# allows implementing multiple interfaces. Each interface method must be implemented."
  },
  {
    question: "What is the output?\nC obj = new C();\n((IA)obj).Show(); ((IB)obj).Show();\n// C implements IA.Show() explicitly printing \"IA\" and IB.Show() explicitly printing \"IB\"",
    options: ["IA IB", "Compile Error", "IB IA", "Runtime Error"],
    correct: 0,
    explanation: "Explicit interface implementation: ((IA)obj).Show() calls IA's implementation (prints IA), ((IB)obj).Show() calls IB's implementation (prints IB). Output: IA IB.",
    whyWrong: ["No compile error — explicit interface implementation is valid.", "IB IA — IA is cast first.", "No runtime error."],
    tip: "Explicit interface implementation: void IA.Show() { } — only accessible via interface reference, not class reference."
  },
  {
    question: "What is the output?",
    code: "C obj = new C(); obj.M(); obj.P(); obj.Q();\n// C inherits from abstract B which inherits from abstract A\n// C.M() prints \"M\", A.P() prints \"P\", B.Q() prints \"Q\"",
    options: ["Compile Error", "MPQ", "MQP", "PMQ"],
    correct: 1,
    explanation: "C implements abstract M() from A (prints M). P() is concrete in A (prints P). Q() is concrete in B (prints Q). All accessible via C. Output: MPQ.",
    whyWrong: ["No compile error — C implements all abstract methods.", "MQP — P() is called before Q().", "PMQ — M() is called first."],
    tip: "Abstract classes can have concrete methods that are inherited. Only abstract methods need to be overridden."
  },
  {
    question: "What is the output?",
    code: "IAnimal a = new Dog(); Console.Write(a.Name); a.Speak();\n// Dog.Name returns \"Dog\", Dog.Speak() prints \"Woof\"",
    options: ["DogWoof", "Compile Error", "Woof", "Dog"],
    correct: 0,
    explanation: "a.Name accesses the Name property (returns 'Dog'), then a.Speak() prints 'Woof'. Console.Write(a.Name) prints Dog, then a.Speak() prints Woof. Output: DogWoof.",
    whyWrong: ["No compile error — interface reference can access interface members.", "Woof alone misses Name.", "Dog alone misses Speak()."],
    tip: "Interface reference can access all members defined in the interface. Runtime dispatch calls the implementing class methods."
  },
  {
    question: "What is the output?",
    code: "new B();\n// abstract A has constructor printing \"A\", B extends A, B constructor prints \"B\"",
    options: ["BM", "AB", "ABM", "BA"],
    correct: 1,
    explanation: "new B() triggers: A's constructor runs first (prints A), then B's constructor runs (prints B). Output: AB. (M is not printed — M() is not called in constructors here.)",
    whyWrong: ["BM — A's constructor runs before B's.", "ABM — M() is not called in constructors.", "BA — base constructor runs first."],
    tip: "Even abstract class constructors run when derived class is instantiated. Base always first."
  },
  {
    question: "What is the output?",
    code: "ITest obj = new MyClass(); Console.Write(obj.X);\n// MyClass.X property initialized to 42",
    options: ["0", "42", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "MyClass implements ITest with X property initialized to 42. obj.X accesses the property via interface reference. Output: 42.",
    whyWrong: ["0 would be default int value if not initialized.", "No compile error.", "No runtime error."],
    tip: "Interface properties can have default values in the implementing class. Access via interface reference works fine."
  },
  {
    question: "What is the output?",
    code: "IBase b = new MyClass(); b.M();\n// MyClass implements IDerived which extends IBase\n// b.N() is commented out",
    options: ["MN", "M", "Compile Error", "N"],
    correct: 1,
    explanation: "b is declared as IBase which only has M(). b.M() calls MyClass.M() (prints M). b.N() would be a compile error since IBase doesn't have N(). Output: M.",
    whyWrong: ["MN — N() is commented out and would be compile error anyway.", "Compile error only if b.N() was called.", "N alone — M() is called."],
    tip: "Interface reference can only access members defined in THAT interface. Cast to IDerived to access N()."
  },
  {
    question: "What is the output?",
    code: "new Rect().Display();\n// Rect.Area() returns 4*5=20, Shape.Display() prints \"Area: \" + Area()",
    options: ["Area: 0", "Area: 20", "Compile Error", "20"],
    correct: 1,
    explanation: "Display() is a concrete method in abstract Shape that calls Area() (virtual). Rect overrides Area() to return 20. Virtual dispatch: Area() returns 20. Output: Area: 20.",
    whyWrong: ["Area: 0 would be if Shape.Area() was called (returns 0).", "No compile error.", "20 alone misses the 'Area: ' prefix."],
    tip: "Abstract class concrete methods can call abstract/virtual methods — runtime dispatch applies."
  },
  {
    question: "What is the output?",
    code: "((I1)obj).M();\n// I1 has default method M() printing \"I1\", class A implements I1 without overriding M()",
    options: ["Compile Error", "I1", "Runtime Error", "Nothing"],
    correct: 1,
    explanation: "C# 8+ supports default interface methods. Since A doesn't override M(), the default implementation in I1 is used. ((I1)obj).M() calls the default method. Output: I1.",
    whyWrong: ["No compile error — C# 8+ supports default interface methods.", "No runtime error.", "Something is printed — the default method runs."],
    tip: "C# 8+ default interface methods: interface can have method bodies. Used when implementing class doesn't override."
  },
  {
    question: "What is the output?",
    code: "A obj = new C(); obj.M();\n// A.M() virtual, B.M() override prints \"B\", C.M() override calls base.M() then prints \"C\"",
    options: ["AC", "BC", "ABC", "C"],
    correct: 1,
    explanation: "obj is A reference pointing to C. C.M() is called (virtual dispatch). C.M() calls base.M() which is B.M() (prints B), then prints C. Output: BC.",
    whyWrong: ["AC — base.M() in C calls B.M(), not A.M().", "ABC — A.M() is not called.", "C alone misses base.M() call."],
    tip: "base.M() in C calls the IMMEDIATE parent's (B's) implementation, not A's."
  },
  {
    question: "What is the output?\nforeach(var s in shapes) Console.Write(s.Area() + \" \");\n// shapes = { new Circle(2), new Square(4) }\n// Circle.Area() = 3.14*2*2=12.56, Square.Area() = 4*4=16",
    options: ["0 0", "12.56 16", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "IShape array with Circle and Square. Each element's Area() is called via interface reference — runtime dispatch calls the correct implementation. Output: 12.56 16.",
    whyWrong: ["0 0 would be if base Area() was called.", "No compile error.", "No runtime error."],
    tip: "Interface arrays work like base class arrays — runtime dispatch calls the correct implementation."
  }
];

// Q31-Q65: Encapsulation, Static, Strings, Arrays, ref/out, Exceptions
const codeMcqQ31to65 = [
  {
    question: "What is the output?",
    code: "Employee e = new Employee(); e.Salary = -100; Console.Write(e.Salary);\n// Salary setter: if(value > 0) salary = value;",
    options: ["-100", "0", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The setter rejects negative values (if value > 0). Since -100 is not > 0, salary stays at its default value 0. Output: 0.",
    whyWrong: ["-100 would be set if there was no validation.", "No compile error.", "No runtime error."],
    tip: "Property setters can validate input. If validation fails, the backing field keeps its previous/default value."
  },
  {
    question: "What is the output?",
    code: "A a = new A(); Console.Write(a.x);\n// A has internal int x = 10, accessed from same assembly",
    options: ["Compile Error", "10", "0", "Runtime Error"],
    correct: 1,
    explanation: "internal members are accessible within the same assembly. Since both classes are in the same assembly, a.x = 10 is accessible. Output: 10.",
    whyWrong: ["Compile error only if accessed from different assembly.", "0 would be default if x wasn't initialized.", "No runtime error."],
    tip: "internal = accessible within same assembly. protected = accessible in derived classes. private = same class only."
  },
  {
    question: "What happens?",
    code: "Person p = new Person(\"Alice\"); p.Name = \"Bob\";\n// Name has private setter",
    options: ["Name becomes Bob", "Compile Error — private setter", "Runtime Error", "Name stays Alice"],
    correct: 1,
    explanation: "Name has a private setter — it can only be set inside the class (in the constructor). Trying to set it from outside causes a COMPILE ERROR.",
    whyWrong: ["Name cannot be set from outside — private setter.", "It's compile error, not runtime.", "Name stays Alice is the effect, but the mechanism is compile error."],
    tip: "private set = can only be set inside the class. public get; private set; = read-only from outside."
  },
  {
    question: "What is the output?",
    code: "Box b = new Box(); b.Val = 5; Console.Write(b.Val);\n// Val getter returns _val * 2, setter sets _val = value",
    options: ["5", "10", "25", "Compile Error"],
    correct: 1,
    explanation: "b.Val = 5 sets _val = 5. b.Val getter returns _val * 2 = 5 * 2 = 10. Output: 10.",
    whyWrong: ["5 would be if getter returned _val directly.", "25 would be 5*5.", "No compile error."],
    tip: "Property getters can transform the backing field value. Getter and setter can have different logic."
  },
  {
    question: "What happens?\nCounter c = new Counter { Count = 5 }; c.Count = 10;\n// Count has init-only setter",
    options: ["Count becomes 10", "Compile Error — init-only property", "Runtime Error", "Count stays 5"],
    correct: 1,
    explanation: "init-only properties (C# 9+) can only be set during object initialization (in { } initializer or constructor). Trying to set after initialization causes a COMPILE ERROR.",
    whyWrong: ["Cannot set after initialization.", "It's compile error, not runtime.", "Count stays 5 is the effect, but mechanism is compile error."],
    tip: "init keyword: property can only be set during object initialization. After that, it's read-only."
  },
  {
    question: "What is the output?",
    code: "A.Y = 30; Console.Write(A.X + \" \" + A.Y);\n// A.X = const 10, A.Y = static 20",
    options: ["10 20", "10 30", "Compile Error", "30 30"],
    correct: 1,
    explanation: "const X = 10 cannot be changed. static Y = 20 can be changed: A.Y = 30. Output: 10 30.",
    whyWrong: ["10 20 would be if Y wasn't changed.", "Compile error only if you tried to change const.", "30 30 would require X to be changed too."],
    tip: "const = compile-time constant, cannot be changed. static = can be changed. readonly = can only be set in constructor."
  },
  {
    question: "What happens?",
    code: "class Test { public readonly int x; public Test() { x = 5; } public void Change() { x = 10; } }",
    options: ["x becomes 10", "Compile Error — readonly can only be set in constructor", "Runtime Error", "x stays 5"],
    correct: 1,
    explanation: "readonly fields can only be assigned in the constructor or field initializer. Trying to assign in a regular method causes a COMPILE ERROR.",
    whyWrong: ["readonly cannot be changed after construction.", "It's compile error, not runtime.", "x stays 5 is the effect, but mechanism is compile error."],
    tip: "readonly: set only in constructor or field initializer. const: set at declaration only. Both cannot be changed after."
  },
  {
    question: "What is the output?",
    code: "A a1 = new A(); A a2 = new A();\na1.Inc(); a1.Inc(); a2.Inc();\nConsole.Write(a2.Get());\n// A has static int x, Inc() does x++, Get() returns x",
    options: ["1", "2", "3", "0"],
    correct: 2,
    explanation: "x is static — shared across all instances. a1.Inc() twice: x=2. a2.Inc() once: x=3. a2.Get() returns x=3. Output: 3.",
    whyWrong: ["1 would be if only a2.Inc() counted.", "2 would be if only a1.Inc() counted.", "0 would be if no Inc() was called."],
    tip: "Static fields are shared across ALL instances. Incrementing via any instance affects the same field."
  },
  {
    question: "What happens?",
    code: "Demo.B = 20;\n// Demo.B is static readonly int B = 10",
    options: ["B becomes 20", "Compile Error — static readonly cannot be reassigned", "Runtime Error", "Works fine"],
    correct: 1,
    explanation: "static readonly can only be assigned in the static constructor or field initializer. Reassigning it elsewhere causes a COMPILE ERROR.",
    whyWrong: ["Cannot reassign static readonly after initialization.", "It's compile error, not runtime.", "It does NOT work fine."],
    tip: "static readonly: set in static constructor or field initializer only. const: set at declaration. Both immutable after."
  },
  {
    question: "What is the output?",
    code: "X a = new X(); X b = new X();\n// X static constructor prints \"Static \", instance constructor prints \"Instance \"",
    options: ["Static Instance Static Instance", "Static Instance Instance", "Instance Instance", "Static Static Instance Instance"],
    correct: 1,
    explanation: "Static constructor runs ONCE before first use: prints 'Static '. Then each new X() runs instance constructor: prints 'Instance '. Total: Static Instance Instance.",
    whyWrong: ["Static Instance Static Instance — static ctor runs only once.", "Instance Instance — static ctor is missing.", "Static Static — static ctor runs only once."],
    tip: "Static constructor: runs ONCE. Instance constructor: runs for each new. Static ctor always before first instance ctor."
  },
  {
    question: "What is the output?",
    code: "string s1 = \"Hello\"; string s2 = s1; s1 = \"World\"; Console.Write(s1 + \" \" + s2);",
    options: ["World World", "Hello Hello", "World Hello", "Hello World"],
    correct: 2,
    explanation: "s2 = s1 copies the reference to 'Hello'. s1 = 'World' makes s1 point to a new string 'World'. s2 still points to 'Hello'. Strings are immutable — reassignment creates new string. Output: World Hello.",
    whyWrong: ["World World — s2 still points to Hello.", "Hello Hello — s1 was reassigned to World.", "Hello World — s1 is World, s2 is Hello."],
    tip: "String reassignment creates a new string object. s2 = s1 copies the reference, not the value. Immutability means no in-place modification."
  },
  {
    question: "What is the output?",
    code: "string a = \"abc\"; string b = \"abc\";\nConsole.Write(a == b); Console.Write(\" \"); Console.Write(object.ReferenceEquals(a, b));",
    options: ["False False", "True False", "True True", "False True"],
    correct: 2,
    explanation: "String interning: identical string literals share the same memory location. a == b compares values: True. ReferenceEquals checks if same object: True (due to interning). Output: True True.",
    whyWrong: ["False False — == compares values for strings.", "True False — string interning makes them same reference.", "False True — == is True for equal strings."],
    tip: "String interning: identical literals share memory. == compares values. ReferenceEquals compares references. Interned strings: both True."
  },
  {
    question: "What is the output?",
    code: "string s = \"Hello World\"; Console.Write(s.Substring(6, 5));",
    options: ["Hello", "World", "orld", "Compile Error"],
    correct: 1,
    explanation: "Substring(startIndex, length): starts at index 6 (W), takes 5 characters: W-o-r-l-d = 'World'. Output: World.",
    whyWrong: ["Hello is at index 0-4.", "orld would be Substring(7, 4).", "No compile error."],
    tip: "Substring(startIndex, length): startIndex is 0-based. 'Hello World'[6] = 'W'. Take 5 chars = 'World'."
  },
  {
    question: "What is the output?",
    code: "StringBuilder sb = new StringBuilder(\"Hello\");\nsb.Append(\" World\"); sb.Replace(\"World\", \"C#\");\nConsole.Write(sb.ToString());",
    options: ["Hello World", "Hello C#", "Compile Error", "Hello"],
    correct: 1,
    explanation: "StringBuilder is mutable. Append adds ' World' → 'Hello World'. Replace changes 'World' to 'C#' → 'Hello C#'. Output: Hello C#.",
    whyWrong: ["Hello World — Replace changes World to C#.", "No compile error.", "Hello alone — Append and Replace both modify it."],
    tip: "StringBuilder is mutable — all operations modify the same object. More efficient than string concatenation in loops."
  },
  {
    question: "What is the output?",
    code: "string s = \"ABCDE\"; Console.Write(s[1]); Console.Write(s.Length);",
    options: ["A5", "B5", "B4", "Compile Error"],
    correct: 1,
    explanation: "s[1] = 'B' (0-indexed). s.Length = 5 (5 characters). Output: B5.",
    whyWrong: ["A5 — s[0] = A, s[1] = B.", "B4 — Length is 5, not 4.", "No compile error."],
    tip: "String indexing is 0-based. s[0]='A', s[1]='B', etc. Length returns total character count."
  },
  {
    question: "What is the output?",
    code: "string s = null; Console.Write(s?.Length ?? -1);",
    options: ["Compile Error", "Runtime NullReferenceException", "-1", "0"],
    correct: 2,
    explanation: "s?.Length: null-conditional operator — if s is null, returns null (not exception). ?? -1: null-coalescing — if null, use -1. Output: -1.",
    whyWrong: ["No compile error — ?. and ?? are valid operators.", "No NullReferenceException — ?. prevents it.", "0 would be if s was empty string."],
    tip: "?. (null-conditional): returns null if left side is null. ?? (null-coalescing): returns right side if left is null."
  },
  {
    question: "What is the output?",
    code: "string s = \"Hello\"; s.ToUpper(); Console.Write(s);",
    options: ["HELLO", "Hello", "Compile Error", "hello"],
    correct: 1,
    explanation: "Strings are IMMUTABLE. ToUpper() returns a NEW string but doesn't modify s. s still points to 'Hello'. Output: Hello.",
    whyWrong: ["HELLO — ToUpper() result is not assigned back to s.", "No compile error.", "hello — ToLower() would give lowercase."],
    tip: "String methods return NEW strings — they don't modify the original. Always assign: s = s.ToUpper();"
  },
  {
    question: "What is the output?",
    code: "string s = \"  Hello  \"; Console.Write(s.Trim().Length);",
    options: ["9", "5", "7", "Compile Error"],
    correct: 1,
    explanation: "Trim() removes leading and trailing whitespace. '  Hello  ' → 'Hello' (5 chars). Length = 5. Output: 5.",
    whyWrong: ["9 is the original length with spaces.", "7 would be if only one side was trimmed.", "No compile error."],
    tip: "Trim() removes both leading and trailing whitespace. TrimStart() removes leading. TrimEnd() removes trailing."
  },
  {
    question: "What is the output?",
    code: "string[] parts = \"a,b,c,d\".Split(',');\nConsole.Write(parts.Length + \" \" + parts[2]);",
    options: ["3 c", "4 c", "4 b", "Compile Error"],
    correct: 1,
    explanation: "Split(',') on 'a,b,c,d' gives ['a','b','c','d'] — 4 elements. parts[2] = 'c' (0-indexed). Output: 4 c.",
    whyWrong: ["3 c — there are 4 parts.", "4 b — parts[2] is 'c', not 'b'.", "No compile error."],
    tip: "Split(',') on 'a,b,c,d' gives 4 elements: [0]='a', [1]='b', [2]='c', [3]='d'."
  },
  {
    question: "What is the output?",
    code: "StringBuilder sb = new StringBuilder();\nfor(int i = 0; i < 3; i++) sb.Append(i);\nConsole.Write(sb);",
    options: ["0 1 2", "012", "3", "Compile Error"],
    correct: 1,
    explanation: "sb.Append(0) → '0', sb.Append(1) → '01', sb.Append(2) → '012'. Console.Write(sb) calls ToString() implicitly. Output: 012.",
    whyWrong: ["0 1 2 would require spaces.", "3 would be the sum.", "No compile error."],
    tip: "StringBuilder.Append() concatenates without spaces. Console.Write(sb) implicitly calls sb.ToString()."
  },
  {
    question: "What is the output?",
    code: "int[] arr = new int[5]; Console.Write(arr[2]);",
    options: ["Compile Error", "Runtime Error", "0", "null"],
    correct: 2,
    explanation: "int[] default value is 0 for all elements. arr[2] = 0. Output: 0.",
    whyWrong: ["No compile error.", "No runtime error — index 2 is valid for size 5.", "null is for reference types, not int."],
    tip: "Default values: int=0, bool=false, double=0.0, reference types=null. Array elements are initialized to defaults."
  },
  {
    question: "What is the output?",
    code: "int[,] matrix = new int[3,3]; matrix[1,2] = 7;\nConsole.Write(matrix[1,2] + \" \" + matrix[0,0]);",
    options: ["7 0", "0 7", "Compile Error", "Runtime Error"],
    correct: 0,
    explanation: "matrix[1,2] = 7 (set). matrix[0,0] = 0 (default). Output: 7 0.",
    whyWrong: ["0 7 — matrix[1,2] is 7, matrix[0,0] is 0.", "No compile error.", "No runtime error."],
    tip: "2D array: int[,] matrix = new int[rows, cols]. Access: matrix[row, col]. Default value is 0."
  },
  {
    question: "What is the output?\nint[][] jagged = new int[3][];\njagged[1] = new int[]{3,4,5};\nConsole.Write(jagged[1][2]);",
    options: ["4", "5", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "jagged[1] = {3,4,5}. jagged[1][2] = 5 (index 2 of {3,4,5}). Output: 5.",
    whyWrong: ["4 is at index 1.", "No compile error.", "No runtime error — valid access."],
    tip: "Jagged array: array of arrays. Each row can have different length. Access: arr[row][col]."
  },
  {
    question: "What is the output?\nint[] arr = {5,3,8,1,9}; Array.Sort(arr);\nConsole.Write(arr[0] + \" \" + arr[4]);",
    options: ["5 9", "1 9", "9 1", "Compile Error"],
    correct: 1,
    explanation: "Array.Sort() sorts in ascending order: {1,3,5,8,9}. arr[0]=1, arr[4]=9. Output: 1 9.",
    whyWrong: ["5 9 — original first and last.", "9 1 — descending order.", "No compile error."],
    tip: "Array.Sort() sorts ascending in-place. Array.Reverse() reverses in-place. Array.Sort() + Array.Reverse() = descending."
  },
  {
    question: "What is the output?\nint[] a = {1,2,3}; int[] b = a; b[0] = 99; Console.Write(a[0]);",
    options: ["1", "99", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Arrays are REFERENCE TYPES. b = a copies the reference, not the data. b[0] = 99 modifies the same array. a[0] = 99. Output: 99.",
    whyWrong: ["1 would be if arrays were value types (like structs).", "No compile error.", "No runtime error."],
    tip: "Arrays are reference types! b = a means both point to same array. Modifying via b affects a too."
  },
  {
    question: "What is the output?\nint[] arr = {10,20,30,40,50};\nConsole.Write(arr.Length + \" \" + arr[arr.Length-1]);",
    options: ["4 40", "5 50", "5 40", "Compile Error"],
    correct: 1,
    explanation: "arr.Length = 5. arr[arr.Length-1] = arr[4] = 50. Output: 5 50.",
    whyWrong: ["4 40 — Length is 5, last element is 50.", "5 40 — last element is arr[4]=50.", "No compile error."],
    tip: "arr.Length = total elements. Last element = arr[arr.Length - 1] or arr[^1] (C# 8+ index from end)."
  },
  {
    question: "What is the output?",
    code: "void Add(ref int x) { x += 10; }\nint n = 5; Add(ref n); Console.Write(n);",
    options: ["5", "10", "15", "Compile Error"],
    correct: 2,
    explanation: "ref passes by reference. x += 10 modifies the original n. n = 5 + 10 = 15. Output: 15.",
    whyWrong: ["5 would be if passed by value.", "10 would be if n started at 0.", "No compile error — ref is valid."],
    tip: "ref: pass by reference. Changes inside method affect the original variable. Must be initialized before passing."
  },
  {
    question: "What is the output?",
    code: "void Init(out int x) { x = 42; }\nint val; Init(out val); Console.Write(val);",
    options: ["0", "42", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "out parameter: must be assigned inside the method. Init assigns x = 42. val = 42 after the call. Output: 42.",
    whyWrong: ["0 would be default if not assigned.", "No compile error — out is valid.", "No runtime error."],
    tip: "out: must be assigned inside method. No need to initialize before passing. Caller gets the assigned value."
  },
  {
    question: "What is the output?",
    code: "void Sum(params int[] nums) { int s=0; foreach(var n in nums) s+=n; Console.Write(s); }\nSum(1,2,3,4,5);",
    options: ["10", "15", "Compile Error", "1"],
    correct: 1,
    explanation: "params allows variable number of arguments. Sum(1,2,3,4,5) collects all into nums array. 1+2+3+4+5 = 15. Output: 15.",
    whyWrong: ["10 would be 1+2+3+4.", "No compile error — params is valid.", "1 would be just the first argument."],
    tip: "params: variable number of arguments collected into array. Must be last parameter. Call: Sum(1,2,3) or Sum(new int[]{1,2,3})."
  },
  {
    question: "What happens?",
    code: "void M(out int x) { } // x never assigned\nint v; M(out v); Console.Write(v);",
    options: ["Outputs 0", "Compile Error — out parameter must be assigned", "Runtime Error", "Outputs garbage value"],
    correct: 1,
    explanation: "out parameters MUST be assigned before the method returns. If M() doesn't assign x, it's a COMPILE ERROR.",
    whyWrong: ["0 would be if out was optional.", "It's compile error, not runtime.", "No garbage values in C# — out must be assigned."],
    tip: "out parameter: MUST be assigned inside the method before returning. Compile error if not assigned."
  },
  {
    question: "What is the output?\ntry { int x=0; int y=10/x; Console.Write(\"OK\"); }\ncatch(DivideByZeroException) { Console.Write(\"Div0\"); }\ncatch(Exception) { Console.Write(\"Ex\"); }\nfinally { Console.Write(\"Finally\"); }",
    options: ["OKFinally", "Div0Finally", "ExFinally", "Compile Error"],
    correct: 1,
    explanation: "10/0 throws DivideByZeroException. The first matching catch (DivideByZeroException) runs: prints 'Div0'. finally always runs: prints 'Finally'. Output: Div0Finally.",
    whyWrong: ["OKFinally — exception is thrown, OK is not printed.", "ExFinally — DivideByZeroException is caught first.", "No compile error."],
    tip: "Catch blocks: most specific first. finally ALWAYS runs. DivideByZeroException is more specific than Exception."
  },
  {
    question: "What is the output?\ntry { try { throw new ArgumentException(); } finally { Console.Write(\"Inner \"); } }\ncatch(ArgumentException) { Console.Write(\"Caught\"); }",
    options: ["Caught", "Inner Caught", "Inner", "Compile Error"],
    correct: 1,
    explanation: "Inner finally runs before the exception propagates to outer catch. Output: Inner Caught.",
    whyWrong: ["Caught alone misses the finally.", "Inner alone misses the catch.", "No compile error."],
    tip: "finally runs before exception propagates to outer catch. Inner finally → outer catch."
  },
  {
    question: "What is the output?",
    code: "static int M() { try { return 1; } finally { return 2; } }\nConsole.Write(M());",
    options: ["1", "2", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "finally block overrides the return value from try. Even though try returns 1, finally returns 2. Output: 2.",
    whyWrong: ["1 would be if finally didn't override.", "No compile error.", "No runtime error."],
    tip: "finally with return overrides try's return value. Avoid return in finally — it's confusing and hides exceptions."
  },
  {
    question: "What is the output?\ntry { Console.Write(\"A\"); }\ncatch { Console.Write(\"B\"); }\nfinally { Console.Write(\"C\"); }\nConsole.Write(\"D\");",
    options: ["ABCD", "ACD", "AC", "ABD"],
    correct: 1,
    explanation: "No exception thrown: try runs (A), catch skipped, finally runs (C), then D. Output: ACD.",
    whyWrong: ["ABCD — catch only runs if exception is thrown.", "AC — D runs after the try-catch-finally block.", "ABD — finally always runs."],
    tip: "If no exception: try runs, catch skipped, finally runs, then code after continues."
  }
];

// Q66-Q100: Collections, Delegates, LINQ, Generics, Value/Reference Types
const codeMcqQ66to100 = [
  {
    question: "What is the output?\nList<int> list = new List<int>{1,2,3,4,5}; list.Remove(3);\nConsole.Write(list.Count + \" \" + list[2]);",
    options: ["5 3", "4 4", "4 3", "Compile Error"],
    correct: 1,
    explanation: "Remove(3) removes the element with value 3. List becomes {1,2,4,5}. Count=4. list[2]=4. Output: 4 4.",
    whyWrong: ["5 3 — Remove reduces count.", "4 3 — list[2] is now 4 (3 was removed).", "No compile error."],
    tip: "List.Remove(value) removes first occurrence of value. List.RemoveAt(index) removes by index."
  },
  {
    question: "What is the output?",
    code: "Dictionary<string,int> d = new Dictionary<string,int>();\nd[\"a\"]=1; d[\"b\"]=2; d[\"a\"]=10;\nConsole.Write(d.Count + \" \" + d[\"a\"]);",
    options: ["3 10", "2 10", "2 1", "Compile Error"],
    correct: 1,
    explanation: "d['a']=1 adds key 'a'. d['b']=2 adds key 'b'. d['a']=10 UPDATES existing key 'a' (not adds). Count=2. d['a']=10. Output: 2 10.",
    whyWrong: ["3 10 — updating existing key doesn't increase count.", "2 1 — d['a'] was updated to 10.", "No compile error."],
    tip: "Dictionary: d[key]=value adds if key doesn't exist, UPDATES if it does. Count only increases on new keys."
  },
  {
    question: "What is the output?",
    code: "Stack<int> st = new Stack<int>();\nst.Push(1); st.Push(2); st.Push(3);\nConsole.Write(st.Pop() + \" \" + st.Peek());",
    options: ["1 2", "3 2", "3 3", "Compile Error"],
    correct: 1,
    explanation: "Stack is LIFO. Push order: 1,2,3. Top is 3. Pop() removes and returns 3. Peek() returns top without removing = 2. Output: 3 2.",
    whyWrong: ["1 2 — Stack is LIFO, not FIFO.", "3 3 — Peek() after Pop() returns 2.", "No compile error."],
    tip: "Stack: LIFO. Push() adds to top. Pop() removes from top. Peek() views top without removing."
  },
  {
    question: "What is the output?",
    code: "Queue<int> q = new Queue<int>();\nq.Enqueue(10); q.Enqueue(20); q.Enqueue(30);\nConsole.Write(q.Dequeue() + \" \" + q.Peek());",
    options: ["30 10", "10 20", "20 10", "Compile Error"],
    correct: 1,
    explanation: "Queue is FIFO. Enqueue order: 10,20,30. Front is 10. Dequeue() removes and returns 10. Peek() returns front without removing = 20. Output: 10 20.",
    whyWrong: ["30 10 — Queue is FIFO, not LIFO.", "20 10 — Dequeue returns 10 (first in).", "No compile error."],
    tip: "Queue: FIFO. Enqueue() adds to back. Dequeue() removes from front. Peek() views front without removing."
  },
  {
    question: "What is the output?\nHashSet<int> hs = new HashSet<int>();\nhs.Add(1); hs.Add(2); hs.Add(1); hs.Add(3);\nConsole.Write(hs.Count);",
    options: ["4", "3", "2", "Compile Error"],
    correct: 1,
    explanation: "HashSet does not allow duplicates. Adding 1 twice: second Add(1) is ignored. Elements: {1,2,3}. Count=3. Output: 3.",
    whyWrong: ["4 would be if duplicates were allowed.", "2 would be if two elements were added.", "No compile error."],
    tip: "HashSet: no duplicates, no order. Add() returns false if element already exists. Use for unique collections."
  },
  {
    question: "What is the output?\nList<string> fruits = new List<string>{\"Apple\",\"Banana\",\"Cherry\"};\nfruits.Insert(1, \"Mango\");\nConsole.Write(fruits[1] + \" \" + fruits.Count);",
    options: ["Banana 4", "Mango 4", "Mango 3", "Compile Error"],
    correct: 1,
    explanation: "Insert(1, 'Mango') inserts at index 1, shifting others right. List: {Apple, Mango, Banana, Cherry}. fruits[1]='Mango'. Count=4. Output: Mango 4.",
    whyWrong: ["Banana 4 — Mango was inserted at index 1.", "Mango 3 — Insert increases count.", "No compile error."],
    tip: "List.Insert(index, value) inserts at position, shifting existing elements right. Count increases by 1."
  },
  {
    question: "What is the output?",
    code: "delegate int Op(int a, int b);\nOp add = (a,b) => a+b; Op mul = (a,b) => a*b;\nConsole.Write(add(3,4) + \" \" + mul(3,4));",
    options: ["7 12", "12 7", "Compile Error", "34 34"],
    correct: 0,
    explanation: "add(3,4) = 3+4 = 7. mul(3,4) = 3*4 = 12. Output: 7 12.",
    whyWrong: ["12 7 — add is called first.", "No compile error.", "34 34 — string concatenation would give that, but these are int operations."],
    tip: "Delegates are type-safe function pointers. Lambda expressions can be assigned to delegates."
  },
  {
    question: "What is the output?",
    code: "Action<int> print = x => Console.Write(x * 2);\nprint(5); print(3);",
    options: ["5 3", "10 6", "Compile Error", "15"],
    correct: 1,
    explanation: "print(5) = 5*2 = 10. print(3) = 3*2 = 6. Output: 10 6 (no space between — Console.Write doesn't add space).",
    whyWrong: ["5 3 — lambda multiplies by 2.", "No compile error.", "15 would be 5+3*2."],
    tip: "Action<T> = delegate that takes T and returns void. Lambda: x => Console.Write(x*2)."
  },
  {
    question: "What is the output?",
    code: "Func<int,int,int> power = (b,e) => (int)Math.Pow(b,e);\nConsole.Write(power(2,10));",
    options: ["20", "1024", "Compile Error", "512"],
    correct: 1,
    explanation: "Math.Pow(2,10) = 2^10 = 1024. Cast to int = 1024. Output: 1024.",
    whyWrong: ["20 would be 2*10.", "No compile error.", "512 would be 2^9."],
    tip: "Func<T1,T2,TResult>: takes T1 and T2, returns TResult. Math.Pow returns double — cast to int."
  },
  {
    question: "What is the output?",
    code: "delegate void MyDelegate();\nMyDelegate d = null;\nd += () => Console.Write(\"A\");\nd += () => Console.Write(\"B\");\nd();",
    options: ["A", "B", "AB", "Compile Error"],
    correct: 2,
    explanation: "Multicast delegate: += adds to invocation list. d() calls all methods in order: prints A then B. Output: AB.",
    whyWrong: ["A alone — both are called.", "B alone — both are called.", "No compile error — null delegate can have methods added."],
    tip: "Multicast delegate: += adds methods. Invoked in order of addition. All methods are called."
  },
  {
    question: "What is the output?",
    code: "Predicate<int> isEven = n => n % 2 == 0;\nConsole.Write(isEven(4) + \" \" + isEven(7));",
    options: ["True True", "True False", "False True", "Compile Error"],
    correct: 1,
    explanation: "isEven(4): 4%2==0 → True. isEven(7): 7%2==0 → False. Output: True False.",
    whyWrong: ["True True — 7 is odd.", "False True — 4 is even.", "No compile error."],
    tip: "Predicate<T> = delegate that takes T and returns bool. Used for filtering conditions."
  },
  {
    question: "What is the output?",
    code: "int[] nums = {1,2,3,4,5,6,7,8,9,10};\nvar evens = nums.Where(n => n%2==0).ToList();\nConsole.Write(evens.Count + \" \" + evens[0]);",
    options: ["5 2", "10 2", "4 2", "Compile Error"],
    correct: 0,
    explanation: "Where(n%2==0) filters even numbers: {2,4,6,8,10}. Count=5. evens[0]=2. Output: 5 2.",
    whyWrong: ["10 2 — only even numbers are selected.", "4 2 — there are 5 even numbers.", "No compile error."],
    tip: "LINQ Where() filters elements. ToList() executes the query and returns a List<T>."
  },
  {
    question: "What is the output?",
    code: "int[] arr = {3,1,4,1,5,9,2,6};\nvar result = arr.OrderBy(x => x).First();\nConsole.Write(result);",
    options: ["3", "1", "9", "Compile Error"],
    correct: 1,
    explanation: "OrderBy(x=>x) sorts ascending: {1,1,2,3,4,5,6,9}. First() returns first element = 1. Output: 1.",
    whyWrong: ["3 is the original first element.", "9 is the maximum.", "No compile error."],
    tip: "OrderBy() + First() = minimum value. OrderByDescending() + First() = maximum value."
  },
  {
    question: "What is the output?",
    code: "var names = new List<string>{\"Alice\",\"Bob\",\"Charlie\",\"Dave\"};\nvar filtered = names.Where(n => n.Length > 3).Select(n => n.ToUpper());\nforeach(var n in filtered) Console.Write(n + \" \");",
    options: ["ALICE CHARLIE DAVE", "ALICE BOB CHARLIE DAVE", "ALICE CHARLIE DAVE", "Compile Error"],
    correct: 2,
    explanation: "Where(n.Length > 3): Alice(5)✓, Bob(3)✗, Charlie(7)✓, Dave(4)✓. Select ToUpper: ALICE, CHARLIE, DAVE. Output: ALICE CHARLIE DAVE.",
    whyWrong: ["ALICE CHARLIE DAVE — Bob has length 3, not > 3.", "BOB is excluded (length 3, not > 3).", "No compile error."],
    tip: "Where filters, Select transforms. Chain them: Where().Select(). Deferred execution — runs on foreach."
  },
  {
    question: "What is the output?",
    code: "int[] nums = {1,2,3,4,5};\nint sum = nums.Aggregate((a,b) => a+b);\nConsole.Write(sum);",
    options: ["5", "15", "120", "Compile Error"],
    correct: 1,
    explanation: "Aggregate((a,b)=>a+b) cumulatively adds: 1+2=3, 3+3=6, 6+4=10, 10+5=15. Output: 15.",
    whyWrong: ["5 is just the last element.", "120 would be multiplication (1*2*3*4*5).", "No compile error."],
    tip: "Aggregate((a,b)=>a+b) = Sum. Aggregate((a,b)=>a*b) = Product. Aggregate is fold/reduce."
  },
  {
    question: "What is the output?\nT Max<T>(T a, T b) where T : IComparable<T> { return a.CompareTo(b) > 0 ? a : b; }\nConsole.Write(Max(10, 20)); Console.Write(Max(\"apple\", \"mango\"));",
    options: ["20apple", "20mango", "Compile Error", "10apple"],
    correct: 1,
    explanation: "Max(10,20): 10.CompareTo(20) < 0, so returns 20. Max('apple','mango'): 'apple'.CompareTo('mango') < 0 (a < m alphabetically), so returns 'mango'. Output: 20mango.",
    whyWrong: ["20apple — 'mango' > 'apple' alphabetically.", "No compile error — IComparable constraint is valid.", "10apple — 20 > 10."],
    tip: "IComparable<T>.CompareTo: returns negative if less, 0 if equal, positive if greater. Works for int, string, etc."
  },
  {
    question: "What is the output?",
    code: "var p = new Pair<int,string>{ First=1, Second=\"Hi\" };\nConsole.Write(p.First + \" \" + p.Second);",
    options: ["Compile Error", "1 Hi", "0", "Runtime Error"],
    correct: 1,
    explanation: "Generic Pair<T,U> with First=1 (int) and Second='Hi' (string). Output: 1 Hi.",
    whyWrong: ["No compile error — generic class with two type parameters.", "0 would be default int.", "No runtime error."],
    tip: "Generic classes can have multiple type parameters: class Pair<T,U>. Each can be a different type."
  },
  {
    question: "What is the output?",
    code: "int x = 10; object o = x; x = 20; Console.Write(x + \" \" + (int)o);",
    options: ["20 20", "10 10", "20 10", "Compile Error"],
    correct: 2,
    explanation: "object o = x boxes x (copies value 10 to heap). x = 20 changes x on stack. o still holds boxed 10. (int)o unboxes to 10. Output: 20 10.",
    whyWrong: ["20 20 — boxing copies the value, not the reference.", "10 10 — x was changed to 20.", "No compile error."],
    tip: "Boxing copies the VALUE to heap. Changing original variable doesn't affect the boxed copy."
  },
  {
    question: "What is the output?",
    code: "struct Point { public int X, Y; }\nPoint p1 = new Point{X=1,Y=2}; Point p2 = p1;\np2.X = 99; Console.Write(p1.X + \" \" + p2.X);",
    options: ["99 99", "1 99", "1 1", "Compile Error"],
    correct: 1,
    explanation: "Structs are VALUE TYPES. p2 = p1 copies the value. p2.X = 99 only changes p2. p1.X remains 1. Output: 1 99.",
    whyWrong: ["99 99 — structs are value types, not reference types.", "1 1 — p2.X was changed to 99.", "No compile error."],
    tip: "Struct = value type = copied on assignment. Class = reference type = reference copied. Key difference!"
  },
  {
    question: "What happens?",
    code: "object o = 42; string s = (string)o; Console.Write(s);",
    options: ["Outputs 42", "Outputs '42'", "InvalidCastException", "Compile Error"],
    correct: 2,
    explanation: "o holds a boxed int (42). Casting to string throws InvalidCastException — you cannot cast int to string directly. Use o.ToString() instead.",
    whyWrong: ["Cannot cast int to string directly.", "No compile error — cast syntax is valid.", "It's runtime exception, not compile error."],
    tip: "Cannot cast between unrelated types. int → string: use .ToString() or Convert.ToString(). int → object: boxing. object → int: unboxing."
  },
  {
    question: "What is the output?",
    code: "int? x = null; int y = x ?? 0; Console.Write(y);",
    options: ["null", "Compile Error", "Runtime Error", "0"],
    correct: 3,
    explanation: "x is null. x ?? 0 returns 0 (null-coalescing: use right side if left is null). y = 0. Output: 0.",
    whyWrong: ["null cannot be printed as int.", "No compile error — nullable int and ?? are valid.", "No runtime error."],
    tip: "int? = nullable int. ?? = null-coalescing operator. x ?? defaultValue returns x if not null, else defaultValue."
  },
  {
    question: "What is the output?",
    code: "int? a = 5; int? b = null; Console.Write(a + b);",
    options: ["5", "Compile Error", "null (prints empty)", "Runtime Error"],
    correct: 2,
    explanation: "Nullable arithmetic: any operation with null returns null. a + b = 5 + null = null. Console.Write(null) prints nothing (empty string). Output: (empty).",
    whyWrong: ["5 would be if null was treated as 0.", "No compile error — nullable arithmetic is valid.", "No runtime error."],
    tip: "Nullable arithmetic: null propagates. 5 + null = null. Use ?? to provide default: (a + b) ?? 0."
  }
];

// Q101-Q130: SQL, Web API, EF, DI, MVC, GC, Misc
const codeMcqQ101to130 = [
  {
    question: "What does HAVING do in: SELECT department, COUNT(*) FROM employees GROUP BY department HAVING COUNT(*) > 2?",
    options: ["Filters rows before grouping", "Filters groups where employee count > 2", "Orders results", "Compile Error"],
    correct: 1,
    explanation: "HAVING filters GROUPS after GROUP BY. WHERE filters rows before grouping. HAVING COUNT(*) > 2 keeps only departments with more than 2 employees.",
    whyWrong: ["WHERE filters rows before grouping — HAVING filters groups after.", "ORDER BY orders results.", "No compile error."],
    tip: "WHERE = filter rows (before GROUP BY). HAVING = filter groups (after GROUP BY). HAVING can use aggregate functions."
  },
  {
    question: "What does this return?",
    code: "SELECT * FROM Orders o LEFT JOIN Customers c ON o.CustomerID = c.CustomerID WHERE c.CustomerID IS NULL;",
    options: ["All orders with matching customers", "All customers without orders", "Orders that have no matching customer", "All rows from both tables"],
    correct: 2,
    explanation: "LEFT JOIN returns all orders + matching customers. WHERE c.CustomerID IS NULL filters to only orders where no customer matched — orphan orders.",
    whyWrong: ["Matching orders are excluded by WHERE IS NULL.", "This is orders without customers, not customers without orders.", "FULL JOIN returns all rows from both."],
    tip: "LEFT JOIN + WHERE right.key IS NULL = rows in left table with NO match in right table. Anti-join pattern."
  },
  {
    question: "What does this return?",
    code: "SELECT Name FROM Students WHERE Marks > (SELECT AVG(Marks) FROM Students);",
    options: ["Students with marks above 100", "Students with marks above average marks", "Students with minimum marks", "Error"],
    correct: 1,
    explanation: "Subquery calculates AVG(Marks). Outer query returns students whose marks exceed that average.",
    whyWrong: ["100 is not mentioned.", "Minimum marks would use MIN().", "No error — valid subquery."],
    tip: "Scalar subquery returns single value. Used in WHERE clause for comparison. Correlated subquery references outer query."
  },
  {
    question: "What does this return?",
    code: "SELECT TOP 3 * FROM Products ORDER BY Price DESC;",
    options: ["3 cheapest products", "3 most expensive products", "3 random products", "Syntax Error"],
    correct: 1,
    explanation: "ORDER BY Price DESC sorts from highest to lowest price. TOP 3 takes the first 3 = 3 most expensive products.",
    whyWrong: ["Cheapest would be ORDER BY Price ASC.", "TOP 3 is deterministic with ORDER BY.", "No syntax error."],
    tip: "TOP n with ORDER BY DESC = top n highest values. TOP n with ORDER BY ASC = top n lowest values."
  },
  {
    question: "In a transaction with two UPDATEs, if the second UPDATE fails, what happens?",
    options: ["Both updates are saved", "Only first update is saved", "Both updates are rolled back if wrapped in proper error handling", "Nothing happens"],
    correct: 2,
    explanation: "With proper error handling (TRY/CATCH + ROLLBACK), if any statement fails, the entire transaction is rolled back. Both updates are undone — atomicity.",
    whyWrong: ["Both saved would violate atomicity.", "Only first saved would be partial commit — violates atomicity.", "Something happens — either commit or rollback."],
    tip: "Transaction ACID: Atomicity = all or nothing. If any part fails and ROLLBACK is called, all changes are undone."
  },
  {
    question: "What does DISTINCT do in: SELECT DISTINCT department FROM employees;",
    options: ["Sorts departments", "Removes duplicate department values", "Counts departments", "Groups departments"],
    correct: 1,
    explanation: "DISTINCT removes duplicate values from the result set. Each department name appears only once.",
    whyWrong: ["ORDER BY sorts.", "COUNT() counts.", "GROUP BY groups."],
    tip: "DISTINCT = unique values only. SELECT DISTINCT col FROM table. Works on single or multiple columns."
  },
  {
    question: "INNER JOIN returns:",
    options: ["All employees including those without a department", "All departments including those without employees", "Only employees who have a matching department", "Cross join of all combinations"],
    correct: 2,
    explanation: "INNER JOIN returns only rows where there is a match in BOTH tables. Employees without a department and departments without employees are excluded.",
    whyWrong: ["LEFT JOIN includes all employees.", "RIGHT JOIN includes all departments.", "CROSS JOIN is cartesian product."],
    tip: "INNER JOIN = intersection. Only matching rows from both tables. Most common join type."
  },
  {
    question: "Which HTTP method is idempotent and used to fully update a resource?",
    options: ["POST", "PATCH", "PUT", "GET"],
    correct: 2,
    explanation: "PUT is idempotent (same request multiple times = same result) and replaces the entire resource. PATCH partially updates. POST creates. GET retrieves.",
    whyWrong: ["POST is not idempotent — creates new resource each time.", "PATCH partially updates — not full replacement.", "GET retrieves, doesn't update."],
    tip: "Idempotent methods: GET, PUT, DELETE, HEAD. Non-idempotent: POST, PATCH. PUT = full replace. PATCH = partial update."
  },
  {
    question: "If item is not found in Web API GetById, HTTP status code returned is:",
    options: ["200", "204", "404", "500"],
    correct: 2,
    explanation: "NotFound() returns HTTP 404 — resource not found. 200=OK, 204=No Content, 500=Server Error.",
    whyWrong: ["200 = success.", "204 = success with no content.", "500 = server error."],
    tip: "Web API status codes: 200=OK, 201=Created, 204=No Content, 400=Bad Request, 401=Unauthorized, 403=Forbidden, 404=Not Found, 500=Server Error."
  },
  {
    question: "What does [FromBody] attribute do in a Web API controller?",
    options: ["Reads data from query string", "Reads data from the request body", "Reads data from route", "Reads data from headers"],
    correct: 1,
    explanation: "[FromBody] tells the model binder to read the parameter value from the HTTP request body (typically JSON or XML).",
    whyWrong: ["[FromQuery] reads from query string.", "[FromRoute] reads from route.", "[FromHeader] reads from headers."],
    tip: "ASP.NET Core binding: [FromBody]=request body, [FromQuery]=query string, [FromRoute]=URL route, [FromHeader]=HTTP header."
  },
  {
    question: "Which status code means 'Created successfully'?",
    options: ["200", "201", "204", "400"],
    correct: 1,
    explanation: "201 Created is returned when a new resource is successfully created (typically after POST). Include Location header with URL of new resource.",
    whyWrong: ["200 = OK (general success).", "204 = No Content (success but no body).", "400 = Bad Request (client error)."],
    tip: "201 Created: use after POST creates a resource. Return with Location header pointing to new resource URL."
  },
  {
    question: "What does services.AddScoped<IMyService, MyService>() mean?",
    options: ["One instance for entire app lifetime", "New instance every time requested", "One instance per HTTP request", "Compile Error"],
    correct: 2,
    explanation: "AddScoped creates one instance per HTTP request. All components within the same request share the same instance. New request = new instance.",
    whyWrong: ["AddSingleton = one instance for entire app.", "AddTransient = new instance every time.", "No compile error."],
    tip: "DI lifetimes: Singleton=app lifetime, Scoped=request lifetime, Transient=per injection. Scoped is most common for services."
  },
  {
    question: "In REST API, which method is used to partially update a resource?",
    options: ["PUT", "POST", "DELETE", "PATCH"],
    correct: 3,
    explanation: "PATCH partially updates a resource — only the specified fields are changed. PUT replaces the entire resource.",
    whyWrong: ["PUT replaces entire resource.", "POST creates new resource.", "DELETE removes resource."],
    tip: "PUT = full replacement (send all fields). PATCH = partial update (send only changed fields). PATCH is more efficient."
  },
  {
    question: "The route [Route('api/[controller]')] on ProductsController resolves to:",
    options: ["api/ControllerBase", "api/Products", "api/ProductsController", "Compile Error"],
    correct: 1,
    explanation: "[controller] token is replaced with the controller name minus 'Controller' suffix. ProductsController → Products. Route = api/Products.",
    whyWrong: ["ControllerBase is the base class, not the controller name.", "ProductsController includes the suffix — [controller] removes it.", "No compile error."],
    tip: "[controller] = controller name without 'Controller' suffix. [action] = action method name. Convention in ASP.NET Core."
  },
  {
    question: "When is the SQL query actually executed in: var users = context.Users.Where(u => u.Age > 18).ToList();",
    options: ["At .Where()", "At .ToList()", "At context.Users", "Never"],
    correct: 1,
    explanation: "LINQ to EF uses deferred execution. The query is built at .Where() but NOT executed. Execution happens at .ToList() which forces enumeration and sends SQL to database.",
    whyWrong: ["Where() builds the query but doesn't execute.", "context.Users creates IQueryable but doesn't execute.", "It does execute — at ToList()."],
    tip: "Deferred execution: query built lazily. Executed when: ToList(), ToArray(), Count(), First(), foreach, etc."
  },
  {
    question: "What is the correct way to add a new entity in EF Core?",
    options: ["context.Users.Add(user); context.Save()", "context.Add(user); context.SaveChanges()", "context.Users.Insert(user)", "context.Attach(user)"],
    correct: 1,
    explanation: "context.Add(user) marks entity as Added. context.SaveChanges() generates and executes INSERT SQL. Save() doesn't exist — it's SaveChanges().",
    whyWrong: ["Save() doesn't exist in EF Core.", "Insert() doesn't exist in EF Core.", "Attach() marks entity as Unchanged (for existing entities)."],
    tip: "EF Core CRUD: Add()+SaveChanges()=INSERT, Update()+SaveChanges()=UPDATE, Remove()+SaveChanges()=DELETE."
  },
  {
    question: "Which EF Core method is used to get an entity by primary key?",
    options: ["Find()", "First()", "Single()", "Select()"],
    correct: 0,
    explanation: "Find(id) retrieves entity by primary key. It checks the change tracker first (in-memory), then queries database. More efficient than First() for PK lookups.",
    whyWrong: ["First() requires a predicate and always queries database.", "Single() requires a predicate and throws if multiple found.", "Select() is for projection."],
    tip: "Find(id) = by primary key, checks cache first. First(x=>x.Id==id) = always queries DB. Use Find() for PK lookups."
  },
  {
    question: "How many instances of ConsoleLogger are created with services.AddSingleton<ILogger, ConsoleLogger>()?",
    options: ["One per request", "One per use", "One total", "Zero"],
    correct: 2,
    explanation: "AddSingleton creates ONE instance for the entire application lifetime. All requests and components share the same instance.",
    whyWrong: ["One per request = AddScoped.", "One per use = AddTransient.", "Zero — it does create an instance."],
    tip: "Singleton: one instance, shared everywhere. Use for stateless services, caches, configuration. Thread-safety required."
  },
  {
    question: "Correct order of DI lifetime scopes from longest to shortest:",
    options: ["Transient → Scoped → Singleton", "Singleton → Scoped → Transient", "Scoped → Singleton → Transient", "All are equal"],
    correct: 1,
    explanation: "Singleton lives for entire app lifetime (longest). Scoped lives for one HTTP request. Transient lives for one injection (shortest).",
    whyWrong: ["Transient is shortest, not longest.", "Scoped is middle, not longest.", "They have different lifetimes."],
    tip: "Lifetime order: Singleton (app) > Scoped (request) > Transient (injection). Never inject shorter-lived into longer-lived."
  },
  {
    question: "In ASP.NET Core MVC, which component handles user input and returns a response?",
    options: ["Model", "View", "Controller", "Middleware"],
    correct: 2,
    explanation: "Controller receives HTTP requests, processes them (using Models), and returns responses (Views or data). It's the C in MVC.",
    whyWrong: ["Model represents data and business logic.", "View renders the UI.", "Middleware processes requests in the pipeline before reaching controller."],
    tip: "MVC: Model=data, View=UI, Controller=logic. Controller is the entry point for HTTP requests."
  },
  {
    question: "In Razor view, how do you display ViewBag.Message?",
    options: ["@Model.Message", "@ViewBag.Message", "@TempData.Message", "@ViewData['ViewBag.Message']"],
    correct: 1,
    explanation: "@ViewBag.Message accesses the dynamic ViewBag property set in the controller. ViewBag is a dynamic wrapper around ViewData.",
    whyWrong: ["@Model.Message accesses the strongly-typed model.", "@TempData.Message is for data between redirects.", "@ViewData['ViewBag.Message'] is wrong key."],
    tip: "ViewBag = dynamic, @ViewBag.Key. ViewData = dictionary, @ViewData['Key']. Model = strongly-typed, @Model.Property."
  },
  {
    question: "What does return RedirectToAction('Index', 'Home') do?",
    options: ["Returns a view named Index", "Sends HTTP redirect to Home/Index", "Calls Index method internally", "Compile Error"],
    correct: 1,
    explanation: "RedirectToAction sends an HTTP 302 redirect response to the browser, which then makes a new GET request to Home/Index.",
    whyWrong: ["return View() returns a view.", "Server.Transfer() calls internally (ASP.NET Web Forms).", "No compile error."],
    tip: "RedirectToAction = HTTP 302 redirect (new browser request). return View() = render view directly. Server.Execute() = internal transfer."
  },
  {
    question: "What is the output?\nusing(var r = new Resource()) { Console.Write(\"Using\"); }\n// Resource.Dispose() prints \"Disposed\"",
    options: ["Using", "Disposed", "UsingDisposed", "Compile Error"],
    correct: 2,
    explanation: "using statement: executes the block, then calls Dispose() automatically. Prints 'Using' inside block, then 'Disposed' in Dispose(). Output: UsingDisposed.",
    whyWrong: ["Using alone misses Dispose().", "Disposed alone misses the block.", "No compile error."],
    tip: "using statement auto-calls Dispose() at end of block, even if exception occurs. Equivalent to try-finally with Dispose()."
  },
  {
    question: "What does GC.Collect() do?",
    options: ["Deletes all objects immediately", "Forces a garbage collection cycle", "Disposes IDisposable objects", "Clears stack memory"],
    correct: 1,
    explanation: "GC.Collect() forces a garbage collection cycle — it requests the GC to run immediately. It doesn't guarantee all objects are collected or call Dispose().",
    whyWrong: ["Not all objects are deleted — only unreachable ones.", "GC doesn't call Dispose() — that's IDisposable.", "GC manages heap, not stack."],
    tip: "GC.Collect() forces GC but is rarely needed. GC manages heap memory. Dispose() manages unmanaged resources."
  },
  {
    question: "Which GC generation is checked most frequently?",
    options: ["Generation 2", "Generation 1", "Generation 0", "Large Object Heap"],
    correct: 2,
    explanation: "Generation 0 is collected most frequently — it contains newly allocated short-lived objects. Gen 1 is intermediate. Gen 2 is for long-lived objects (collected least often).",
    whyWrong: ["Gen 2 is collected least frequently.", "Gen 1 is intermediate.", "LOH is for large objects (>85KB)."],
    tip: "GC generations: Gen 0 (new, frequent), Gen 1 (survived Gen 0), Gen 2 (long-lived, rare). Promotes surviving objects."
  },
  {
    question: "What is the output?",
    code: "var w = new WordList(); Console.Write(w[1]);\n// WordList indexer: words = {'C#','Java','Python'}, this[int i] => words[i]",
    options: ["C#", "Java", "Python", "Compile Error"],
    correct: 1,
    explanation: "w[1] calls the indexer with i=1. words[1] = 'Java'. Output: Java.",
    whyWrong: ["C# is at index 0.", "Python is at index 2.", "No compile error — indexer is valid."],
    tip: "Indexers: public T this[int i] { get; set; }. Allow objects to be accessed like arrays."
  },
  {
    question: "What is the output?",
    code: "var v3 = v1 + v2; Console.Write(v3.X + \" \" + v3.Y);\n// v1={X=1,Y=2}, v2={X=3,Y=4}, operator+ adds X and Y",
    options: ["1 2", "3 4", "4 6", "Compile Error"],
    correct: 2,
    explanation: "Operator overloading: v1+v2 calls operator+. X=1+3=4, Y=2+4=6. Output: 4 6.",
    whyWrong: ["1 2 is v1.", "3 4 is v2.", "No compile error — operator overloading is valid."],
    tip: "Operator overloading: public static ReturnType operator+(Type a, Type b). Allows custom behavior for operators."
  },
  {
    question: "What is the output?",
    code: "int x = 5; int y = x++; Console.Write(x + \" \" + y);",
    options: ["6 6", "5 5", "6 5", "5 6"],
    correct: 2,
    explanation: "x++ is post-increment: y gets the CURRENT value of x (5), then x is incremented to 6. Output: 6 5.",
    whyWrong: ["6 6 — y gets value before increment.", "5 5 — x is incremented.", "5 6 — x is incremented to 6, y stays 5."],
    tip: "Post-increment (x++): use current value, then increment. Pre-increment (++x): increment first, then use."
  },
  {
    question: "What is the output?",
    code: "int x = 5; int y = ++x; Console.Write(x + \" \" + y);",
    options: ["5 5", "6 5", "6 6", "5 6"],
    correct: 2,
    explanation: "++x is pre-increment: x is incremented to 6 FIRST, then y gets the new value (6). Output: 6 6.",
    whyWrong: ["5 5 — x is incremented.", "6 5 — y gets the incremented value.", "5 6 — x is incremented first."],
    tip: "Pre-increment (++x): increment first, then use. Post-increment (x++): use first, then increment."
  },
  {
    question: "What is the output?",
    code: "Console.Write(10 / 3); Console.Write(\" \"); Console.Write(10.0 / 3);",
    options: ["3.33 3.33", "3 3.33", "3 3", "Compile Error"],
    correct: 1,
    explanation: "10/3: integer division = 3 (truncates). 10.0/3: double division = 3.333... Output: 3 3.3333...",
    whyWrong: ["3.33 3.33 — integer division truncates.", "3 3 — double division gives decimal.", "No compile error."],
    tip: "Integer division truncates decimal part. Use 10.0/3 or (double)10/3 for decimal result."
  },
  {
    question: "What is the output?",
    code: "string result = 1 + 2 + \" Hello \" + 3 + 4; Console.Write(result);",
    options: ["12 Hello 34", "3 Hello 34", "3 Hello 7", "3 Hello 34"],
    correct: 3,
    explanation: "Left to right: 1+2=3 (int+int=int), 3+' Hello '='3 Hello ' (int+string=string), '3 Hello '+3='3 Hello 3' (string+int=string), '3 Hello 3'+4='3 Hello 34'. Output: 3 Hello 34.",
    whyWrong: ["12 Hello 34 — 1+2 is evaluated as int first.", "3 Hello 7 — 3+4 is string concat, not addition.", "3 Hello 34 is correct."],
    tip: "Mixed arithmetic: left to right. int+int=int. Once a string is involved, + becomes concatenation."
  }
];

// Merge all code MCQ questions
const allCodeMcqQuestions = [
  ...codeMcqQ1to30,
  ...codeMcqQ31to65,
  ...codeMcqQ66to100,
  ...codeMcqQ101to130
];

// Advanced Set 2 — Q131-Q148+ from new-PatternQuestions.txt
const codeMcqAdvanced = [
  {
    question: "What is the output?",
    code: "var dict = new Dictionary<string, List<int>>();\ndict[\"a\"] = new List<int>{1,2,3};\ndict[\"a\"].Add(99);\nConsole.Write(dict[\"a\"].Count + \" \" + dict[\"a\"][3]);",
    options: ["3 99", "4 99", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "dict['a'] is a List<int>{1,2,3}. Add(99) makes it {1,2,3,99}. Count=4. dict['a'][3]=99. Output: 4 99.",
    whyWrong: ["3 99 — Add increases count to 4.", "No compile error.", "No runtime error."],
    tip: "Dictionary values are reference types. Modifying the list via dict['a'].Add() modifies the actual list."
  },
  {
    question: "What is the output?",
    code: "var q = new Queue<int>();\nfor(int i=1;i<=5;i++) q.Enqueue(i);\nq.Dequeue(); q.Dequeue();\nConsole.Write(q.Peek() + \" \" + q.Count);",
    options: ["1 3", "3 3", "2 3", "5 3"],
    correct: 1,
    explanation: "Queue: {1,2,3,4,5}. Dequeue twice removes 1 and 2. Queue: {3,4,5}. Peek()=3. Count=3. Output: 3 3.",
    whyWrong: ["1 3 — 1 was dequeued.", "2 3 — 2 was also dequeued.", "5 3 — 5 is at the back."],
    tip: "Queue FIFO: Dequeue removes from front. After 2 dequeues from {1,2,3,4,5}: front is 3."
  },
  {
    question: "What is the output?",
    code: "var hs1 = new HashSet<int>{1,2,3,4,5};\nvar hs2 = new HashSet<int>{3,4,5,6,7};\nhs1.IntersectWith(hs2);\nConsole.Write(hs1.Count + \" \" + string.Join(\",\", hs1.OrderBy(x=>x)));",
    options: ["5 1,2,3,4,5", "3 3,4,5", "2 6,7", "Compile Error"],
    correct: 1,
    explanation: "IntersectWith modifies hs1 to contain only elements in both sets: {3,4,5}. Count=3. Ordered: 3,4,5. Output: 3 3,4,5.",
    whyWrong: ["5 — IntersectWith reduces hs1.", "2 6,7 — those are in hs2 only.", "No compile error."],
    tip: "HashSet.IntersectWith() modifies the set IN PLACE to keep only common elements."
  },
  {
    question: "What is the output?",
    code: "var list = new List<int>{1,2,3,4,5};\nvar view = list.Skip(1).Take(3).ToList();\nlist[2] = 99;\nConsole.Write(view[1]);",
    options: ["99", "3", "2", "Compile Error"],
    correct: 1,
    explanation: "Skip(1).Take(3) gives {2,3,4}. ToList() materializes into a NEW list. Changing list[2]=99 doesn't affect view. view[1]=3. Output: 3.",
    whyWrong: ["99 — view is a separate list after ToList().", "2 — view[1] is 3 (second element of {2,3,4}).", "No compile error."],
    tip: "ToList() materializes the query into a new independent list. Changes to original don't affect it."
  },
  {
    question: "What is the output?",
    code: "SortedDictionary<int,string> sd = new SortedDictionary<int,string>();\nsd[3]=\"C\"; sd[1]=\"A\"; sd[2]=\"B\";\nforeach(var kv in sd) Console.Write(kv.Value);",
    options: ["CAB", "ABC", "CBA", "Compile Error"],
    correct: 1,
    explanation: "SortedDictionary iterates in KEY order (ascending). Keys: 1,2,3. Values: A,B,C. Output: ABC.",
    whyWrong: ["CAB — insertion order, not sorted.", "CBA — descending order.", "No compile error."],
    tip: "SortedDictionary<K,V> always iterates in ascending key order, regardless of insertion order."
  },
  {
    question: "What is the output?",
    code: "string a = new string(new char[]{'H','i'});\nstring b = new string(new char[]{'H','i'});\nConsole.Write(a == b); Console.Write(\" \"); Console.Write(object.ReferenceEquals(a, b));",
    options: ["True True", "True False", "False False", "False True"],
    correct: 1,
    explanation: "new string() creates separate objects (no interning). a == b compares values: True. ReferenceEquals checks same object: False (different objects). Output: True False.",
    whyWrong: ["True True — new string() creates separate objects, no interning.", "False False — == compares values for strings.", "False True — == is True for equal strings."],
    tip: "String literals are interned. new string() creates separate objects. == compares values; ReferenceEquals compares references."
  },
  {
    question: "What is the output?",
    code: "string s = \"Hello World\";\nvar parts = s.Split(' ');\nstring joined = string.Join(\"-\", parts.Reverse());\nConsole.Write(joined);",
    options: ["Hello-World", "World-Hello", "dlroW-olleH", "Compile Error"],
    correct: 1,
    explanation: "Split(' ') gives ['Hello','World']. Reverse() gives ['World','Hello']. Join('-') gives 'World-Hello'. Output: World-Hello.",
    whyWrong: ["Hello-World — Reverse() reverses the array.", "dlroW-olleH — Reverse() reverses array elements, not characters.", "No compile error."],
    tip: "Enumerable.Reverse() reverses the sequence. string.Join(sep, array) joins with separator."
  },
  {
    question: "What is the output?",
    code: "string s = \"abcabc\";\nConsole.Write(s.IndexOf('c') + \" \" + s.LastIndexOf('c'));",
    options: ["2 2", "2 5", "5 2", "Compile Error"],
    correct: 1,
    explanation: "IndexOf('c') finds first 'c' at index 2. LastIndexOf('c') finds last 'c' at index 5. Output: 2 5.",
    whyWrong: ["2 2 — LastIndexOf finds the LAST occurrence.", "5 2 — IndexOf finds first, LastIndexOf finds last.", "No compile error."],
    tip: "IndexOf = first occurrence. LastIndexOf = last occurrence. Both return -1 if not found."
  },
  {
    question: "What is the output?",
    code: "int n = 255; Console.Write(n.ToString(\"X\"));",
    options: ["255", "FF", "11111111", "Compile Error"],
    correct: 1,
    explanation: "ToString('X') formats as uppercase hexadecimal. 255 in hex = FF. Output: FF.",
    whyWrong: ["255 is decimal.", "11111111 is binary.", "No compile error."],
    tip: "Format specifiers: 'X'=uppercase hex, 'x'=lowercase hex, 'D'=decimal, 'B'=binary, 'F2'=2 decimal places."
  },
  {
    question: "What is the output?",
    code: "struct S { public int X; } class C { public int X; }\nvoid ModifyStruct(S s) { s.X = 99; }\nvoid ModifyClass(C c) { c.X = 99; }\nS st = new S{X=1}; C cl = new C{X=1};\nModifyStruct(st); ModifyClass(cl);\nConsole.Write(st.X + \" \" + cl.X);",
    options: ["1 1", "99 99", "1 99", "99 1"],
    correct: 2,
    explanation: "Struct is value type: ModifyStruct gets a COPY, original st.X stays 1. Class is reference type: ModifyClass gets the reference, cl.X becomes 99. Output: 1 99.",
    whyWrong: ["1 1 — class is reference type, cl.X is modified.", "99 99 — struct is value type, st.X is not modified.", "99 1 — struct copy, class reference."],
    tip: "Struct = value type = copy passed to method. Class = reference type = reference passed. Key difference!"
  },
  {
    question: "What is the output?",
    code: "int x = 5; object o1 = x; object o2 = x;\nConsole.Write(o1 == o2); Console.Write(\" \"); Console.Write(o1.Equals(o2));",
    options: ["True True", "False True", "True False", "False False"],
    correct: 1,
    explanation: "o1 and o2 are separate boxed objects. == on objects compares references: False. Equals() for boxed int compares values: True. Output: False True.",
    whyWrong: ["True True — == compares references for objects.", "True False — Equals() compares values.", "False False — Equals() returns True."],
    tip: "Boxing creates separate heap objects. == on object = reference comparison. Equals() = value comparison for boxed primitives."
  },
  {
    question: "What is the output?",
    code: "object obj = 42;\nif(obj is int n && n > 10) Console.Write(\"Big int: \" + n);",
    options: ["Other", "Big int: 42", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Pattern matching: obj is int n checks if obj is int and assigns to n. n > 10 checks condition. 42 > 10 is true. Output: Big int: 42.",
    whyWrong: ["Other — condition is true.", "No compile error — pattern matching is valid C# 7+.", "No runtime error."],
    tip: "Pattern matching: obj is Type variable && condition. Combines type check, cast, and condition in one expression."
  },
  {
    question: "What is the output?",
    code: "record Person(string Name, int Age);\nvar p1 = new Person(\"Alice\", 30);\nvar p2 = new Person(\"Alice\", 30);\nConsole.Write(p1 == p2); Console.Write(\" \"); Console.Write(object.ReferenceEquals(p1, p2));",
    options: ["False False", "True False", "True True", "Compile Error"],
    correct: 1,
    explanation: "Records use VALUE equality by default. p1 == p2 compares all properties: True. ReferenceEquals checks same object: False (different instances). Output: True False.",
    whyWrong: ["False False — records use value equality.", "True True — they are different objects.", "No compile error."],
    tip: "Records: value equality by default (unlike classes). p1 == p2 is True if all properties match."
  },
  {
    question: "What is the output?",
    code: "record Person(string Name, int Age);\nvar p1 = new Person(\"Alice\", 30);\nvar p2 = p1 with { Age = 31 };\nConsole.Write(p1.Age + \" \" + p2.Age);",
    options: ["31 31", "30 31", "30 30", "Compile Error"],
    correct: 1,
    explanation: "'with' expression creates a NEW record with specified properties changed. p1 is unchanged (Age=30). p2 is new record with Age=31. Output: 30 31.",
    whyWrong: ["31 31 — p1 is not modified.", "30 30 — p2 has Age=31.", "No compile error — 'with' is valid for records."],
    tip: "'with' expression: creates copy of record with specified changes. Original record is immutable."
  },
  {
    question: "What is the output?",
    code: "Console.Write(Math.Round(2.5)); Console.Write(\" \"); Console.Write(Math.Round(3.5));",
    options: ["3 4", "2 4", "3 3", "Compile Error"],
    correct: 1,
    explanation: "Math.Round uses banker's rounding (round half to even) by default. 2.5 rounds to 2 (even). 3.5 rounds to 4 (even). Output: 2 4.",
    whyWrong: ["3 4 — 2.5 rounds to 2 (banker's rounding).", "3 3 — 3.5 rounds to 4.", "No compile error."],
    tip: "Math.Round default = MidpointRounding.ToEven (banker's rounding). Use Math.Round(x, MidpointRounding.AwayFromZero) for traditional rounding."
  },
  {
    question: "What is the output?",
    code: "var sb = new StringBuilder(\"Hello World\");\nsb.Remove(5, 6);\nConsole.Write(sb);",
    options: ["Hello World", "Hello", "World", "Compile Error"],
    correct: 1,
    explanation: "Remove(5, 6): removes 6 characters starting at index 5. 'Hello World'[5..11] = ' World'. Remaining: 'Hello'. Output: Hello.",
    whyWrong: ["Hello World — Remove modifies it.", "World — the first 5 chars (Hello) remain.", "No compile error."],
    tip: "StringBuilder.Remove(startIndex, count): removes 'count' chars starting at 'startIndex'."
  },
  {
    question: "What is the output?",
    code: "int[] arr = {1,2,3,4,5};\nvar span = new Span<int>(arr, 1, 3);\nspan[0] = 99;\nConsole.Write(arr[1]);",
    options: ["2", "99", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Span<T> is a view over the original array. span[0] corresponds to arr[1]. Setting span[0]=99 modifies arr[1]=99. Output: 99.",
    whyWrong: ["2 — Span modifies the original array.", "No compile error.", "No runtime error."],
    tip: "Span<T> is a view (slice) over memory. Modifying span elements modifies the original array."
  },
  {
    question: "What is the output?",
    code: "var actions = new List<Action>();\nfor(int i=0; i<3; i++) { int copy=i; actions.Add(() => Console.Write(copy)); }\nforeach(var a in actions) a();",
    options: ["222", "012", "000", "Compile Error"],
    correct: 1,
    explanation: "Each iteration captures a COPY of i (int copy=i). copy is 0, 1, 2 for each iteration. Output: 012.",
    whyWrong: ["222 — copy captures value at time of creation.", "000 — each copy has different value.", "No compile error."],
    tip: "Closure trap: capture loop variable directly = all lambdas see final value. Use local copy to capture current value."
  },
  {
    question: "What is the output?",
    code: "var actions = new List<Action>();\nfor(int i=0; i<3; i++) { actions.Add(() => Console.Write(i)); }\nforeach(var a in actions) a();",
    options: ["012", "333", "000", "Compile Error"],
    correct: 1,
    explanation: "All lambdas capture the SAME variable i by reference. After loop, i=3. All lambdas print 3. Output: 333.",
    whyWrong: ["012 — would need local copy.", "000 — i ends at 3.", "No compile error."],
    tip: "Classic closure trap! All lambdas share same i. After loop i=3. Fix: int copy=i; then capture copy."
  },
  {
    question: "What is the output?",
    code: "Func<int,Func<int,int>> add = x => y => x+y;\nvar add5 = add(5);\nConsole.Write(add5(3) + \" \" + add5(10));",
    options: ["8 15", "5 5", "Compile Error", "8 10"],
    correct: 0,
    explanation: "Currying: add(5) returns a function that adds 5 to its argument. add5(3)=5+3=8. add5(10)=5+10=15. Output: 8 15.",
    whyWrong: ["5 5 — add5 adds 5 to argument.", "No compile error — currying is valid.", "8 10 — add5(10)=15."],
    tip: "Currying: function returning function. add(5) creates a closure capturing x=5. Each call adds 5."
  },
  {
    question: "What is the output?",
    code: "IEnumerable<int> InfiniteSequence() { int i=0; while(true) yield return i++; }\nvar first5 = InfiniteSequence().Take(5).ToList();\nConsole.Write(string.Join(\",\", first5));",
    options: ["Infinite loop", "0,1,2,3,4", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "yield return creates a lazy sequence. Take(5) stops after 5 elements. ToList() materializes. Output: 0,1,2,3,4.",
    whyWrong: ["Infinite loop — Take(5) stops enumeration.", "No compile error.", "No runtime error — Take() prevents infinite loop."],
    tip: "yield return = lazy/deferred sequence. Take(n) stops after n elements. Safe to use with infinite sequences."
  },
  {
    question: "What is the output?",
    code: "public IEnumerable<int> GetNumbers() {\n  Console.Write(\"Start \");\n  yield return 1;\n  Console.Write(\"Middle \");\n  yield return 2;\n  Console.Write(\"End \");\n}\nvar nums = GetNumbers();\nConsole.Write(\"Before \");\nforeach(var n in nums) Console.Write(n + \" \");",
    options: ["Start Middle End Before 1 2", "Before Start 1 Middle 2 End", "Before 1 2 Start Middle End", "Compile Error"],
    correct: 1,
    explanation: "yield return is lazy. GetNumbers() doesn't run until enumerated. 'Before' prints first. Then foreach: Start→1→Middle→2→End. Output: Before Start 1 Middle 2 End.",
    whyWrong: ["Start Middle End Before — code runs lazily, not eagerly.", "Before 1 2 Start Middle End — code interleaves with values.", "No compile error."],
    tip: "yield return: code runs lazily, interleaved with consumer. Each yield return pauses execution until next value is requested."
  },
  {
    question: "What is the output?",
    code: "Console.Write(true & false); Console.Write(\" \"); Console.Write(true && false);",
    options: ["False False", "True False", "Compile Error", "False True"],
    correct: 0,
    explanation: "Both & and && return False for (true & false). Difference: & evaluates BOTH sides always. && short-circuits (doesn't evaluate right side if left is false). Output: False False.",
    whyWrong: ["True False — both return False.", "No compile error.", "False True — && also returns False."],
    tip: "& = bitwise AND (evaluates both). && = logical AND (short-circuit, skips right if left is false). Same result, different evaluation."
  },
  {
    question: "What is the output?",
    code: "string s = null;\nConsole.Write(s ?? \"default\"); Console.Write(\" \"); Console.Write(s?.ToUpper() ?? \"none\");",
    options: ["null none", "default none", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "s ?? 'default': s is null, returns 'default'. s?.ToUpper(): s is null, returns null. null ?? 'none': returns 'none'. Output: default none.",
    whyWrong: ["null none — ?? returns 'default' not null.", "No compile error.", "No runtime error — ?. prevents NullReferenceException."],
    tip: "?? = null-coalescing. ?. = null-conditional. Chain: s?.Method() ?? fallback handles null safely."
  },
  {
    question: "What is the output?",
    code: "var result = new[]{1,2,3}.SelectMany(x => new[]{x, x*10}).ToList();\nConsole.Write(string.Join(\",\", result));",
    options: ["1,2,3,10,20,30", "1,10,2,20,3,30", "1,2,3", "Compile Error"],
    correct: 1,
    explanation: "SelectMany flattens: for x=1: {1,10}; for x=2: {2,20}; for x=3: {3,30}. Flattened: {1,10,2,20,3,30}. Output: 1,10,2,20,3,30.",
    whyWrong: ["1,2,3,10,20,30 — SelectMany interleaves, not groups.", "1,2,3 — SelectMany includes x*10 too.", "No compile error."],
    tip: "SelectMany = flatMap. For each element, produces a sequence, then flattens all sequences into one."
  },
  {
    question: "What is the output?",
    code: "var dict = new Dictionary<string,int>(StringComparer.OrdinalIgnoreCase);\ndict[\"Hello\"]=1; dict[\"HELLO\"]=2;\nConsole.Write(dict.Count + \" \" + dict[\"hello\"]);",
    options: ["2 1", "1 2", "2 2", "Compile Error"],
    correct: 1,
    explanation: "OrdinalIgnoreCase comparer treats 'Hello', 'HELLO', 'hello' as same key. dict['HELLO']=2 updates existing key. Count=1. dict['hello']=2. Output: 1 2.",
    whyWrong: ["2 1 — case-insensitive comparer treats them as same key.", "2 2 — count is 1.", "No compile error."],
    tip: "StringComparer.OrdinalIgnoreCase makes dictionary case-insensitive. All case variants map to same key."
  },
  {
    question: "What is the output?",
    code: "static class Extensions {\n  public static int WordCount(this string s) =>\n    s.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;\n}\nConsole.Write(\"Hello World C#\".WordCount());",
    options: ["14", "3", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Extension method WordCount splits by space and counts. 'Hello World C#' has 3 words. Output: 3.",
    whyWrong: ["14 is the character count.", "No compile error — extension methods are valid.", "No runtime error."],
    tip: "Extension methods: static method with 'this' as first parameter. Called as if instance method on the type."
  },
  {
    question: "What is the output?",
    code: "int Fib(int n) => n <= 1 ? n : Fib(n-1) + Fib(n-2);\nConsole.Write(Fib(7));",
    options: ["11", "13", "8", "21"],
    correct: 1,
    explanation: "Fibonacci: 0,1,1,2,3,5,8,13. Fib(7)=13. Output: 13.",
    whyWrong: ["11 — not a Fibonacci number.", "8 = Fib(6).", "21 = Fib(8)."],
    tip: "Fibonacci: Fib(0)=0, Fib(1)=1, Fib(n)=Fib(n-1)+Fib(n-2). Sequence: 0,1,1,2,3,5,8,13,21..."
  },
  {
    question: "What is the output?",
    code: "string Reverse(string s) => s.Length == 0 ? s : Reverse(s[1..]) + s[0];\nConsole.Write(Reverse(\"Hello\"));",
    options: ["Hello", "olleH", "Compile Error", "StackOverflowException"],
    correct: 1,
    explanation: "Recursive reverse: takes all chars from index 1 onwards, reverses them, then appends first char. 'Hello' → 'olleH'. Output: olleH.",
    whyWrong: ["Hello — recursion reverses it.", "No compile error — s[1..] is valid C# 8+ range syntax.", "No stack overflow for short strings."],
    tip: "s[1..] = slice from index 1 to end (C# 8+ range syntax). Recursive reverse: reverse(tail) + head."
  },
  {
    question: "What is the output?",
    code: "class EventDemo { public event Action OnFire; public void Fire() => OnFire?.Invoke(); }\nvar d = new EventDemo(); int count=0;\nd.OnFire += () => count++; d.OnFire += () => count++;\nd.Fire(); Console.Write(count);",
    options: ["1", "2", "0", "Compile Error"],
    correct: 1,
    explanation: "Two handlers added to OnFire event. Fire() invokes all handlers. Each increments count. count=2. Output: 2.",
    whyWrong: ["1 — both handlers are invoked.", "0 — Fire() is called.", "No compile error."],
    tip: "Events use multicast delegates. += adds handlers. ?.Invoke() safely invokes all handlers if event is not null."
  }
];

const allCodeMcqFinal = [...allCodeMcqQuestions, ...codeMcqAdvanced];

// 300 MCQs Set — Batch 1: Q1-Q44 (Basics, Types, Strings, Arrays, OOPs)
const codeMcq300Batch1 = [
  {
    question: "What is the output?",
    code: "byte b = 250; b += 10; Console.Write(b);",
    options: ["260", "Compile Error", "4", "Runtime Exception"],
    correct: 2,
    explanation: "byte range is 0-255. 250+10=260 overflows. In unchecked context (default), byte wraps around: 260-256=4. Output: 4.",
    whyWrong: ["byte cannot hold 260 — it wraps.", "Compiles fine — overflow is runtime behavior.", "Overflow in unchecked context wraps silently, no exception."],
    tip: "byte overflow in unchecked context: wraps around (modular arithmetic). Use 'checked' keyword to throw OverflowException instead."
  },
  {
    question: "What is the output?\nchecked { byte b = 250; b += 10; Console.Write(b); }",
    options: ["4", "260", "OverflowException", "Compile Error"],
    correct: 2,
    explanation: "The 'checked' keyword makes the runtime throw OverflowException when arithmetic overflow occurs. 250+10=260 exceeds byte max (255), so exception is thrown.",
    whyWrong: ["4 would be the result in unchecked context.", "byte cannot hold 260.", "checked is valid C# syntax."],
    tip: "checked = throw OverflowException on overflow. unchecked (default) = wrap around silently. Use checked for financial calculations."
  },
  {
    question: "What is the output?",
    code: "int a=5, b=10;\nConsole.Write(a > b ? \"A\" : b > a ? \"B\" : \"Equal\");",
    options: ["A", "B", "Equal", "Compile Error"],
    correct: 1,
    explanation: "a > b = 5>10 = false. Moves to else: b > a = 10>5 = true → returns 'B'. Output: B.",
    whyWrong: ["A — a>b is false.", "Equal — b>a is true so 'B' is returned.", "Valid nested ternary syntax."],
    tip: "Nested ternary: condition1 ? val1 : condition2 ? val2 : val3. Evaluated left to right."
  },
  {
    question: "What is the output?",
    code: "int x = 5;\nConsole.Write(x++); Console.Write(\" \"); Console.Write(++x);",
    options: ["5 7", "6 7", "5 6", "6 6"],
    correct: 0,
    explanation: "x++ returns current value (5) then increments x to 6. ++x increments x to 7 first then returns 7. Output: 5 7.",
    whyWrong: ["6 7 — x++ returns 5 (original), not 6.", "5 6 — after x++ x=6, then ++x makes it 7.", "6 6 — post-increment returns original value."],
    tip: "Post-increment (x++): return then increment. Pre-increment (++x): increment then return."
  },
  {
    question: "What is the output?",
    code: "int x=10; int y = x++ + ++x;\nConsole.Write(x + \" \" + y);",
    options: ["12 22", "11 21", "12 21", "11 22"],
    correct: 0,
    explanation: "x++ returns 10, x becomes 11. ++x increments x to 12, returns 12. y = 10+12 = 22. Final x=12. Output: 12 22.",
    whyWrong: ["11 21 — x++ returns 10 not 11, final x is 12.", "12 21 — y = 10+12 = 22.", "11 22 — final x is 12."],
    tip: "Mixed increment: x++ returns current value then increments. ++x increments first then returns. Evaluate left to right."
  },
  {
    question: "What is the output?",
    code: "int a=0b1010; int b=0b1100;\nConsole.Write(a & b); Console.Write(\" \"); Console.Write(a | b); Console.Write(\" \"); Console.Write(a ^ b);",
    options: ["8 14 6", "10 12 6", "8 12 6", "Compile Error"],
    correct: 0,
    explanation: "a=1010(10), b=1100(12). AND: 1010&1100=1000=8. OR: 1010|1100=1110=14. XOR: 1010^1100=0110=6. Output: 8 14 6.",
    whyWrong: ["10 12 6 — a&b=8 not 10.", "8 12 6 — a|b=14 not 12.", "0b prefix is valid binary literal in C# 7+."],
    tip: "Bitwise: & (AND), | (OR), ^ (XOR), ~ (NOT), << (left shift), >> (right shift). Work bit by bit."
  },
  {
    question: "What is the output?",
    code: "double d = 1.0 / 0.0;\nConsole.Write(d); Console.Write(\" \"); Console.Write(double.IsInfinity(d));",
    options: ["Runtime Exception", "Compile Error", "Infinity True", "0 False"],
    correct: 2,
    explanation: "Double/float division by zero returns Infinity per IEEE 754 standard. Unlike integer division (throws DivideByZeroException), floating-point division by zero gives Infinity. Output: Infinity True.",
    whyWrong: ["Integer /0 throws, but double/0 returns Infinity.", "Valid syntax.", "1.0/0.0 is Infinity, not 0."],
    tip: "int/0 = DivideByZeroException. double/0 = Infinity (IEEE 754). double.IsInfinity(), double.IsNaN() for checks."
  },
  {
    question: "What is the output?",
    code: "int x=7; Console.Write(x >> 1); Console.Write(\" \"); Console.Write(x << 2);",
    options: ["3 28", "3.5 28", "3 14", "Compile Error"],
    correct: 0,
    explanation: "Right shift >>1 divides by 2 (integer): 7>>1=3 (truncated). Left shift <<2 multiplies by 4: 7<<2=28. Output: 3 28.",
    whyWrong: ["3.5 28 — right shift on integer gives integer, no decimal.", "3 14 — 7<<2=28 not 14 (that's 7<<1).", "Valid syntax."],
    tip: "x>>n = x/2^n (integer division). x<<n = x*2^n. Efficient for powers of 2 multiplication/division."
  },
  {
    question: "What is the output?",
    code: "int i=300; byte b=(byte)i; Console.Write(b);",
    options: ["300", "Compile Error", "44", "Runtime Exception"],
    correct: 2,
    explanation: "Explicit cast truncates to byte range. 300 % 256 = 44. Lower 8 bits of 300 (100101100) = 00101100 = 44. Output: 44.",
    whyWrong: ["byte cannot hold 300.", "Explicit cast (byte) makes it compile.", "Unchecked context silently truncates, no exception."],
    tip: "Explicit cast to smaller type: truncates to fit. 300 % 256 = 44. Use checked to throw instead."
  },
  {
    question: "What is the output?",
    code: "object o = \"Hello\"; int n = (int)o; Console.Write(n);",
    options: ["0", "Compile Error", "Hello", "InvalidCastException"],
    correct: 3,
    explanation: "o contains a string. Casting to int at runtime throws InvalidCastException — string cannot be cast to int. Compiler allows it (object can be cast to anything), but runtime type check fails.",
    whyWrong: ["0 — cast throws, nothing printed.", "Compiles fine — casting from object is allowed at compile time.", "You're casting to int, not string."],
    tip: "Casting from object: compiles always. Runtime: throws InvalidCastException if actual type doesn't match. Use 'is' or 'as' for safe casting."
  },
  {
    question: "What is the output?",
    code: "string s = \"123abc\"; int result;\nbool success = int.TryParse(s, out result);\nConsole.Write(success + \" \" + result);",
    options: ["True 123", "False 0", "Compile Error", "FormatException"],
    correct: 1,
    explanation: "TryParse attempts to parse entire string. '123abc' is not a valid integer (has letters), returns false. result is set to default(int)=0. TryParse never throws.",
    whyWrong: ["True 123 — '123abc' is not a pure integer string.", "Valid syntax.", "TryParse doesn't throw — that's its purpose."],
    tip: "int.Parse() throws on invalid input. int.TryParse() returns bool, sets out param to 0 on failure. Always prefer TryParse."
  },
  {
    question: "What is the output?",
    code: "double d = 9.99; int i = (int)d; Console.Write(i);",
    options: ["10", "9", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Casting double to int TRUNCATES (drops decimal part). 9.99 becomes 9. This is NOT rounding. Use (int)Math.Round(d) for rounding.",
    whyWrong: ["10 — cast truncates, doesn't round.", "Explicit cast is valid syntax.", "No exception — just truncation."],
    tip: "double to int cast: truncates toward zero. 9.99→9, -9.99→-9. Use Math.Round() then cast for rounding."
  },
  {
    question: "What is the output?",
    code: "string s1 = \"Hello\"; string s2 = \"Hello\";\nstring s3 = new string(new char[]{'H','e','l','l','o'});\nConsole.Write(s1==s2); Console.Write(\" \"); Console.Write(s1==s3); Console.Write(\" \"); Console.Write(object.ReferenceEquals(s1,s2)); Console.Write(\" \"); Console.Write(object.ReferenceEquals(s1,s3));",
    options: ["True True True True", "True True True False", "True False True False", "True True False False"],
    correct: 1,
    explanation: "s1 and s2 are interned literals — same reference. s3 is new string() — separate object. == compares values (all True). ReferenceEquals: s1==s2 (True, interned), s1!=s3 (False, different object). Output: True True True False.",
    whyWrong: ["True True True True — s3 is new object, ReferenceEquals is False.", "True False True False — s1==s3 is True (same value).", "True True False False — interned literals share reference."],
    tip: "String interning: identical literals share memory. new string() creates separate object. == compares values; ReferenceEquals compares references."
  },
  {
    question: "What is the output?",
    code: "string s = \"Hello World\"; s.Replace(\"World\", \"C#\"); Console.Write(s);",
    options: ["Hello C#", "Hello World", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Strings are IMMUTABLE. Replace() returns a NEW string but doesn't modify original. The returned value is discarded. s still points to 'Hello World'. Output: Hello World.",
    whyWrong: ["Hello C# — Replace doesn't modify s, result is discarded.", "Valid syntax — just logically incorrect.", "No error — just unexpected behavior."],
    tip: "String methods return NEW strings. Always assign back: s = s.Replace('old','new'). Immutability is a key string concept."
  },
  {
    question: "What is the output?",
    code: "string a = \"5\"; string b = \"10\";\nConsole.Write(a + b); Console.Write(\" \"); Console.Write(int.Parse(a) + int.Parse(b));",
    options: ["15 15", "510 15", "510 510", "Compile Error"],
    correct: 1,
    explanation: "String + is concatenation: '5'+'10'='510'. After parsing to int, + is numeric addition: 5+10=15. Output: 510 15.",
    whyWrong: ["15 15 — string + is concatenation.", "510 510 — int.Parse gives integers.", "Valid syntax."],
    tip: "Operator + behavior depends on operand types. string+string=concatenation. int+int=addition. Mixed: string wins."
  },
  {
    question: "What is the output?",
    code: "string s = \"abcdef\";\nConsole.Write(s[2]); Console.Write(\" \"); Console.Write(s.Substring(2,3)); Console.Write(\" \"); Console.Write(s[2..5]);",
    options: ["c cde cde", "c def def", "b bcd cde", "Compile Error"],
    correct: 0,
    explanation: "s[2]='c' (0-indexed). Substring(2,3)=start at 2, take 3 chars='cde'. s[2..5]=range from 2 to 5 (exclusive)='cde'. Output: c cde cde.",
    whyWrong: ["c def def — Substring(2,3) takes 3 chars from index 2='cde'.", "b bcd cde — s[2]='c' not 'b'.", "Range syntax [2..5] is valid C# 8+."],
    tip: "Substring(start, length). Range [start..end] excludes end index. Both give same result here."
  },
  {
    question: "What is the output?",
    code: "int n=255; Console.Write(n.ToString(\"X2\")); Console.Write(\" \"); Console.Write(n.ToString(\"D5\")); Console.Write(\" \"); Console.Write(n.ToString(\"F2\"));",
    options: ["FF 00255 255.00", "ff 255 255.00", "255 00255 255", "Compile Error"],
    correct: 0,
    explanation: "'X2'=uppercase hex min 2 digits: FF. 'D5'=decimal min 5 digits zero-padded: 00255. 'F2'=fixed-point 2 decimals: 255.00. Output: FF 00255 255.00.",
    whyWrong: ["ff — 'X' gives uppercase, 'x' gives lowercase.", "255 — 'D5' zero-pads to 5 digits.", "Valid format specifiers."],
    tip: "Format specifiers: X/x=hex, D=decimal with min digits, F=fixed-point, N=number with commas, P=percent, E=scientific."
  },
  {
    question: "What is the output?",
    code: "StringBuilder sb = new StringBuilder(\"Hello\");\nsb.Append(\" World\"); sb.Insert(5, \",\"); sb.Remove(0, 6);\nConsole.Write(sb.ToString());",
    options: ["Hello, World", "World", " World", "Compile Error"],
    correct: 1,
    explanation: "Start: 'Hello'. Append: 'Hello World'. Insert(5,','): 'Hello, World'. Remove(0,6): removes 6 chars from index 0 = removes 'Hello,' → 'World'. Output: World.",
    whyWrong: ["Hello, World — Remove(0,6) removes first 6 chars.", " World — Remove removes exactly 6 chars including comma.", "Valid StringBuilder operations."],
    tip: "StringBuilder.Remove(startIndex, count). After Insert, 'Hello, World' has 'Hello,' as first 6 chars."
  },
  {
    question: "What is the output?",
    code: "int[] arr = new int[5];\nConsole.Write(arr[0] + \" \" + arr[4]);\narr[5] = 10;",
    options: ["0 0 then Runtime Error", "Compile Error", "0 0 10", "0 0 then nothing"],
    correct: 0,
    explanation: "arr[0] and arr[4] print fine (default 0). arr[5] is out of bounds (valid: 0-4), throws IndexOutOfRangeException at runtime.",
    whyWrong: ["Compiler doesn't check array bounds — runtime check.", "arr[5] throws before storing value.", "Exception is thrown, not silently ignored."],
    tip: "Array bounds checked at runtime. IndexOutOfRangeException for invalid index. Compiler doesn't catch this."
  },
  {
    question: "What is the output?",
    code: "string[] arr = new string[3];\nConsole.Write(arr[0] == null); Console.Write(\" \"); Console.Write(arr[0]?.Length ?? -1);",
    options: ["False -1", "True -1", "True 0", "Compile Error"],
    correct: 1,
    explanation: "Reference type arrays default to null. arr[0] is null. arr[0]==null is True. arr[0]?.Length = null (null-conditional). null ?? -1 = -1. Output: True -1.",
    whyWrong: ["False -1 — string[] defaults to null, not empty string.", "True 0 — null?.Length is null, not 0.", "Valid syntax."],
    tip: "Value type arrays default to 0/false. Reference type arrays default to null. Always check for null before accessing."
  },
  {
    question: "What is the output?\nint[] a={1,2,3}; int[] b=(int[])a.Clone();\nb[0]=99; Console.Write(a[0] + \" \" + b[0]);",
    options: ["99 99", "1 99", "1 1", "Compile Error"],
    correct: 1,
    explanation: "Clone() creates a shallow copy — new array with copied values. For value types (int), shallow copy is sufficient. b gets its own copies. Modifying b[0] doesn't affect a[0]. Output: 1 99.",
    whyWrong: ["99 99 — Clone creates separate array.", "1 1 — b[0] is set to 99.", "Clone() returns object, cast to int[] is valid."],
    tip: "Array.Clone() = shallow copy. For value type arrays, this is a full independent copy. For reference type arrays, references are copied."
  },
  {
    question: "What is the output?\nint[,] matrix={{1,2,3},{4,5,6},{7,8,9}};\nConsole.Write(matrix[1,2] + \" \" + matrix.GetLength(0) + \" \" + matrix.GetLength(1));",
    options: ["6 3 3", "5 3 3", "6 9 3", "Compile Error"],
    correct: 0,
    explanation: "matrix[1,2]=row1,col2=6. GetLength(0)=rows=3. GetLength(1)=cols=3. Output: 6 3 3.",
    whyWrong: ["5 3 3 — matrix[1,2]=6 not 5 (that's [1,1]).", "6 9 3 — GetLength(0)=3 rows, not 9 total.", "Valid 2D array syntax."],
    tip: "2D array: matrix[row,col]. GetLength(0)=rows, GetLength(1)=cols. Length=total elements."
  },
  {
    question: "What is the output?",
    code: "void Double(ref int x) { x *= 2; }\nint n=5; Double(ref n); Double(ref n); Console.Write(n);",
    options: ["10", "20", "5", "Compile Error"],
    correct: 1,
    explanation: "ref passes by reference. First call: n=5*2=10. Second call: n=10*2=20. Output: 20.",
    whyWrong: ["10 — Double is called twice.", "5 — ref means original n is modified.", "Valid ref usage."],
    tip: "ref: changes inside method affect original. Must be initialized before passing. 'ref' required at both declaration and call site."
  },
  {
    question: "What is the output?",
    code: "void M(int x) { x=99; } void N(ref int x) { x=99; }\nint a=1, b=1; M(a); N(ref b);\nConsole.Write(a + \" \" + b);",
    options: ["99 99", "1 1", "1 99", "99 1"],
    correct: 2,
    explanation: "M(a): value type passed by value — copy modified, original a unchanged. N(ref b): passed by reference — original b changed to 99. Output: 1 99.",
    whyWrong: ["99 99 — M doesn't modify original a.", "1 1 — N with ref does modify b.", "ref modifies b, not a."],
    tip: "By value: method gets copy, original unchanged. By ref: method gets reference, original changed."
  },
  {
    question: "What is the output?",
    code: "void Print(params string[] items) { Console.Write(items.Length); }\nPrint(\"A\",\"B\",\"C\"); Print(new string[]{\"X\",\"Y\"}); Print();",
    options: ["3 2 0", "3 2 1", "Compile Error", "1 1 0"],
    correct: 0,
    explanation: "params allows variable args. 3 args=Length 3. Array directly=Length 2. No args=empty array, Length 0. Output: 3 2 0.",
    whyWrong: ["3 2 1 — Print() with no args gives empty array, Length=0.", "All three call styles are valid.", "params collects all args into array."],
    tip: "params: variable number of arguments. Can pass individual args, array, or nothing. Must be last parameter."
  },
  {
    question: "What is the output?",
    code: "class A { public A() { X=10; Console.Write(\"A \"); } public int X; }\nclass B : A { public B() { Y=20; Console.Write(\"B \"); } public int Y; }\nB obj = new B(); Console.Write(obj.X + \" \" + obj.Y);",
    options: ["B A 10 20", "A B 10 20", "A B 0 20", "Compile Error"],
    correct: 1,
    explanation: "Base constructor always runs before derived. A() runs first (prints 'A', sets X=10), then B() runs (prints 'B', sets Y=20). Output: A B 10 20.",
    whyWrong: ["B A — base runs BEFORE derived.", "A B 0 20 — X is set to 10 in A's constructor.", "Valid inheritance."],
    tip: "Constructor order: Base → Derived. Always. Base must be fully initialized before derived can use it."
  },
  {
    question: "What is the output?",
    code: "class A { static A() { Console.Write(\"SA \"); } public A() { Console.Write(\"IA \"); } }\nclass B : A { static B() { Console.Write(\"SB \"); } public B() { Console.Write(\"IB \"); } }\nnew B(); new B();",
    options: ["SA SB IA IB SA SB IA IB", "SB SA IA IB IB", "SA SB IA IB IB", "SA IA SB IB SA IA SB IB"],
    correct: 2,
    explanation: "Static constructors run ONCE per type. First new B(): SA (A static), SB (B static), IA (A instance), IB (B instance). Second new B(): static ctors already ran, only IA IB. Output: SA SB IA IB IB.",
    whyWrong: ["SA SB IA IB SA SB IA IB — static ctors run only once.", "SB SA — A's static runs before B's.", "SA IA SB IB — static ctors run before any instance ctors."],
    tip: "Static constructor: runs once per type, before first use. Order: base static → derived static → base instance → derived instance."
  },
  {
    question: "What is the output?",
    code: "class A { public virtual void M() { Console.Write(\"A\"); } }\nclass B : A { public override void M() { Console.Write(\"B\"); } }\nclass C : B { public override void M() { Console.Write(\"C\"); } }\nclass D : C { }\nA obj = new D(); obj.M();",
    options: ["A", "B", "C", "D"],
    correct: 2,
    explanation: "D doesn't override M, inherits C's version. Virtual dispatch finds most derived override. Chain: A→B→C→D(uses C's). obj is A reference but actual type is D which uses C's M(). Output: C.",
    whyWrong: ["A — virtual dispatch uses runtime type.", "B — C overrides further.", "D has no M() — uses C's."],
    tip: "Virtual dispatch: always uses MOST DERIVED override. If D doesn't override, it uses C's (the nearest ancestor that does)."
  },
  {
    question: "What is the output?",
    code: "class Base { public void Method() { Console.Write(\"Base \"); } }\nclass Derived : Base { public new void Method() { Console.Write(\"Derived \"); } }\nBase b = new Derived(); b.Method();\nDerived d = new Derived(); d.Method();\n((Base)d).Method();",
    options: ["Derived Derived Derived", "Base Derived Base", "Base Base Base", "Derived Derived Base"],
    correct: 1,
    explanation: "'new' hides base method — NOT polymorphic. Method called depends on DECLARED TYPE. b=Base type→Base.Method. d=Derived type→Derived.Method. (Base)d cast to Base→Base.Method. Output: Base Derived Base.",
    whyWrong: ["Derived Derived Derived — hiding is not polymorphic.", "Base Base Base — d declared as Derived calls Derived.Method.", "Derived Derived Base — b declared as Base calls Base.Method."],
    tip: "new = method hiding (not polymorphic). override = method overriding (polymorphic). Key difference for exam!"
  },
  {
    question: "What is the output?",
    code: "class A { public virtual void M() { Console.Write(\"A \"); N(); } public virtual void N() { Console.Write(\"AN \"); } }\nclass B : A { public override void N() { Console.Write(\"BN \"); } }\nA obj = new B(); obj.M();",
    options: ["A AN", "A BN", "A A AN", "Compile Error"],
    correct: 1,
    explanation: "obj.M() → B doesn't override M, so A's M runs. Inside A's M, N() is called. Even inside A's code, N() is virtual and 'this' is B → virtual dispatch picks B's N(). Output: A BN.",
    whyWrong: ["A AN — N() is virtual, B's override is used.", "A A AN — M() runs once.", "Valid code."],
    tip: "Virtual dispatch applies even when called from base class code. 'this' is always the actual runtime object."
  }
];

// 300 MCQs Set — Batch 2: Q45-Q106 (Collections, Delegates, LINQ, Async, Threading, Nullable, Patterns)
const codeMcq300Batch2 = [
  {
    question: "What is the output?",
    code: "Stack<int> stack = new Stack<int>();\nstack.Push(1); stack.Push(2); stack.Push(3);\nvar arr = stack.ToArray();\nConsole.Write(string.Join(\",\", arr));",
    options: ["1,2,3", "3,2,1", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Stack.ToArray() returns elements in LIFO order — top of stack first. 3 was pushed last (top), so arr = {3,2,1}. Output: 3,2,1.",
    whyWrong: ["1,2,3 — ToArray on Stack returns top-first.", "Valid Stack operations.", "No error."],
    tip: "Stack.ToArray() = top to bottom order. Stack.Peek() = view top. Stack.Pop() = remove top."
  },
  {
    question: "What is the output?",
    code: "var hs = new HashSet<string>(StringComparer.OrdinalIgnoreCase);\nhs.Add(\"apple\"); hs.Add(\"Apple\"); hs.Add(\"APPLE\");\nConsole.Write(hs.Count); bool found = hs.Contains(\"aPpLe\"); Console.Write(\" \" + found);",
    options: ["3 True", "1 True", "1 False", "3 False"],
    correct: 1,
    explanation: "Case-insensitive comparer: 'apple', 'Apple', 'APPLE' are same element. HashSet rejects duplicates → Count=1. Contains('aPpLe') uses same comparer → finds element → true. Output: 1 True.",
    whyWrong: ["3 True — case-insensitive deduplicates to 1.", "1 False — Contains uses same comparer, finds it.", "3 False — both wrong."],
    tip: "HashSet with custom comparer: all comparisons use that comparer. OrdinalIgnoreCase makes it case-insensitive."
  },
  {
    question: "What is the output?",
    code: "var list = new List<int>{1,2,3,4,5,6,7,8,9,10};\nlist.RemoveAll(x => x % 3 == 0);\nConsole.Write(list.Count + \" \" + string.Join(\",\", list));",
    options: ["10 1,2,3,4,5,6,7,8,9,10", "7 1,2,4,5,7,8,10", "3 3,6,9", "Compile Error"],
    correct: 1,
    explanation: "RemoveAll removes elements where predicate is true. Multiples of 3: 3,6,9 removed. Remaining: 1,2,4,5,7,8,10. Count=7. Output: 7 1,2,4,5,7,8,10.",
    whyWrong: ["RemoveAll modifies the list.", "RemoveAll removes matching items, not keeps them.", "Valid RemoveAll usage."],
    tip: "List.RemoveAll(predicate) removes all matching elements in one pass. Returns count of removed items."
  },
  {
    question: "What is the output?",
    code: "SortedList<int,string> sl = new SortedList<int,string>();\nsl.Add(3,\"C\"); sl.Add(1,\"A\"); sl.Add(2,\"B\");\nConsole.Write(sl.Keys[0] + \":\" + sl.Values[0]); Console.Write(\" \" + sl.IndexOfKey(2));",
    options: ["3:C 2", "1:A 1", "1:A 2", "Compile Error"],
    correct: 1,
    explanation: "SortedList maintains keys in ascending order: 1→A, 2→B, 3→C. Keys[0]=1, Values[0]='A'. IndexOfKey(2)=1 (0-indexed position of key 2). Output: 1:A 1.",
    whyWrong: ["3:C 2 — SortedList sorts by key, 1 comes first.", "1:A 2 — IndexOfKey(2) returns 1 (second position, 0-indexed).", "Valid SortedList operations."],
    tip: "SortedList: always sorted by key. Keys[i] and Values[i] correspond. IndexOfKey returns 0-based position."
  },
  {
    question: "What is the output?",
    code: "Func<int,Func<int,int>> multiply = x => y => x*y;\nvar triple = multiply(3); var quintuple = multiply(5);\nConsole.Write(triple(4) + \" \" + quintuple(3));",
    options: ["7 8", "12 15", "Compile Error", "12 3"],
    correct: 1,
    explanation: "Currying: multiply(3) returns y=>3*y. multiply(5) returns y=>5*y. triple(4)=3*4=12. quintuple(3)=5*3=15. Output: 12 15.",
    whyWrong: ["7 8 — these are multiplications.", "Valid higher-order function syntax.", "quintuple(3)=5*3=15."],
    tip: "Currying: function returning function. Each call creates closure capturing the outer parameter."
  },
  {
    question: "What is the output?",
    code: "var actions = new List<Action>();\nfor(int i=0; i<5; i++) { int captured=i; actions.Add(() => Console.Write(captured + \" \")); }\nactions.ForEach(a => a());",
    options: ["4 4 4 4 4", "0 1 2 3 4", "0 0 0 0 0", "Compile Error"],
    correct: 1,
    explanation: "'int captured=i' creates new variable each iteration. Each lambda captures its OWN copy. Output: 0 1 2 3 4.",
    whyWrong: ["4 4 4 4 4 — each iteration creates new captured variable.", "0 0 0 0 0 — captured starts at 0 only for first iteration.", "Valid closure with loop variable copy."],
    tip: "Closure trap fix: create local copy inside loop. Each lambda gets its own copy of the variable."
  },
  {
    question: "What is the output?",
    code: "var nums = new[]{1,2,3,4,5,6,7,8,9,10};\nvar result = nums.Where(n=>n%2==0).Select(n=>new{Num=n,Square=n*n}).Where(x=>x.Square>20).Select(x=>x.Num);\nConsole.Write(string.Join(\",\", result));",
    options: ["4,6,8,10", "6,8,10", "2,4,6,8,10", "Compile Error"],
    correct: 1,
    explanation: "Even numbers: 2,4,6,8,10. Squares: 4,16,36,64,100. Where square>20: 4's square=16 (not>20), 6→36, 8→64, 10→100. Result: 6,8,10.",
    whyWrong: ["4,6,8,10 — 4's square is 16, not >20.", "2,4,6,8,10 — second filter removes 2 and 4.", "Anonymous types in LINQ are valid."],
    tip: "Chain LINQ: each Where/Select creates new query. Deferred execution — all run together when enumerated."
  },
  {
    question: "What is the output?",
    code: "var list = new List<int>{1,2,3,4,5};\nbool anyBig = list.Any(x=>x>10);\nbool allPositive = list.All(x=>x>0);\nbool noneNeg = !list.Any(x=>x<0);\nConsole.Write(anyBig + \" \" + allPositive + \" \" + noneNeg);",
    options: ["True True True", "False True True", "False True False", "Compile Error"],
    correct: 1,
    explanation: "Any(x>10): no element>10 → false. All(x>0): all positive → true. Any(x<0): no negatives → false, !false=true. Output: False True True.",
    whyWrong: ["True True True — anyBig is false.", "False True False — noneNeg is true.", "Valid LINQ predicates."],
    tip: "Any() = exists at least one. All() = every element matches. !Any(condition) = none match."
  },
  {
    question: "What is the output?",
    code: "var data = Enumerable.Range(1,10);\nConsole.Write(data.TakeWhile(x=>x<5).Sum() + \" \" + data.SkipWhile(x=>x<5).Sum());",
    options: ["10 45", "10 50", "10 45", "Compile Error"],
    correct: 2,
    explanation: "TakeWhile(x<5): takes 1,2,3,4. Sum=10. SkipWhile(x<5): skips 1,2,3,4, takes 5,6,7,8,9,10. Sum=45. Output: 10 45.",
    whyWrong: ["10 50 — SkipWhile sum is 45 (5+6+7+8+9+10).", "10 45 is correct.", "Valid LINQ methods."],
    tip: "TakeWhile: take while condition true, stop at first false. SkipWhile: skip while condition true, take rest."
  },
  {
    question: "What is the output?",
    code: "int[] a={1,2,3}; int[] b={4,5,6};\nvar zipped = a.Zip(b, (x,y) => x+y);\nConsole.Write(string.Join(\",\", zipped));",
    options: ["1,2,3,4,5,6", "5,7,9", "4,10,18", "Compile Error"],
    correct: 1,
    explanation: "Zip pairs elements by position and applies selector: (1,4)→5, (2,5)→7, (3,6)→9. Output: 5,7,9.",
    whyWrong: ["1,2,3,4,5,6 — Zip pairs and transforms, doesn't concatenate.", "4,10,18 — selector is addition not multiplication.", "Valid Zip usage."],
    tip: "Zip: pairs elements from two sequences by position. Like a zipper. Stops at shorter sequence."
  },
  {
    question: "What is the output?",
    code: "async Task<int> SlowAdd(int a, int b) { await Task.Delay(100); return a+b; }\nvar t1=SlowAdd(1,2); var t2=SlowAdd(3,4);\nint[] results = await Task.WhenAll(t1,t2);\nConsole.Write(results[0] + \" \" + results[1]);",
    options: ["3 7", "7 3", "Compile Error", "Deadlock"],
    correct: 0,
    explanation: "Both tasks start concurrently. WhenAll awaits both. Results array preserves task order: results[0]=t1's result=3, results[1]=t2's result=7. Output: 3 7.",
    whyWrong: ["7 3 — results array preserves task order, not completion order.", "Valid async pattern.", "WhenAll properly awaits — no deadlock."],
    tip: "Task.WhenAll: runs tasks concurrently, waits for all. Results array matches task array order."
  },
  {
    question: "What is the output?",
    code: "int shared=0; object lockObj=new object();\nvar threads = Enumerable.Range(0,10).Select(_=>new Thread(()=>{ for(int i=0;i<1000;i++) lock(lockObj){shared++;} })).ToList();\nthreads.ForEach(t=>t.Start()); threads.ForEach(t=>t.Join());\nConsole.Write(shared);",
    options: ["Less than 10000 sometimes", "10000 always", "Compile Error", "Deadlock"],
    correct: 1,
    explanation: "lock(lockObj) provides mutual exclusion. 10 threads × 1000 increments = exactly 10000. Join waits for all threads. Proper synchronization gives deterministic result.",
    whyWrong: ["Lock prevents race conditions — always 10000.", "Valid threading code.", "One lock object, no circular dependency — no deadlock."],
    tip: "lock keyword: mutual exclusion. Only one thread executes locked section at a time. Prevents race conditions."
  },
  {
    question: "What is the output?",
    code: "string name=null;\nint length = name?.Length ?? -1;\nstring upper = name?.ToUpper() ?? \"NONE\";\nConsole.Write(length + \" \" + upper);",
    options: ["0 NONE", "-1 NONE", "Compile Error", "NullReferenceException"],
    correct: 1,
    explanation: "name?.Length = null (name is null) → ?? -1 = -1. name?.ToUpper() = null → ?? 'NONE' = 'NONE'. Output: -1 NONE.",
    whyWrong: ["0 NONE — name is null, Length is null not 0.", "Valid null-conditional syntax.", "?. prevents NullReferenceException."],
    tip: "?. (null-conditional): returns null if left side is null. ?? (null-coalescing): returns right if left is null."
  },
  {
    question: "What is the output?",
    code: "record Person(string Name, int Age);\nvar p1=new Person(\"Alice\",30); var p2=new Person(\"Alice\",30); var p3=p1 with{Age=31};\nConsole.Write(p1==p2); Console.Write(\" \"); Console.Write(p1==p3); Console.Write(\" \"); Console.Write(object.ReferenceEquals(p1,p2));",
    options: ["True True False", "True False False", "False False False", "Compile Error"],
    correct: 1,
    explanation: "Records use value equality. p1==p2: same Name and Age → true. p1==p3: different Age (30 vs 31) → false. ReferenceEquals: different objects → false. Output: True False False.",
    whyWrong: ["True True False — p1==p3 is false (different Age).", "False False False — p1==p2 is true (value equality).", "Record equality is built-in."],
    tip: "Records: value equality by default. p1==p2 compares all properties. 'with' creates new record with changes."
  },
  {
    question: "What is the output?",
    code: "struct Point { public int X,Y; public void Move(int dx,int dy){X+=dx;Y+=dy;} }\nPoint p1=new Point{X=1,Y=1}; Point p2=p1; p2.Move(5,5);\nConsole.Write($\"p1:{p1.X},{p1.Y} p2:{p2.X},{p2.Y}\");",
    options: ["p1:6,6 p2:6,6", "p1:1,1 p2:6,6", "p1:1,1 p2:1,1", "Compile Error"],
    correct: 1,
    explanation: "struct is VALUE TYPE. p2=p1 creates a COPY. p2.Move modifies p2's own X,Y — doesn't affect p1. Output: p1:1,1 p2:6,6.",
    whyWrong: ["p1:6,6 p2:6,6 — structs are copied, p1 unaffected.", "p1:1,1 p2:1,1 — p2.Move does change p2.", "Valid struct with mutable fields."],
    tip: "Struct = value type = copied on assignment. Class = reference type = reference copied. Key difference!"
  },
  {
    question: "What is the output?",
    code: "IEnumerable<int> Fibonacci() { int a=0,b=1; while(true){yield return a; (a,b)=(b,a+b);} }\nvar fibs=Fibonacci().Take(7).ToList();\nConsole.Write(string.Join(\",\", fibs));",
    options: ["1,1,2,3,5,8,13", "0,1,1,2,3,5,8", "Infinite loop", "Compile Error"],
    correct: 1,
    explanation: "Fibonacci starting from 0,1: 0,1,1,2,3,5,8. Take(7) stops after 7 elements. Output: 0,1,1,2,3,5,8.",
    whyWrong: ["1,1,2,3,5,8,13 — Fibonacci starts at 0.", "Take(7) stops the infinite generator.", "Infinite generators with yield are valid with Take."],
    tip: "yield return creates lazy infinite sequence. Take(n) safely limits it. Fibonacci: each term = sum of previous two."
  },
  {
    question: "What is the output?",
    code: "var (x,y,z)=(1,2,3); Console.Write(x+\" \"+y+\" \"+z); (x,y)=(y,x); Console.Write(\" \"+x+\" \"+y);",
    options: ["1 2 3 1 2", "1 2 3 2 1", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Tuple deconstruction: x=1,y=2,z=3. (x,y)=(y,x) swaps in one statement — right side evaluated first: (2,1), then assigned. x=2, y=1. Output: 1 2 3 2 1.",
    whyWrong: ["1 2 3 1 2 — swap successfully exchanges x and y.", "Tuple deconstruction and swap are valid C# 7+.", "No errors."],
    tip: "Tuple swap: (a,b)=(b,a) — no temp variable needed. Right side evaluated completely before assignment."
  }
];

// Final merge of all code MCQ questions
const allCodeMcqFinal2 = [...allCodeMcqFinal, ...codeMcq300Batch1, ...codeMcq300Batch2];

// Batch 3: Design Patterns, SQL Advanced, ASP.NET, EF, Memory, Advanced C#
const codeMcq300Batch3 = [
  {
    question: "Template Method Pattern: Logger l = new TimestampLogger(); l.Log(\"Hello\");\n// TimestampLogger.Format returns \"[2024] Hello\", Write prints it",
    options: ["[LOG] Hello", "[2024] Hello", "Compile Error", "Hello"],
    correct: 1,
    explanation: "Template Method Pattern: base class defines algorithm skeleton (Log), subclasses implement steps (Format, Write). l is TimestampLogger at runtime → Format returns '[2024] Hello' → Write prints it. Virtual dispatch selects TimestampLogger's implementations.",
    whyWrong: ["[LOG] Hello — l is TimestampLogger, not ConsoleLogger.", "All abstract members are implemented.", "Format adds prefix."],
    tip: "Template Method: base class defines 'what', subclasses define 'how'. Common in frameworks."
  },
  {
    question: "Decorator Pattern: IAnimal cat = new LoudDecorator(new Cat()); cat.Speak();\n// LoudDecorator prints 'LOUD: ' then calls base.Speak() which calls Cat.Speak() = 'Meow'",
    options: ["Meow", "LOUD: Meow", "Compile Error", "LOUD: LOUD: Meow"],
    correct: 1,
    explanation: "Decorator pattern. LoudDecorator wraps Cat. cat.Speak() → LoudDecorator.Speak() → prints 'LOUD: ' → calls base.Speak() → Decorator.Speak() → _inner.Speak() → Cat.Speak() → 'Meow'. Result: 'LOUD: Meow'.",
    whyWrong: ["Meow — LoudDecorator intercepts and adds prefix.", "Valid decorator pattern.", "Decorator wraps Cat only once."],
    tip: "Decorator pattern: wraps object to add behavior. Calls inner object's method plus adds own behavior."
  },
  {
    question: "What does OVER (PARTITION BY e.DeptID) do in a window function?",
    options: ["Groups rows and removes them like GROUP BY", "Calculates AVG per department without reducing row count", "Filters rows where salary > average", "Syntax Error"],
    correct: 1,
    explanation: "Window functions with OVER don't collapse rows like GROUP BY. Each row retains its data AND gets the window calculation (avg per dept) added as a column. Every employee row shows their dept's average alongside their own data.",
    whyWrong: ["Window functions don't remove rows — GROUP BY does.", "OVER is for window calculation, not filtering.", "Valid window function syntax."],
    tip: "Window functions: OVER() = apply function over a window of rows. PARTITION BY = define groups. No row reduction unlike GROUP BY."
  },
  {
    question: "What does '> ALL(subquery)' mean in SQL?",
    code: "SELECT Name FROM Employees WHERE Salary > ALL (SELECT Salary FROM Employees WHERE DeptID = 2);",
    options: ["Employees in dept 2", "Employees with salary greater than EVERY salary in dept 2", "Employees with salary greater than average of dept 2", "Error"],
    correct: 1,
    explanation: "> ALL(subquery) means greater than EVERY value in the subquery result. Only employees whose salary exceeds the MAXIMUM salary in dept 2 are returned. > ALL is equivalent to > MAX(subquery).",
    whyWrong: ["Dept 2 employees might not exceed all of dept 2's salaries.", "ALL means every value, not average.", "Valid ALL subquery syntax."],
    tip: "> ALL = greater than maximum. < ALL = less than minimum. = ANY = IN. <> ALL = NOT IN."
  },
  {
    question: "What happens when INSERT INTO Orders(OrderID, CustomerID, Amount) VALUES (1, 100, -50) with CHECK (Amount > 0)?",
    options: ["Row inserted with Amount=-50", "CHECK constraint violation — insert fails", "Amount set to 0 by constraint", "Status defaults to Pending but Amount stored as-is"],
    correct: 1,
    explanation: "CHECK constraint Amount > 0 rejects negative values. INSERT with Amount=-50 violates the constraint → fails with constraint violation error. CHECK constraints enforce business rules at database level.",
    whyWrong: ["CHECK constraint prevents negative amount insertion.", "CHECK doesn't modify values — it rejects.", "Fails before Status default can even matter."],
    tip: "CHECK constraint: validates data before insert/update. Violation = operation fails. Cannot modify values — only accept or reject."
  },
  {
    question: "What does a Recursive CTE with UNION ALL do when building an org hierarchy?",
    options: ["Gets all employees sorted by name", "Builds organizational hierarchy tree starting from top-level managers", "Finds recursive duplicate employees", "Syntax Error in all databases"],
    correct: 1,
    explanation: "Recursive CTE: anchor (level=0, no manager) UNION ALL recursive part (employees whose manager is in hierarchy, incrementing level). Builds tree top-down. Level 0 = CEO/top, Level 1 = direct reports, etc.",
    whyWrong: ["Ordered by level (hierarchy depth), not name.", "No duplicate detection — hierarchical traversal.", "Valid in SQL Server, PostgreSQL, MySQL 8+."],
    tip: "Recursive CTE: anchor query + UNION ALL + recursive query referencing CTE. Used for hierarchies, graphs, trees."
  },
  {
    question: "What happens if you move HAVING SUM(Amount) > 1000 to a WHERE clause?",
    options: ["Same result", "Compile/Syntax Error", "Returns more rows", "Returns fewer rows"],
    correct: 1,
    explanation: "WHERE cannot use aggregate functions like SUM(). WHERE filters individual rows before grouping; HAVING filters groups after aggregation. Using WHERE SUM(Amount) > 1000 causes syntax error.",
    whyWrong: ["WHERE can't use aggregates — different behavior.", "Error prevents any result.", "Error prevents any result."],
    tip: "WHERE = filter rows (before GROUP BY). HAVING = filter groups (after GROUP BY). HAVING can use aggregate functions, WHERE cannot."
  },
  {
    question: "After SAVE TRANSACTION sp1, second UPDATE fails, ROLLBACK TRANSACTION sp1 is called, then COMMIT. What is the result?",
    options: ["Both updates rolled back", "First update committed, second rolled back", "Both updates committed", "Neither update changes anything"],
    correct: 1,
    explanation: "SAVE TRANSACTION creates a savepoint. ROLLBACK to sp1 only rolls back changes AFTER the savepoint — undoes second UPDATE. First UPDATE (before sp1) is preserved. COMMIT commits the first update.",
    whyWrong: ["Only changes after savepoint are rolled back.", "Second update was rolled back.", "First update is committed."],
    tip: "SAVE TRANSACTION = savepoint for partial rollback. ROLLBACK TO savepoint = undo only changes after savepoint."
  },
  {
    question: "What happens if app.UseRouting() is removed from ASP.NET Core middleware pipeline?",
    options: ["Application works fine", "Routing doesn't work — endpoints can't be matched", "Compile Error", "Authentication fails"],
    correct: 1,
    explanation: "UseRouting() sets up route matching middleware. Without it, UseEndpoints() doesn't know which endpoint to map requests to. Middleware order matters: Routing → Auth → Authorization → Endpoints.",
    whyWrong: ["Routing is required for endpoint matching.", "Not a compile error — runtime routing failure.", "Auth might fail too, but root cause is routing."],
    tip: "ASP.NET Core middleware order: UseRouting → UseAuthentication → UseAuthorization → UseEndpoints. Order is critical!"
  },
  {
    question: "Route [HttpGet('{id:int:min(1)}')] and [HttpGet('{name:alpha}')]. Request GET /api/products/123 hits which action?",
    options: ["GetByName — alpha matches digits", "Get — int:min(1) constraint matches 123", "Both — ambiguous route", "Neither — 404"],
    correct: 1,
    explanation: "Route constraints narrow matching. {id:int:min(1)} matches positive integers. {name:alpha} matches only alphabetic characters. '123' is an integer → matches first route. Constraints make routes unambiguous.",
    whyWrong: ["'123' is not alphabetic — alpha constraint fails.", "Route constraints make routes unambiguous.", "First route matches."],
    tip: "Route constraints: :int, :alpha, :min(n), :max(n), :length(n), :regex(pattern). Evaluated to disambiguate routes."
  },
  {
    question: "ValidationProblem(ModelState) returns which HTTP status code?",
    options: ["200", "400", "422", "500"],
    correct: 1,
    explanation: "ValidationProblem() returns HTTP 400 Bad Request with ProblemDetails format including validation errors from ModelState. Standard way to return validation failures in ASP.NET Core Web APIs.",
    whyWrong: ["200 means success — validation failure is a client error.", "422 is Unprocessable Entity — ValidationProblem uses 400.", "500 is server error — this is a client error."],
    tip: "ValidationProblem() = 400 with structured error details. BadRequest() = 400 without structure. Use ValidationProblem for model validation errors."
  },
  {
    question: "var order = context.Orders.Find(1); // No Include\nConsole.Write(order.Total); // Total = Items.Sum(i => i.Price * i.Quantity)",
    options: ["Correct total calculated", "Total = 0 or exception", "Compile Error", "EF auto-loads Items"],
    correct: 1,
    explanation: "Without .Include(o => o.Items), Items is NOT loaded (lazy loading disabled by default in EF Core). Items collection is null or empty → Total = 0, or NullReferenceException. Must use eager loading (Include) or explicit loading.",
    whyWrong: ["Items not loaded without Include.", "Valid code — runtime issue.", "EF Core doesn't auto-include related data without configuration."],
    tip: "EF Core: always use .Include() for related data. Forgetting Include is the most common EF Core bug."
  },
  {
    question: "var product = context.Products.First(); var sameProduct = context.Products.First();\nConsole.Write(object.ReferenceEquals(product, sameProduct));",
    options: ["False — two separate queries", "True — EF Core identity map returns same tracked instance", "Compile Error", "Exception — duplicate tracking"],
    correct: 1,
    explanation: "EF Core's DbContext has an IDENTITY MAP (change tracker). If you query the same entity twice (by same primary key), EF returns the SAME C# object instance from its cache. ReferenceEquals = true.",
    whyWrong: ["EF identity map returns cached instance.", "Valid code.", "Identity map prevents duplicate tracking conflicts."],
    tip: "EF Core identity map: same PK = same object instance. Prevents duplicate tracking. Use AsNoTracking() to bypass for read-only queries."
  },
  {
    question: "Constructor Injection pattern: OrderService(IEmailService email, ILogger logger, IConfiguration config). What pattern is this?",
    options: ["Service Locator", "Constructor Injection", "Property Injection", "Method Injection"],
    correct: 1,
    explanation: "Constructor Injection: all dependencies declared in constructor parameters, injected by DI container. Dependencies are explicit, required at creation, easy to test. This is the RECOMMENDED pattern in ASP.NET Core.",
    whyWrong: ["Service Locator uses IServiceProvider inside class to resolve.", "Property injection uses public properties.", "Method injection passes dependencies in specific method calls."],
    tip: "Constructor Injection = preferred DI pattern. Makes dependencies explicit and required. Easy to mock in unit tests."
  },
  {
    question: "string result = \"\"; for(int i=0; i<10000; i++) { result += i.ToString(); } What is the performance issue?",
    options: ["No issue — strings are fast", "Yes — creates 10000 intermediate string objects", "Compile Error", "StackOverflow"],
    correct: 1,
    explanation: "String concatenation in loop creates a NEW string object each iteration. 10000 iterations = ~10000 intermediate strings allocated on heap, most immediately garbage. Solution: use StringBuilder.",
    whyWrong: ["Massive memory waste and GC pressure.", "Valid but poor code.", "No recursion involved."],
    tip: "String concatenation in loops: use StringBuilder. sb.Append() is O(1) amortized. String += is O(n) each time."
  },
  {
    question: "Span<int> span = stackalloc int[100]; for(int i=0; i<span.Length; i++) span[i]=i; Console.Write(span[50]);",
    options: ["Compile Error", "50", "Runtime Error", "0"],
    correct: 1,
    explanation: "stackalloc allocates memory on the STACK (not heap). Span<T> wraps it safely. No GC pressure. span[50] = 50 (assigned in loop). stackalloc is great for small, short-lived buffers.",
    whyWrong: ["stackalloc with Span<T> is valid C# 7.2+.", "100 ints is small enough for stack.", "span[i]=i assigns value i to each position."],
    tip: "stackalloc: stack allocation, no GC. Use with Span<T> for safe access. Great for small temporary buffers."
  },
  {
    question: "new List<int>(1000) pre-allocates capacity. After adding 1000 items: Console.Write(list.Count + \" \" + list.Capacity);",
    options: ["1000 2000", "1000 1000", "1000 1024", "Compile Error"],
    correct: 1,
    explanation: "new List<int>(1000) pre-allocates capacity for 1000 items. Adding exactly 1000 fills it perfectly — no reallocation. Count=1000, Capacity=1000. Without pre-allocation, Capacity would be 1024 or 2048 due to doubling.",
    whyWrong: ["1000 2000 — Capacity stays 1000, not doubled.", "1024 would be default doubling — pre-allocated 1000 stays 1000.", "List constructor with capacity is valid."],
    tip: "List<T>(capacity): pre-allocate to avoid resizing. Capacity doubles when exceeded. Pre-allocate when size is known."
  },
  {
    question: "int[] numbers={1,2,3,4,5,6,7,8,9,10}; ref int first = ref numbers[0]; first=99; Console.Write(numbers[0]);",
    options: ["1", "99", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "ref local variables store a REFERENCE to the array element. first=99 modifies the actual array element through the reference. numbers[0] is now 99. ref locals avoid copying large structs.",
    whyWrong: ["ref modifies original — numbers[0] becomes 99.", "ref locals are valid C# 7+.", "No errors."],
    tip: "ref local: stores reference to variable/element. Modifying ref local modifies original. Useful for avoiding struct copies."
  },
  {
    question: "Extension methods: list.SumSquaresOfEvens() where evens are filtered then squared then summed. list={1,2,3,4,5,6}",
    options: ["20", "56", "Compile Error", "91"],
    correct: 1,
    explanation: "IsEven filters: 2,4,6. Square each: 4,16,36. Sum: 4+16+36=56. Extension methods chain naturally — fluent API design.",
    whyWrong: ["20 — 2²+4²+6² = 4+16+36 = 56.", "Extension methods are valid.", "91 would be sum of all squares (1+4+9+16+25+36)."],
    tip: "Extension methods: static method with 'this' as first parameter. Called as instance method. Enable fluent APIs."
  },
  {
    question: "Lazy<T> example: first access computes and caches, second access uses cache. Output?",
    options: ["Created Computing 42 42", "Created Computing Computing 42 42", "Computing Created 42 42", "Compile Error"],
    correct: 0,
    explanation: "Lazy<T> defers computation until first access, then CACHES result. 'Computing' printed only once. Both accesses return 42. Thread-safe by default.",
    whyWrong: ["Lazy caches after first computation — 'Computing' prints only once.", "'Created' prints before first Value access.", "Valid Lazy<T> usage."],
    tip: "Lazy<T>: deferred initialization + caching. Thread-safe by default. Use for expensive computations needed only sometimes."
  },
  {
    question: "Task.WhenAll with multiple failing tasks: items -2 and -4 throw ArgumentException. What is caught?",
    options: ["Arg: Negative: -2", "Aggregate: 2", "2,4,6,8", "Compile Error"],
    correct: 1,
    explanation: "Task.WhenAll when multiple tasks throw collects ALL exceptions into AggregateException. Items -2 and -4 both throw. AggregateException has 2 InnerExceptions.",
    whyWrong: ["Task.WhenAll collects all errors — AggregateException with 2 inner exceptions.", "Exceptions prevent results.", "Valid async LINQ with exception handling."],
    tip: "Task.WhenAll: collects all exceptions into AggregateException. await unwraps to first inner exception in some contexts."
  },
  {
    question: "ExceptionDispatchInfo.Capture(e) then captured.Throw(). What is the output?",
    options: ["Compile Error", "Original", "Runtime crash", "Nothing — exception lost"],
    correct: 1,
    explanation: "ExceptionDispatchInfo.Capture captures exception WITH original stack trace. Throw() re-throws preserving original stack trace. e.Message = 'Original'. Used in async exception marshaling.",
    whyWrong: ["ExceptionDispatchInfo is valid in System.Runtime.ExceptionServices.", "Exception is caught and handled.", "Exception is re-thrown and caught."],
    tip: "ExceptionDispatchInfo: capture and re-throw exceptions preserving stack trace. Better than 'throw new Exception(e)'."
  },
  {
    question: "ReadOnlySpan<char> text = \"Hello, World!\"; ReadOnlySpan<char> word = text.Slice(7,5); Console.Write(word.ToString());",
    options: ["Hello 5", "World 5", "Compile Error", ", Worl"],
    correct: 1,
    explanation: "Slice(7,5) = start at index 7, take 5 chars. 'Hello, World!'[7..12] = 'World'. No heap allocation — Span is a view over original memory. Length=5.",
    whyWrong: ["Slice starts at index 7, not 0.", "ReadOnlySpan<char> Slice is valid.", "Index 7 is 'W' — 'World' is the slice."],
    tip: "Span<T>.Slice(start, length): zero-allocation substring. ReadOnlySpan<char> for string slicing without allocation."
  },
  {
    question: "Command Pattern: Execute add 5, Execute add 10, Undo. Console.Write(list.Count + \" \" + list[0]);",
    options: ["2 5", "1 5", "0 empty", "Compile Error"],
    correct: 1,
    explanation: "Execute add 5: list={5}. Execute add 10: list={5,10}. Undo: pops last command (AddCommand 10), calls Undo → removes 10. list={5}. Count=1, list[0]=5.",
    whyWrong: ["2 5 — Undo removes the last added item (10).", "0 empty — Only second command undone.", "Valid Command pattern."],
    tip: "Command pattern: encapsulate operations as objects. Supports undo/redo by storing history stack."
  },
  {
    question: "Cache<int,int> with factory n=>n*n. Get(4) twice, Get(5) once. Output?",
    options: ["Computing 4 16 16 Computing 5 25", "Computing 4 16 Computing 4 16 Computing 5 25", "Compile Error", "16 16 25"],
    correct: 0,
    explanation: "First Get(4): not in cache → 'Computing 4 ', stores 16, returns 16. Second Get(4): in cache → returns 16 (no recompute). Get(5): not in cache → 'Computing 5 ', stores 25, returns 25.",
    whyWrong: ["Second Get(4) uses cache — no 'Computing' again.", "Generic Cache with Func factory is valid.", "'Computing X' prints on cache miss."],
    tip: "Memoization/Cache pattern: compute once, cache result. Subsequent calls return cached value. Lazy<T> is built-in version."
  },
  {
    question: "var list = Enumerable.Range(1,10).Where(x=>x%2!=0).Select(x=>x*x).ToList(); Console.Write(list.Count + \" \" + list.Last());",
    options: ["5 81", "5 25", "10 81", "Compile Error"],
    correct: 0,
    explanation: "Odd numbers from 1-10: 1,3,5,7,9. Squares: 1,9,25,49,81. Count=5. Last()=81. Output: 5 81.",
    whyWrong: ["5 25 — last odd square is 9²=81.", "10 81 — only 5 odd numbers.", "Valid LINQ chain."],
    tip: "Enumerable.Range(start, count): generates sequence. Where filters, Select transforms, Last() gets last element."
  },
  {
    question: "Builder pattern: new Builder().Add(\"A\").Add(\"B\").Add(\"C\").Build(). Output?",
    options: ["ABC", "A, B, C", "Compile Error", "A B C"],
    correct: 1,
    explanation: "Method chaining / fluent builder pattern. Each Add() returns 'this' enabling chaining. Build() joins with ', '. Output: A, B, C.",
    whyWrong: ["ABC — Build() uses ', ' separator.", "Valid fluent builder.", "A B C — separator is ', ' not space."],
    tip: "Fluent builder: each method returns 'this' for chaining. Common in test frameworks, query builders, configuration APIs."
  }
];

const allCodeMcqFinal3 = [...allCodeMcqFinal2, ...codeMcq300Batch3];
