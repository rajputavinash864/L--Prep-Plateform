const patternBatch1 = [
  {
    question: "What is the output?",
    code: "class A {\n    public A() { Console.Write(\"A \"); }\n}\nclass B : A {\n    public B() { Console.Write(\"B \"); }\n}\nclass C : B {\n    public C() { Console.Write(\"C \"); }\n}\nnew C();",
    options: ["C B A", "A B C", "C A B", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: A B C.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Test {\n    static int x = 5;\n    static Test() { x = 10; Console.Write(x); }\n    public Test() { Console.Write(x); }\n}\nnew Test(); new Test();",
    options: ["10 10 10", "10 10", "5 10 10", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 10 10.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What happens?",
    code: "class A {\n    public A(int x) { Console.Write(\"A\" + x); }\n}\nclass B : A {\n    public B() { Console.Write(\"B\"); }\n}\nnew B();",
    options: ["AB", "BA", "Compile Error", "Runtime Error"],
    correct: 2,
    explanation: "Base class has no parameterless constructor",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Demo {\n    int x;\n    public Demo() { x = 10; }\n    public Demo(int a) { x = a; }\n    public Demo(int a, int b) { x = a + b; }\n    static void Main() {\n        Demo d = new Demo(3, 4);\n        Console.Write(d.x);\n    }\n}",
    options: ["3", "4", "7", "10"],
    correct: 2,
    explanation: "The correct answer is: 7.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class X {\n    public X() { Console.Write(\"X\"); }\n    ~X() { Console.Write(\"~X\"); }\n}\nstatic void Main() {\n    X obj = new X();\n    Console.Write(\"M\");\n}",
    options: ["X M", "X M ~X", "~X X M", "X ~X M"],
    correct: 1,
    explanation: "destructor called at GC",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Counter {\n    static int count = 0;\n    public Counter() { count++; }\n    public static int GetCount() => count;\n}\nnew Counter(); new Counter(); new Counter();\nConsole.Write(Counter.GetCount());",
    options: ["1", "2", "3", "0"],
    correct: 2,
    explanation: "The correct answer is: 3.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public int x = 5;\n    public A() { x = 10; }\n}\nclass B : A {\n    public B() { Console.Write(x); }\n}\nnew B();",
    options: ["5", "10", "0", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 10.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Test {\n    public Test() { Console.Write(\"1\"); }\n    public Test(string s) : this() { Console.Write(\"2\"); }\n    public Test(int i) : this(\"hi\") { Console.Write(\"3\"); }\n}\nnew Test(5);",
    options: ["3 2 1", "1 2 3", "1 3 2", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 1 2 3.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public virtual void Show() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public override void Show() { Console.Write(\"B\"); }\n}\nA obj = new B();\nobj.Show();",
    options: ["A", "B", "AB", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: B.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public void Show() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public new void Show() { Console.Write(\"B\"); }\n}\nA obj = new B();\nobj.Show();",
    options: ["B", "A", "AB", "Compile Error"],
    correct: 1,
    explanation: "method hiding, not overriding",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Animal {\n    public virtual string Sound() => \"...\";\n}\nclass Dog : Animal {\n    public override string Sound() => \"Woof\";\n}\nclass Cat : Animal {\n    public override string Sound() => \"Meow\";\n}\nAnimal[] arr = { new Dog(), new Cat() };\nforeach(var a in arr) Console.Write(a.Sound() + \" \");",
    options: ["... ...", "Woof Meow", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: Woof Meow.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public virtual void Print() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public override void Print() { Console.Write(\"B\"); }\n}\nclass C : B {\n    public override void Print() { Console.Write(\"C\"); }\n}\nA obj = new C();\nobj.Print();",
    options: ["A", "B", "C", "ABC"],
    correct: 2,
    explanation: "The correct answer is: C.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public void M() { Console.Write(\"A.M\"); }\n    public virtual void V() { Console.Write(\"A.V\"); }\n}\nclass B : A {\n    public new void M() { Console.Write(\"B.M\"); }\n    public override void V() { Console.Write(\"B.V\"); }\n}\nA x = new B();\nx.M(); x.V();",
    options: ["B.M B.V", "A.M A.V", "A.M B.V", "B.M A.V"],
    correct: 2,
    explanation: "The correct answer is: A.M B.V.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Shape {\n    public virtual double Area() => 0;\n}\nclass Circle : Shape {\n    double r;\n    public Circle(double r) { this.r = r; }\n    public override double Area() => 3.14 * r * r;\n}\nShape s = new Circle(5);\nConsole.Write(s.Area());",
    options: ["0", "78.5", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 78.5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A { public A() { Console.Write(\"A\"); } }\nclass B : A { public B() { Console.Write(\"B\"); } }\nclass C : A { public C() { Console.Write(\"C\"); } }\nclass D : B { public D() { Console.Write(\"D\"); } }\nnew D();",
    options: ["ABCD", "ABD", "ABDC", "DABC"],
    correct: 1,
    explanation: "The correct answer is: ABD.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Base {\n    public virtual void Foo() { Console.Write(\"Base\"); }\n}\nclass Child : Base {\n    public override void Foo() {\n        base.Foo();\n        Console.Write(\"Child\");\n    }\n}\nnew Child().Foo();",
    options: ["Child", "Base", "BaseChild", "ChildBase"],
    correct: 2,
    explanation: "The correct answer is: BaseChild.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public static void Hello() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public static void Hello() { Console.Write(\"B\"); }\n}\nA obj = new B();\nobj.Hello();",
    options: ["B", "A", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "static methods are not polymorphic",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What happens?",
    code: "class A {\n    public virtual void M() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public sealed override void M() { Console.Write(\"B\"); }\n}\nclass C : B {\n    public override void M() { Console.Write(\"C\"); }\n}",
    options: ["Outputs C", "Outputs B", "Compile Error", "Runtime Error"],
    correct: 2,
    explanation: "cannot override sealed method",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class Vehicle {\n    public abstract void Start();\n    public void Stop() { Console.Write(\"Stopped\"); }\n}\nclass Car : Vehicle {\n    public override void Start() { Console.Write(\"Car Started\"); }\n}\nVehicle v = new Car();\nv.Start(); v.Stop();",
    options: ["Car Started", "Stopped", "Car StartedStopped", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: Car StartedStopped.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IFly { void Fly(); }\ninterface ISwim { void Swim(); }\nclass Duck : IFly, ISwim {\n    public void Fly() { Console.Write(\"Flying \"); }\n    public void Swim() { Console.Write(\"Swimming\"); }\n}\nDuck d = new Duck();\nd.Fly(); d.Swim();",
    options: ["Compile Error", "Flying Swimming", "Swimming Flying", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: Flying Swimming.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IA { void Show(); }\ninterface IB { void Show(); }\nclass C : IA, IB {\n    void IA.Show() { Console.Write(\"IA\"); }\n    void IB.Show() { Console.Write(\"IB\"); }\n}\nC obj = new C();\n((IA)obj).Show();\n((IB)obj).Show();",
    options: ["IA IB", "Compile Error", "IB IA", "Runtime Error"],
    correct: 0,
    explanation: "The correct answer is: IA IB.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class A {\n    public abstract void M();\n    public void P() { Console.Write(\"P\"); }\n}\nabstract class B : A {\n    public void Q() { Console.Write(\"Q\"); }\n}\nclass C : B {\n    public override void M() { Console.Write(\"M\"); }\n}\nC obj = new C();\nobj.M(); obj.P(); obj.Q();",
    options: ["Compile Error", "MPQ", "MQP", "PMQ"],
    correct: 1,
    explanation: "The correct answer is: MPQ.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IAnimal {\n    string Name { get; }\n    void Speak();\n}\nclass Dog : IAnimal {\n    public string Name => \"Dog\";\n    public void Speak() => Console.Write(\"Woof\");\n}\nIAnimal a = new Dog();\nConsole.Write(a.Name);\na.Speak();",
    options: ["DogWoof", "Compile Error", "Woof", "Dog"],
    correct: 0,
    explanation: "The correct answer is: DogWoof.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class A {\n    public A() { Console.Write(\"A\"); }\n    public abstract void M();\n}\nclass B : A {\n    public B() { Console.Write(\"B\"); }\n    public override void M() { Console.Write(\"M\"); }\n}\nnew B();",
    options: ["BM", "AB", "ABM", "BA"],
    correct: 1,
    explanation: "The correct answer is: AB.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface ITest {\n    int X { get; set; }\n}\nclass MyClass : ITest {\n    public int X { get; set; } = 42;\n}\nITest obj = new MyClass();\nConsole.Write(obj.X);",
    options: ["0", "42", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 42.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IBase { void M(); }\ninterface IDerived : IBase { void N(); }\nclass MyClass : IDerived {\n    public void M() { Console.Write(\"M\"); }\n    public void N() { Console.Write(\"N\"); }\n}\nIBase b = new MyClass();\nb.M();\n// b.N(); // this line commented",
    options: ["MN", "M", "Compile Error", "N"],
    correct: 1,
    explanation: "The correct answer is: M.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class Shape {\n    public abstract double Area();\n    public void Display() => Console.Write(\"Area: \" + Area());\n}\nclass Rect : Shape {\n    public override double Area() => 4 * 5;\n}\nnew Rect().Display();",
    options: ["Area: 0", "Area: 20", "Compile Error", "20"],
    correct: 1,
    explanation: "The correct answer is: Area: 20.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface I1 { void M() { Console.Write(\"I1\"); } }  // default method C# 8+\nclass A : I1 { }\nA obj = new A();\n((I1)obj).M();",
    options: ["Compile Error", "I1", "Runtime Error", "Nothing"],
    correct: 1,
    explanation: "C# 8+ supports default interface methods",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class A {\n    public virtual void M() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public override void M() { Console.Write(\"B\"); }\n}\nclass C : B {\n    public override void M() {\n        base.M();\n        Console.Write(\"C\");\n    }\n}\nA obj = new C();\nobj.M();",
    options: ["AC", "BC", "ABC", "C"],
    correct: 1,
    explanation: "The correct answer is: BC.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IShape { double Area(); }\nclass Circle : IShape {\n    public double Area() => 3.14 * 2 * 2;\n}\nclass Square : IShape {\n    public double Area() => 4 * 4;\n}\nIShape[] shapes = { new Circle(), new Square() };\nforeach(var s in shapes) Console.Write(s.Area() + \" \");",
    options: ["0 0", "12.56 16", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 12.56 16.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Employee {\n    private int salary;\n    public int Salary {\n        get => salary;\n        set { if(value > 0) salary = value; }\n    }\n}\nEmployee e = new Employee();\ne.Salary = -100;\nConsole.Write(e.Salary);",
    options: ["-100", "0", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "setter rejects negative, salary stays 0",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    internal int x = 10;\n}\n// In same assembly:\nclass B {\n    static void Main() {\n        A a = new A();\n        Console.Write(a.x);\n    }\n}",
    options: ["Compile Error", "10", "0", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 10.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What happens?",
    code: "class Person {\n    public string Name { get; private set; }\n    public Person(string n) { Name = n; }\n}\nPerson p = new Person(\"Alice\");\np.Name = \"Bob\"; // this line",
    options: ["Name becomes Bob", "Compile Error", "Runtime Error", "Name stays Alice"],
    correct: 1,
    explanation: "private setter",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Box {\n    private int _val;\n    public int Val {\n        get { return _val * 2; }\n        set { _val = value; }\n    }\n}\nBox b = new Box();\nb.Val = 5;\nConsole.Write(b.Val);",
    options: ["5", "10", "25", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 10.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What happens?",
    code: "class Counter {\n    public int Count { get; init; }\n}\nCounter c = new Counter { Count = 5 };\nc.Count = 10; // this line",
    options: ["Count becomes 10", "Compile Error", "Runtime Error", "Count stays 5"],
    correct: 1,
    explanation: "init-only property",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public const int X = 10;\n    public static int Y = 20;\n}\nA.Y = 30;\nConsole.Write(A.X + \" \" + A.Y);",
    options: ["10 20", "10 30", "Compile Error", "30 30"],
    correct: 1,
    explanation: "The correct answer is: 10 30.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What happens?",
    code: "class Test {\n    public readonly int x;\n    public Test() { x = 5; }\n    public void Change() { x = 10; }\n}",
    options: ["x becomes 10", "Compile Error", "Runtime Error", "x stays 5"],
    correct: 1,
    explanation: "readonly can only be set in constructor",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    static int x = 0;\n    public void Inc() { x++; }\n    public int Get() => x;\n}\nA a1 = new A(); A a2 = new A();\na1.Inc(); a1.Inc(); a2.Inc();\nConsole.Write(a2.Get());",
    options: ["1", "2", "3", "0"],
    correct: 2,
    explanation: "static x shared across instances",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What happens?",
    code: "class Demo {\n    public const int A = 5;\n    public static readonly int B = 10;\n}\nDemo.B = 20; // this line",
    options: ["B becomes 20", "Compile Error", "Runtime Error", "Works fine"],
    correct: 1,
    explanation: "static readonly cannot be reassigned after init",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class X {\n    static X() { Console.Write(\"Static \"); }\n    public X() { Console.Write(\"Instance \"); }\n}\nX a = new X();\nX b = new X();",
    options: ["Static Instance Static Instance", "Static Instance Instance", "Instance Instance", "Static Static Instance Instance"],
    correct: 1,
    explanation: "The correct answer is: Static Instance Instance.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s1 = \"Hello\";\nstring s2 = s1;\ns1 = \"World\";\nConsole.Write(s1 + \" \" + s2);",
    options: ["World World", "Hello Hello", "World Hello", "Hello World"],
    correct: 2,
    explanation: "The correct answer is: World Hello.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string a = \"abc\";\nstring b = \"abc\";\nConsole.Write(a == b);\nConsole.Write(\" \");\nConsole.Write(object.ReferenceEquals(a, b));",
    options: ["False False", "True False", "True True", "False True"],
    correct: 2,
    explanation: "string interning",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"Hello World\";\nConsole.Write(s.Substring(6, 5));",
    options: ["Hello", "World", "orld", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: World.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "StringBuilder sb = new StringBuilder(\"Hello\");\nsb.Append(\" World\");\nsb.Replace(\"World\", \"C#\");\nConsole.Write(sb.ToString());",
    options: ["Hello World", "Hello C#", "Compile Error", "Hello"],
    correct: 1,
    explanation: "The correct answer is: Hello C#.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"ABCDE\";\nConsole.Write(s[1]);\nConsole.Write(s.Length);",
    options: ["A5", "B5", "B4", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: B5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = null;\nConsole.Write(s?.Length ?? -1);",
    options: ["Compile Error", "Runtime NullReferenceException", "-1", "0"],
    correct: 2,
    explanation: "The correct answer is: -1.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"Hello\";\ns.ToUpper();\nConsole.Write(s);",
    options: ["HELLO", "Hello", "Compile Error", "hello"],
    correct: 1,
    explanation: "strings are immutable; ToUpper returns new string",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"  Hello  \";\nConsole.Write(s.Trim().Length);",
    options: ["9", "5", "7", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string[] parts = \"a,b,c,d\".Split(',');\nConsole.Write(parts.Length + \" \" + parts[2]);",
    options: ["3 c", "4 c", "4 b", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 4 c.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "StringBuilder sb = new StringBuilder();\nfor(int i = 0; i < 3; i++) sb.Append(i);\nConsole.Write(sb);",
    options: ["0 1 2", "012", "3", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 012.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  }
];

const patternBatch2 = [
  {
    question: "Output?",
    code: "int[] arr = new int[5];\nConsole.Write(arr[2]);",
    options: ["Compile Error", "Runtime Error", "0", "null"],
    correct: 2,
    explanation: "default value of int",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[,] matrix = new int[3,3];\nmatrix[1,2] = 7;\nConsole.Write(matrix[1,2] + \" \" + matrix[0,0]);",
    options: ["7 0", "0 7", "Compile Error", "Runtime Error"],
    correct: 0,
    explanation: "The correct answer is: 7 0.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[][] jagged = new int[3][];\njagged[0] = new int[]{1,2};\njagged[1] = new int[]{3,4,5};\nConsole.Write(jagged[1][2]);",
    options: ["4", "5", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] arr = {5,3,8,1,9};\nArray.Sort(arr);\nConsole.Write(arr[0] + \" \" + arr[4]);",
    options: ["5 9", "1 9", "9 1", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 1 9.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] a = {1,2,3};\nint[] b = a;\nb[0] = 99;\nConsole.Write(a[0]);",
    options: ["1", "99", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "arrays are reference types",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] arr = {10,20,30,40,50};\nConsole.Write(arr.Length + \" \" + arr[arr.Length-1]);",
    options: ["4 40", "5 50", "5 40", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 5 50.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "void Add(ref int x) { x += 10; }\nint n = 5;\nAdd(ref n);\nConsole.Write(n);",
    options: ["5", "10", "15", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: 15.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "void Init(out int x) { x = 42; }\nint val;\nInit(out val);\nConsole.Write(val);",
    options: ["0", "42", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 42.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "void Sum(params int[] nums) {\n    int s = 0;\n    foreach(var n in nums) s += n;\n    Console.Write(s);\n}\nSum(1, 2, 3, 4, 5);",
    options: ["10", "15", "Compile Error", "1"],
    correct: 1,
    explanation: "The correct answer is: 15.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What happens?",
    code: "void M(out int x) { }  // x never assigned\nint v;\nM(out v);\nConsole.Write(v);",
    options: ["Outputs 0", "Compile Error", "Runtime Error", "Outputs garbage value"],
    correct: 1,
    explanation: "out parameter must be assigned before method returns",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "try {\n    int x = 0;\n    int y = 10 / x;\n    Console.Write(\"OK\");\n}\ncatch(DivideByZeroException) { Console.Write(\"Div0\"); }\ncatch(Exception) { Console.Write(\"Ex\"); }\nfinally { Console.Write(\"Finally\"); }",
    options: ["OKFinally", "Div0Finally", "ExFinally", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Div0Finally.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "try {\n    try { throw new ArgumentException(); }\n    finally { Console.Write(\"Inner \"); }\n}\ncatch(ArgumentException) { Console.Write(\"Caught\"); }",
    options: ["Caught", "Inner Caught", "Inner", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Inner Caught.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "static int M() {\n    try { return 1; }\n    finally { return 2; }\n}\nConsole.Write(M());",
    options: ["1", "2", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "finally overrides return value",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "try {\n    int[] arr = new int[3];\n    arr[5] = 10;\n}\ncatch(IndexOutOfRangeException e) { Console.Write(\"Index: \" + e.Message.Length > 0); }",
    options: ["Compile Error", "Index: True", "Runtime Error", "Nothing"],
    correct: 1,
    explanation: "The correct answer is: Index: True.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "try { Console.Write(\"A\"); }\ncatch { Console.Write(\"B\"); }\nfinally { Console.Write(\"C\"); }\nConsole.Write(\"D\");",
    options: ["ABCD", "ACD", "AC", "ABD"],
    correct: 1,
    explanation: "The correct answer is: ACD.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "void M() {\n    throw new InvalidOperationException(\"Oops\");\n}\ntry { M(); }\ncatch(Exception e) { Console.Write(e.Message); }",
    options: ["Compile Error", "Oops", "InvalidOperationException", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: Oops.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "List<int> list = new List<int> {1,2,3,4,5};\nlist.Remove(3);\nConsole.Write(list.Count + \" \" + list[2]);",
    options: ["5 3", "4 4", "4 3", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 4 4.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Dictionary<string,int> d = new Dictionary<string,int>();\nd[\"a\"] = 1; d[\"b\"] = 2; d[\"a\"] = 10;\nConsole.Write(d.Count + \" \" + d[\"a\"]);",
    options: ["3 10", "2 10", "2 1", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 2 10.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Stack<int> st = new Stack<int>();\nst.Push(1); st.Push(2); st.Push(3);\nConsole.Write(st.Pop() + \" \" + st.Peek());",
    options: ["1 2", "3 2", "3 3", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 3 2.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Queue<int> q = new Queue<int>();\nq.Enqueue(10); q.Enqueue(20); q.Enqueue(30);\nConsole.Write(q.Dequeue() + \" \" + q.Peek());",
    options: ["30 10", "10 20", "20 10", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 10 20.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "HashSet<int> hs = new HashSet<int>();\nhs.Add(1); hs.Add(2); hs.Add(1); hs.Add(3);\nConsole.Write(hs.Count);",
    options: ["4", "3", "2", "Compile Error"],
    correct: 1,
    explanation: "HashSet does not allow duplicates",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "List<string> fruits = new List<string>{\"Apple\",\"Banana\",\"Cherry\"};\nfruits.Insert(1, \"Mango\");\nConsole.Write(fruits[1] + \" \" + fruits.Count);",
    options: ["Banana 4", "Mango 4", "Mango 3", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Mango 4.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "delegate int Op(int a, int b);\nOp add = (a,b) => a + b;\nOp mul = (a,b) => a * b;\nConsole.Write(add(3,4) + \" \" + mul(3,4));",
    options: ["7 12", "12 7", "Compile Error", "34 34"],
    correct: 0,
    explanation: "The correct answer is: 7 12.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Action<int> print = x => Console.Write(x * 2);\nprint(5);\nprint(3);",
    options: ["5 3", "10 6", "Compile Error", "15"],
    correct: 1,
    explanation: "The correct answer is: 10 6.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Func<int,int,int> power = (b,e) => (int)Math.Pow(b,e);\nConsole.Write(power(2,10));",
    options: ["20", "1024", "Compile Error", "512"],
    correct: 1,
    explanation: "The correct answer is: 1024.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "delegate void MyDelegate();\nMyDelegate d = null;\nd += () => Console.Write(\"A\");\nd += () => Console.Write(\"B\");\nd();",
    options: ["A", "B", "AB", "Compile Error"],
    correct: 2,
    explanation: "multicast delegate calls both",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Predicate<int> isEven = n => n % 2 == 0;\nConsole.Write(isEven(4) + \" \" + isEven(7));",
    options: ["True True", "True False", "False True", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: True False.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] nums = {1,2,3,4,5,6,7,8,9,10};\nvar evens = nums.Where(n => n % 2 == 0).ToList();\nConsole.Write(evens.Count + \" \" + evens[0]);",
    options: ["5 2", "10 2", "4 2", "Compile Error"],
    correct: 0,
    explanation: "The correct answer is: 5 2.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] arr = {3,1,4,1,5,9,2,6};\nvar result = arr.OrderBy(x => x).First();\nConsole.Write(result);",
    options: ["3", "1", "9", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 1.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var names = new List<string>{\"Alice\",\"Bob\",\"Charlie\",\"Dave\"};\nvar filtered = names.Where(n => n.Length > 3).Select(n => n.ToUpper());\nforeach(var n in filtered) Console.Write(n + \" \");",
    options: ["ALICE CHARLIE DAVE", "ALICE BOB CHARLIE DAVE", "ALICE CHARLIE DAVE", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: ALICE CHARLIE DAVE.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] nums = {1,2,3,4,5};\nint sum = nums.Aggregate((a,b) => a + b);\nConsole.Write(sum);",
    options: ["5", "15", "120", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 15.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var data = new[]{ new{Name=\"A\",Age=25}, new{Name=\"B\",Age=20}, new{Name=\"C\",Age=30} };\nvar res = data.OrderByDescending(x => x.Age).Select(x => x.Name).First();\nConsole.Write(res);",
    options: ["A", "B", "C", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: C.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "T Max<T>(T a, T b) where T : IComparable<T> {\n    return a.CompareTo(b) > 0 ? a : b;\n}\nConsole.Write(Max(10, 20));\nConsole.Write(Max(\"apple\", \"mango\"));",
    options: ["20apple", "20mango", "Compile Error", "10apple"],
    correct: 1,
    explanation: "The correct answer is: 20mango.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Pair<T,U> {\n    public T First; public U Second;\n}\nvar p = new Pair<int,string>{ First=1, Second=\"Hi\" };\nConsole.Write(p.First + \" \" + p.Second);",
    options: ["Compile Error", "1 Hi", "0", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 1 Hi.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Stack<T> {\n    private List<T> items = new List<T>();\n    public void Push(T item) => items.Add(item);\n    public T Pop() { var last=items[^1]; items.RemoveAt(items.Count-1); return last; }\n}\nvar s = new Stack<int>();\ns.Push(1); s.Push(2); s.Push(3);\nConsole.Write(s.Pop());",
    options: ["1", "2", "3", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: 3.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 10;\nobject o = x;       // boxing\nx = 20;\nConsole.Write(x + \" \" + (int)o);",
    options: ["20 20", "10 10", "20 10", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: 20 10.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "struct Point { public int X, Y; }\nPoint p1 = new Point{X=1,Y=2};\nPoint p2 = p1;\np2.X = 99;\nConsole.Write(p1.X + \" \" + p2.X);",
    options: ["99 99", "1 99", "1 1", "Compile Error"],
    correct: 1,
    explanation: "structs are value types, copied",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What happens?",
    code: "object o = 42;\nstring s = (string)o;\nConsole.Write(s);",
    options: ["Outputs 42", "Outputs '42'", "InvalidCastException", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: InvalidCastException.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int? x = null;\nint y = x ?? 0;\nConsole.Write(y);",
    options: ["null", "Compile Error", "Runtime Error", "0"],
    correct: 3,
    explanation: "The correct answer is: 0.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int? a = 5;\nint? b = null;\nConsole.Write(a + b);",
    options: ["5", "Compile Error", "null (prints empty)", "Runtime Error"],
    correct: 2,
    explanation: "null propagates in nullable arithmetic",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task<int> GetValue() {\n    await Task.Delay(0);\n    return 42;\n}\nint result = await GetValue();\nConsole.Write(result);",
    options: ["Compile Error", "0", "42", "Runtime Error"],
    correct: 2,
    explanation: "The correct answer is: 42.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Console.Write(\"Start \");\nTask.Run(() => Console.Write(\"Task \")).Wait();\nConsole.Write(\"End\");",
    options: ["Start End", "Task Start End", "Start Task End", "Non-deterministic"],
    correct: 2,
    explanation: "The correct answer is: Start Task End.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task M() {\n    Console.Write(\"A \");\n    await Task.Yield();\n    Console.Write(\"B \");\n}\nM().Wait();\nConsole.Write(\"C\");",
    options: ["A C B", "A B C", "C A B", "Non-deterministic"],
    correct: 1,
    explanation: "The correct answer is: A B C.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does HAVING do here?",
    code: "SELECT department, COUNT(*) as total\nFROM employees\nGROUP BY department\nHAVING COUNT(*) > 2\nORDER BY total DESC;",
    options: ["Filters rows before grouping", "Filters groups where employee count is greater than 2", "Orders results", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Filters groups where employee count is greater than 2.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does this return?",
    code: "SELECT * FROM Orders o\nLEFT JOIN Customers c ON o.CustomerID = c.CustomerID\nWHERE c.CustomerID IS NULL;",
    options: ["All orders with matching customers", "All customers without orders", "Orders that have no matching customer", "All rows from both tables"],
    correct: 2,
    explanation: "The correct answer is: Orders that have no matching customer.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does this return?",
    code: "SELECT Name FROM Students\nWHERE Marks > (SELECT AVG(Marks) FROM Students);",
    options: ["Students with marks above 100", "Students with marks above average marks", "Students with minimum marks", "Error"],
    correct: 1,
    explanation: "The correct answer is: Students with marks above average marks.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does this return?",
    code: "SELECT TOP 3 * FROM Products ORDER BY Price DESC;",
    options: ["3 cheapest products", "3 most expensive products", "3 random products", "Syntax Error"],
    correct: 1,
    explanation: "The correct answer is: 3 most expensive products.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "If the second UPDATE fails:",
    code: "BEGIN TRANSACTION;\nUPDATE Accounts SET Balance = Balance - 500 WHERE ID = 1;\nUPDATE Accounts SET Balance = Balance + 500 WHERE ID = 2;\nCOMMIT;",
    options: ["Both updates are saved", "Only first update is saved", "Both updates are rolled back if wrapped in proper error handling", "Nothing happens"],
    correct: 2,
    explanation: "The correct answer is: Both updates are rolled back if wrapped in proper error handling.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does DISTINCT do?",
    code: "SELECT DISTINCT department FROM employees;",
    options: ["Sorts departments", "Removes duplicate department values", "Counts departments", "Groups departments"],
    correct: 1,
    explanation: "The correct answer is: Removes duplicate department values.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This returns:",
    code: "SELECT e.Name, d.DeptName\nFROM Employees e\nINNER JOIN Departments d ON e.DeptID = d.DeptID;",
    options: ["All employees including those without a department", "All departments including those without employees", "Only employees who have a matching department", "Cross join of all combinations"],
    correct: 2,
    explanation: "The correct answer is: Only employees who have a matching department.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  }
];

const patternBatch3 = [
  {
    question: "What is the output?",
    code: "",
    options: ["POST", "PATCH", "PUT", "GET"],
    correct: 2,
    explanation: "The correct answer is: PUT.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "If item is not found, HTTP status code returned is:",
    code: "[HttpGet(\"{id}\")]\npublic IActionResult GetById(int id) {\n    var item = _repo.Find(id);\n    if(item == null) return NotFound();\n    return Ok(item);\n}",
    options: ["200", "204", "404", "500"],
    correct: 2,
    explanation: "The correct answer is: 404.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Reads data from query string", "Reads data from the request body", "Reads data from route", "Reads data from headers"],
    correct: 1,
    explanation: "The correct answer is: Reads data from the request body.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["200", "201", "204", "400"],
    correct: 1,
    explanation: "The correct answer is: 201.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does AddScoped mean?",
    code: "services.AddScoped<IMyService, MyService>();",
    options: ["One instance for the entire application lifetime", "New instance every time it's requested", "One instance per HTTP request", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: One instance per HTTP request.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["PUT", "POST", "DELETE", "PATCH"],
    correct: 3,
    explanation: "The correct answer is: PATCH.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "The route for this controller resolves to:",
    code: "[Route(\"api/[controller]\")]\n[ApiController]\npublic class ProductsController : ControllerBase { }",
    options: ["api/ControllerBase", "api/Products", "api/ProductsController", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: api/Products.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "When is the SQL query actually executed?",
    code: "var users = context.Users.Where(u => u.Age > 18).ToList();",
    options: ["At .Where()", "At .ToList()", "At context.Users", "Never"],
    correct: 1,
    explanation: "deferred execution",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["`context.Users.Add(user); context.Save();`", "`context.Add(user); context.SaveChanges();`", "`context.Users.Insert(user);`", "`context.Attach(user);`"],
    correct: 1,
    explanation: "The correct answer is: `context.Add(user); context.SaveChanges();`.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Find()", "First()", "Single()", "Select()"],
    correct: 0,
    explanation: "The correct answer is: Find().",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "How many instances of ConsoleLogger are created during app lifetime?",
    code: "services.AddSingleton<ILogger, ConsoleLogger>();",
    options: ["One per request", "One per use", "One total", "Zero"],
    correct: 2,
    explanation: "The correct answer is: One total.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Transient  Scoped  Singleton", "Singleton  Scoped  Transient", "Scoped  Singleton  Transient", "All are equal"],
    correct: 1,
    explanation: "The correct answer is: Singleton  Scoped  Transient.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Model", "View", "Controller", "Middleware"],
    correct: 2,
    explanation: "The correct answer is: Controller.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "In the Razor view, how do you display the message?",
    code: "public IActionResult Index() {\n    ViewBag.Message = \"Hello\";\n    return View();\n}",
    options: ["`@Model.Message`", "`@ViewBag.Message`", "`@TempData.Message`", "`@ViewData['ViewBag.Message']`"],
    correct: 1,
    explanation: "The correct answer is: `@ViewBag.Message`.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Returns a view named Index", "Sends HTTP 301 redirect to Home/Index", "Calls Index method internally", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Sends HTTP 301 redirect to Home/Index.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Resource : IDisposable {\n    public void Dispose() { Console.Write(\"Disposed\"); }\n}\nusing(var r = new Resource()) { Console.Write(\"Using\"); }",
    options: ["Using", "Disposed", "UsingDisposed", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: UsingDisposed.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Deletes all objects immediately", "Forces a garbage collection cycle", "Disposes IDisposable objects", "Clears stack memory"],
    correct: 1,
    explanation: "The correct answer is: Forces a garbage collection cycle.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Generation 2", "Generation 1", "Generation 0", "Large Object Heap"],
    correct: 2,
    explanation: "The correct answer is: Generation 0.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class WordList {\n    string[] words = {\"C#\",\"Java\",\"Python\"};\n    public string this[int i] => words[i];\n}\nvar w = new WordList();\nConsole.Write(w[1]);",
    options: ["C#", "Java", "Python", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Java.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Vector {\n    public int X, Y;\n    public static Vector operator+(Vector a, Vector b)\n        => new Vector{X=a.X+b.X, Y=a.Y+b.Y};\n}\nvar v1 = new Vector{X=1,Y=2};\nvar v2 = new Vector{X=3,Y=4};\nvar v3 = v1 + v2;\nConsole.Write(v3.X + \" \" + v3.Y);",
    options: ["1 2", "3 4", "4 6", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: 4 6.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    correct: 2,
    explanation: "transitive dependency",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["2NF", "3NF", "1NF", "BCNF"],
    correct: 2,
    explanation: "The correct answer is: 1NF.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Header", "Payload", "Signature", "None"],
    correct: 1,
    explanation: "The correct answer is: Payload.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Allows all users", "Only allows users with Admin role", "Hides the action from non-admins", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Only allows users with Admin role.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["They are the same", "Authentication verifies who you are; Authorization determines what you can do", "Authorization verifies who you are; Authentication determines what you can do", "Both verify identity"],
    correct: 1,
    explanation: "The correct answer is: Authentication verifies who you are; Authorization determines what you can do.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 5;\nint y = x++;\nConsole.Write(x + \" \" + y);",
    options: ["6 6", "5 5", "6 5", "5 6"],
    correct: 2,
    explanation: "The correct answer is: 6 5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 5;\nint y = ++x;\nConsole.Write(x + \" \" + y);",
    options: ["5 5", "6 5", "6 6", "5 6"],
    correct: 2,
    explanation: "The correct answer is: 6 6.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Console.Write(10 / 3);\nConsole.Write(\" \");\nConsole.Write(10.0 / 3);",
    options: ["3.33 3.33", "3 3.33", "3 3", "Compile Error"],
    correct: 1,
    explanation: "integer division vs double division",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = new List<int>{1,2,3,4,5};\nlist.RemoveAll(x => x % 2 == 0);\nConsole.Write(string.Join(\",\", list));",
    options: ["2,4", "1,2,3,4,5", "1,3,5", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: 1,3,5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string result = 1 + 2 + \" Hello \" + 3 + 4;\nConsole.Write(result);",
    options: ["12 Hello 34", "3 Hello 34", "3 Hello 7", "3 Hello 34"],
    correct: 3,
    explanation: "left to right: 1+2=3, then string concat, then '3'+'4'",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: "``` Length, Substring(start, length), IndexOf, Replace, Split, Trim, ToUpper, ToLower Contains, StartsWith, EndsWith, Format, IsNullOrEmpty, IsNullOrWhiteSpace ```"
  },
  {
    question: "Output?",
    code: "class A {\n    public int x = 10;\n    public A() { Console.Write(x + \" \"); x = 20; }\n}\nclass B : A {\n    public int x = 30;\n    public B() { Console.Write(x + \" \"); }\n}\nnew B();",
    options: ["30 30", "10 30", "20 30", "10 20"],
    correct: 1,
    explanation: "A's constructor runs first using A's x=10, then B sets its own x=30",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    static int val = Init();\n    static int Init() { Console.Write(\"Init \"); return 5; }\n    static A() { Console.Write(\"StaticA \"); }\n    public A() { Console.Write(\"InstanceA \"); }\n}\nnew A(); new A();",
    options: ["Init StaticA InstanceA InstanceA", "StaticA Init InstanceA InstanceA", "Init InstanceA InstanceA", "StaticA InstanceA InstanceA"],
    correct: 0,
    explanation: "The correct answer is: Init StaticA InstanceA InstanceA.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Base {\n    public Base() { Virtual(); }\n    public virtual void Virtual() { Console.Write(\"Base \"); }\n}\nclass Derived : Base {\n    int x = 10;\n    public override void Virtual() { Console.Write(x + \" \"); }\n}\nnew Derived();",
    options: ["Base", "10", "0", "Compile Error"],
    correct: 2,
    explanation: "x not yet initialized when Base constructor calls Virtual()",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public virtual void M() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public override void M() { Console.Write(\"B\"); }\n    public void Test() { base.M(); this.M(); }\n}\nB b = new B();\nb.Test();",
    options: ["AA", "BB", "AB", "BA"],
    correct: 2,
    explanation: "The correct answer is: AB.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A { public A(int x) { Console.Write(\"A\" + x); } }\nclass B : A {\n    public B() : base(10) { Console.Write(\"B\"); }\n    public B(int x) : this() { Console.Write(\"B\" + x); }\n}\nnew B(5);",
    options: ["A10 B B5", "B B5 A10", "A10 B5", "Compile Error"],
    correct: 0,
    explanation: "The correct answer is: A10 B B5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Outer {\n    private int x = 100;\n    class Inner {\n        public void Show(Outer o) { Console.Write(o.x); }\n    }\n    static void Main() { new Inner().Show(new Outer()); }\n}",
    options: ["Compile Error  Inner cannot access private x", "0", "100", "Runtime Error"],
    correct: 2,
    explanation: "nested classes can access private members of outer class",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public int X { get; set; } = 1;\n    public virtual int Y => X * 2;\n}\nclass B : A {\n    public override int Y => X * 3;\n}\nA obj = new B();\nobj.X = 5;\nConsole.Write(obj.Y);",
    options: ["10", "15", "2", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 15.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class Animal {\n    public Animal() { Speak(); }\n    public abstract void Speak();\n}\nclass Dog : Animal {\n    string name = \"Rex\";\n    public override void Speak() { Console.Write(name); }\n}\nnew Dog();",
    options: ["Rex", "null", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "name field not yet assigned when base constructor calls Speak()",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A { public static int X = 1; }\nclass B : A { public static int X = 2; }\nclass C : B { }\nConsole.Write(C.X);",
    options: ["1", "2", "Compile Error", "0"],
    correct: 1,
    explanation: "C inherits from B, so B.X is found first",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public void M() { Console.Write(\"A.M \"); }\n}\nclass B : A {\n    public new void M() { Console.Write(\"B.M \"); }\n}\nclass C : B {\n    public new void M() { Console.Write(\"C.M \"); }\n}\nA obj = new C();\nobj.M();\n((B)obj).M();\n((C)obj).M();",
    options: ["A.M B.M C.M", "C.M C.M C.M", "A.M A.M C.M", "Compile Error"],
    correct: 0,
    explanation: "The correct answer is: A.M B.M C.M.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public virtual void Print() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public override void Print() { Console.Write(\"B\"); }\n}\nclass C : B {\n    public new void Print() { Console.Write(\"C\"); }\n}\nA x = new C();\nx.Print();\nB y = new C();\ny.Print();",
    options: ["C C", "A B", "B B", "A C"],
    correct: 2,
    explanation: "override chain: AB (override), BC (new hides but doesn't break chain)",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Shape {\n    public virtual double Area() { return 0; }\n    public string Describe() { return \"Area = \" + Area(); }\n}\nclass Circle : Shape {\n    double r;\n    public Circle(double r) { this.r = r; }\n    public override double Area() { return Math.PI * r * r; }\n}\nShape s = new Circle(3);\nConsole.Write(s.Describe());",
    options: ["Area = 0", "Area = 28.274...", "Compile Error", "Area = 9"],
    correct: 1,
    explanation: "virtual dispatch inside Describe()",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IWork { void Do(); }\nclass A : IWork { public void Do() { Console.Write(\"A\"); } }\nclass B : A, IWork {\n    void IWork.Do() { Console.Write(\"B\"); }\n}\nIWork w = new B();\nw.Do();\nA a = new B();\n((IWork)a).Do();",
    options: ["B A", "B B", "A B", "Compile Error"],
    correct: 1,
    explanation: "explicit interface implementation on B is used both times",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public virtual void M() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public override void M() {\n        base.M();\n        Console.Write(\"B\");\n    }\n}\nclass C : B {\n    public override void M() {\n        base.M();\n        Console.Write(\"C\");\n    }\n}\nA obj = new C();\nobj.M();",
    options: ["C", "ABC", "CBA", "AC"],
    correct: 1,
    explanation: "The correct answer is: ABC.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public static void Foo() { Console.Write(\"A.Foo \"); }\n    public virtual void Bar() { Console.Write(\"A.Bar \"); }\n}\nclass B : A {\n    public new static void Foo() { Console.Write(\"B.Foo \"); }\n    public override void Bar() { Console.Write(\"B.Bar \"); }\n}\nA obj = new B();\nobj.Bar();\nA.Foo();\nB.Foo();",
    options: ["B.Bar A.Foo B.Foo", "A.Bar A.Foo B.Foo", "B.Bar B.Foo B.Foo", "Compile Error"],
    correct: 0,
    explanation: "The correct answer is: B.Bar A.Foo B.Foo.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IA { int X { get; } }\ninterface IB : IA { int Y { get; } }\nclass C : IB {\n    public int X => 10;\n    public int Y => 20;\n}\nIA a = new C();\nConsole.Write(a.X);\n// Console.Write(a.Y); // compile error\nIB b = new C();\nConsole.Write(b.X + b.Y);",
    options: ["10 30", "10 20", "Compile Error", "30 30"],
    correct: 0,
    explanation: "The correct answer is: 10 30.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface ILogger {\n    void Log(string msg);\n    void LogError(string msg) => Log(\"ERROR: \" + msg); // default impl\n}\nclass ConsoleLogger : ILogger {\n    public void Log(string msg) { Console.Write(msg); }\n}\nILogger l = new ConsoleLogger();\nl.LogError(\"Oops\");",
    options: ["Oops", "ERROR: Oops", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: ERROR: Oops.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IShape {\n    double Area();\n    double Perimeter();\n    double Ratio() => Area() / Perimeter(); // default method\n}\nclass Square : IShape {\n    double s;\n    public Square(double s) { this.s = s; }\n    public double Area() => s * s;\n    public double Perimeter() => 4 * s;\n}\nIShape sq = new Square(4);\nConsole.Write(sq.Ratio());",
    options: ["1", "16", "1", "Compile Error"],
    correct: 2,
    explanation: "Area=16, Perimeter=16, Ratio=1",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IA { void M(); }\ninterface IB { void M(); }\nclass C : IA, IB {\n    public void M() { Console.Write(\"C\"); }\n}\nC obj = new C();\nobj.M();\n((IA)obj).M();\n((IB)obj).M();",
    options: ["C C C", "Compile Error", "C IA IB", "Runtime Error"],
    correct: 0,
    explanation: "single implicit implementation serves both interfaces",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface ICounter {\n    int Count { get; set; }\n    void Increment() => Count++;\n}\nclass MyCounter : ICounter {\n    public int Count { get; set; } = 0;\n}\nICounter c = new MyCounter();\nc.Increment();\nc.Increment();\nConsole.Write(c.Count);",
    options: ["0", "1", "2", "Compile Error"],
    correct: 2,
    explanation: "The correct answer is: 2.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  }
];

const patternBatch4 = [
  {
    question: "Output?",
    code: "class Repo<T> where T : class, new() {\n    public T Create() => new T();\n}\nclass Product { public string Name = \"Default\"; }\nvar repo = new Repo<Product>();\nvar p = repo.Create();\nConsole.Write(p.Name);",
    options: ["null", "Default", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: Default.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "void Swap<T>(ref T a, ref T b) { T temp = a; a = b; b = temp; }\nint x = 1, y = 2;\nSwap(ref x, ref y);\nConsole.Write(x + \" \" + y);",
    options: ["1 2", "2 1", "Compile Error", "0 0"],
    correct: 1,
    explanation: "The correct answer is: 2 1.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Stack<T> {\n    List<T> data = new List<T>();\n    public void Push(T item) => data.Insert(0, item);\n    public T Pop() { var v = data[0]; data.RemoveAt(0); return v; }\n    public int Count => data.Count;\n}\nvar s = new Stack<string>();\ns.Push(\"A\"); s.Push(\"B\"); s.Push(\"C\");\nConsole.Write(s.Pop() + s.Pop());",
    options: ["AB", "CB", "AC", "BA"],
    correct: 1,
    explanation: "LIFO: C pushed last, comes out first, then B",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "T[] Filter<T>(T[] arr, Func<T,bool> pred) =>\n    arr.Where(pred).ToArray();\nint[] nums = {1,2,3,4,5,6};\nvar result = Filter(nums, x => x % 2 == 0);\nConsole.Write(result.Length + \" \" + result[0]);",
    options: ["3 2", "6 1", "2 2", "Compile Error"],
    correct: 0,
    explanation: "The correct answer is: 3 2.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Pair<T> where T : IComparable<T> {\n    T a, b;\n    public Pair(T a, T b) { this.a = a; this.b = b; }\n    public T Max() => a.CompareTo(b) >= 0 ? a : b;\n}\nConsole.Write(new Pair<int>(3,7).Max());\nConsole.Write(new Pair<string>(\"cat\",\"ant\").Max());",
    options: ["7cat", "7ant", "3ant", "7cat"],
    correct: 3,
    explanation: "The correct answer is: 7cat.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var nums = new[]{1,2,3,4,5,6,7,8,9,10};\nvar result = nums.Where(n => n % 2 == 0)\n                 .Select(n => n * n)\n                 .Where(n => n > 10)\n                 .Sum();\nConsole.Write(result);",
    options: ["220", "216", "220", "200"],
    correct: 0,
    explanation: "even: 2,4,6,8,10  squares: 4,16,36,64,100  >10: 16,36,64,100  sum=216",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var words = new[]{\"apple\",\"banana\",\"cherry\",\"date\",\"elderberry\"};\nvar result = words.GroupBy(w => w.Length)\n                  .Select(g => new { Len = g.Key, Count = g.Count() })\n                  .OrderBy(x => x.Len);\nforeach(var r in result) Console.Write(r.Len + \":\" + r.Count + \" \");",
    options: ["4:1 5:1 6:1 7:1 10:1", "4:1 5:1 6:1 7:1 10:1", "4:1 5:1 6:2 10:1", "4:1 5:1 6:1 7:1 10:1"],
    correct: 1,
    explanation: "date=4, apple=5, banana=6, cherry=6, elderberry=10",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = new List<int>{1,2,3,4,5};\nvar q = list.Where(x => x > 2);  // deferred\nlist.Add(6);\nConsole.Write(q.Count());",
    options: ["3", "4", "5", "Compile Error"],
    correct: 1,
    explanation: "LINQ deferred: query runs AFTER list.Add(6), so includes 3,4,5,6",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var data = new[]{\n    new{Name=\"Alice\", Dept=\"IT\", Sal=50000},\n    new{Name=\"Bob\",   Dept=\"HR\", Sal=40000},\n    new{Name=\"Carol\", Dept=\"IT\", Sal=60000},\n    new{Name=\"Dave\",  Dept=\"HR\", Sal=45000}\n};\nvar result = data.GroupBy(x => x.Dept)\n                 .Select(g => new{Dept=g.Key, Avg=g.Average(x=>x.Sal)})\n                 .OrderByDescending(x => x.Avg)\n                 .First().Dept;\nConsole.Write(result);",
    options: ["HR", "IT", "Alice", "Compile Error"],
    correct: 1,
    explanation: "IT avg=55000, HR avg=42500",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var a = new[]{1,2,3,4,5};\nvar b = new[]{3,4,5,6,7};\nvar intersect = a.Intersect(b);\nvar except = a.Except(b);\nConsole.Write(intersect.Count() + \" \" + except.Count());",
    options: ["3 2", "2 3", "5 5", "Compile Error"],
    correct: 0,
    explanation: "Intersect: {3,4,5}, Except: {1,2}",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var nums = Enumerable.Range(1, 100);\nvar result = nums.TakeWhile(x => x < 5)\n                 .SkipWhile(x => x < 3)\n                 .ToList();\nConsole.Write(result.Count + \" \" + result[0]);",
    options: ["2 3", "4 1", "3 2", "Compile Error"],
    correct: 0,
    explanation: "TakeWhile(<5) = {1,2,3,4}, SkipWhile(<3) = {3,4}",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var employees = new[]{\n    new{Name=\"A\", DeptId=1},\n    new{Name=\"B\", DeptId=2},\n    new{Name=\"C\", DeptId=1}\n};\nvar depts = new[]{\n    new{Id=1, Name=\"IT\"},\n    new{Id=2, Name=\"HR\"}\n};\nvar result = from e in employees\n             join d in depts on e.DeptId equals d.Id\n             select e.Name + \"-\" + d.Name;\nforeach(var r in result) Console.Write(r + \" \");",
    options: ["A-IT B-HR C-IT", "A-HR B-IT C-HR", "Compile Error", "A-IT B-HR"],
    correct: 0,
    explanation: "The correct answer is: A-IT B-HR C-IT.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "delegate int Transform(int x);\nTransform t = x => x + 1;\nt += x => x * 2;\nConsole.Write(t(5));",
    options: ["6", "10", "11", "10"],
    correct: 3,
    explanation: "multicast delegate with return value: only last invocation result returned",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Func<int, Func<int, int>> add = x => y => x + y;\nvar add5 = add(5);\nConsole.Write(add5(3) + \" \" + add5(10));",
    options: ["8 15", "5 5", "Compile Error", "8 10"],
    correct: 0,
    explanation: "currying/closure",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int counter = 0;\nAction inc = () => counter++;\nAction inc2 = inc;\ninc(); inc(); inc2();\nConsole.Write(counter);",
    options: ["1", "2", "3", "Compile Error"],
    correct: 2,
    explanation: "all three calls increment same captured counter",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var actions = new List<Action>();\nfor(int i = 0; i < 3; i++) {\n    int copy = i;\n    actions.Add(() => Console.Write(copy));\n}\nforeach(var a in actions) a();",
    options: ["222", "012", "000", "Compile Error"],
    correct: 1,
    explanation: "copy captures i by value at each iteration",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var actions = new List<Action>();\nfor(int i = 0; i < 3; i++) {\n    actions.Add(() => Console.Write(i));\n}\nforeach(var a in actions) a();",
    options: ["012", "333", "000", "Compile Error"],
    correct: 1,
    explanation: "i is captured by reference; loop ends with i=3",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Func<int,int> Compose(Func<int,int> f, Func<int,int> g) => x => f(g(x));\nvar doubleThenAdd3 = Compose(x => x + 3, x => x * 2);\nConsole.Write(doubleThenAdd3(4));",
    options: ["11", "14", "8", "Compile Error"],
    correct: 0,
    explanation: "g(4)=8, f(8)=11",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task<int> A() { Console.Write(\"A1 \"); await Task.Yield(); Console.Write(\"A2 \"); return 1; }\nasync Task<int> B() { Console.Write(\"B1 \"); await Task.Yield(); Console.Write(\"B2 \"); return 2; }\nvar t1 = A();\nvar t2 = B();\nint r1 = await t1;\nint r2 = await t2;\nConsole.Write(r1 + r2);",
    options: ["A1 A2 B1 B2 3", "A1 B1 A2 B2 3", "A1 B1 B2 A2 3", "Compile Error"],
    correct: 1,
    explanation: "both tasks start before any await completes",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task M() {\n    Console.Write(\"1 \");\n    await Task.Run(() => Console.Write(\"2 \"));\n    Console.Write(\"3 \");\n}\nM().Wait();\nConsole.Write(\"4\");",
    options: ["1 3 2 4", "1 2 3 4", "2 1 3 4", "Non-deterministic"],
    correct: 1,
    explanation: "The correct answer is: 1 2 3 4.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "static async Task<int> GetVal() {\n    return await Task.FromResult(42);\n}\nstatic void Main() {\n    var t = GetVal();\n    Console.Write(t.Result);\n}",
    options: ["Compile Error", "0", "42", "Deadlock"],
    correct: 2,
    explanation: "The correct answer is: 42.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task<int> Risky() {\n    await Task.Delay(0);\n    throw new Exception(\"Oops\");\n}\ntry {\n    int x = await Risky();\n} catch(Exception e) {\n    Console.Write(e.Message);\n}",
    options: ["Compile Error", "Nothing", "Oops", "Runtime crash"],
    correct: 2,
    explanation: "The correct answer is: Oops.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "try {\n    try {\n        throw new ArgumentException(\"inner\");\n    } catch(InvalidOperationException) {\n        Console.Write(\"IOE \");\n    } finally {\n        Console.Write(\"finally1 \");\n    }\n} catch(ArgumentException e) {\n    Console.Write(\"AE: \" + e.Message);\n}",
    options: ["IOE finally1 AE: inner", "finally1 AE: inner", "AE: inner", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: finally1 AE: inner.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class MyEx : Exception {\n    public int Code;\n    public MyEx(string msg, int code) : base(msg) { Code = code; }\n}\ntry {\n    throw new MyEx(\"Custom\", 404);\n} catch(MyEx e) {\n    Console.Write(e.Message + \" \" + e.Code);\n}",
    options: ["Custom 0", "Custom 404", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: Custom 404.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "try {\n    int[] arr = null;\n    Console.Write(arr.Length);\n} catch(NullReferenceException) { Console.Write(\"NRE\"); }\n  catch(Exception) { Console.Write(\"EX\"); }",
    options: ["EX", "NRE", "0", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: NRE.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "void M() {\n    try { throw new Exception(\"A\"); }\n    catch(Exception e) { throw new Exception(\"B\", e); }\n}\ntry { M(); }\ncatch(Exception e) {\n    Console.Write(e.Message + \" \" + e.InnerException.Message);\n}",
    options: ["A B", "B A", "A A", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: B A.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var dict = new Dictionary<string, List<int>>();\ndict[\"a\"] = new List<int>{1,2,3};\ndict[\"b\"] = new List<int>{4,5};\ndict[\"a\"].Add(99);\nConsole.Write(dict[\"a\"].Count + \" \" + dict[\"a\"][3]);",
    options: ["3 99", "4 99", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 4 99.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var q = new Queue<int>();\nfor(int i = 1; i <= 5; i++) q.Enqueue(i);\nq.Dequeue(); q.Dequeue();\nConsole.Write(q.Peek() + \" \" + q.Count);",
    options: ["1 3", "3 3", "2 3", "5 3"],
    correct: 1,
    explanation: "after 2 dequeues, front is 3, count is 3",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var hs1 = new HashSet<int>{1,2,3,4,5};\nvar hs2 = new HashSet<int>{3,4,5,6,7};\nhs1.IntersectWith(hs2);\nConsole.Write(hs1.Count + \" \" + string.Join(\",\", hs1.OrderBy(x=>x)));",
    options: ["5 1,2,3,4,5", "3 3,4,5", "2 6,7", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 3 3,4,5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = new List<int>{1,2,3,4,5};\nvar view = list.Skip(1).Take(3).ToList();\nlist[2] = 99;\nConsole.Write(view[1]);",
    options: ["99", "3", "2", "Compile Error"],
    correct: 1,
    explanation: "view is a separate list (ToList materializes), changes to list don't affect view",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "SortedDictionary<int,string> sd = new SortedDictionary<int,string>();\nsd[3] = \"C\"; sd[1] = \"A\"; sd[2] = \"B\";\nforeach(var kv in sd) Console.Write(kv.Value);",
    options: ["CAB", "ABC", "CBA", "Compile Error"],
    correct: 1,
    explanation: "SortedDictionary iterates in key order",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "LinkedList<int> ll = new LinkedList<int>();\nll.AddLast(1); ll.AddLast(2); ll.AddLast(3);\nll.AddFirst(0);\nConsole.Write(ll.First.Value + \" \" + ll.Last.Value + \" \" + ll.Count);",
    options: ["1 3 4", "0 3 4", "0 3 3", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 0 3 4.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string a = new string(new char[]{'H','i'});\nstring b = new string(new char[]{'H','i'});\nConsole.Write(a == b);\nConsole.Write(\" \");\nConsole.Write(object.ReferenceEquals(a, b));",
    options: ["True True", "True False", "False False", "False True"],
    correct: 1,
    explanation: "== compares value (True), but new string creates separate objects",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"Hello World\";\nvar parts = s.Split(' ');\nstring joined = string.Join(\"-\", parts.Reverse());\nConsole.Write(joined);",
    options: ["Hello-World", "World-Hello", "dlroW-olleH", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: World-Hello.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"abcabc\";\nConsole.Write(s.IndexOf('c') + \" \" + s.LastIndexOf('c'));",
    options: ["2 2", "2 5", "5 2", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 2 5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string format = \"Name: {0}, Age: {1}\";\nConsole.Write(string.Format(format, \"Alice\", 25));",
    options: ["Name: {0}, Age: {1}", "Name: Alice, Age: 25", "Compile Error", "Name: Alice, Age: {1}"],
    correct: 1,
    explanation: "The correct answer is: Name: Alice, Age: 25.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"Hello\";\nchar[] chars = s.ToCharArray();\nArray.Reverse(chars);\nConsole.Write(new string(chars));",
    options: ["Hello", "olleH", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: olleH.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int n = 255;\nConsole.Write(n.ToString(\"X\"));",
    options: ["255", "FF", "11111111", "Compile Error"],
    correct: 1,
    explanation: "'X' format = uppercase hexadecimal",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"C# is great\";\nConsole.Write(s.Contains(\"great\") + \" \" + s.StartsWith(\"C\") + \" \" + s.EndsWith(\"!\"));",
    options: ["True True True", "True True False", "False True False", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: True True False.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "struct S { public int X; }\nclass C { public int X; }\nvoid ModifyStruct(S s) { s.X = 99; }\nvoid ModifyClass(C c) { c.X = 99; }\nS st = new S{X=1}; C cl = new C{X=1};\nModifyStruct(st); ModifyClass(cl);\nConsole.Write(st.X + \" \" + cl.X);",
    options: ["1 1", "99 99", "1 99", "99 1"],
    correct: 2,
    explanation: "The correct answer is: 1 99.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 5;\nobject o1 = x; // box 1\nobject o2 = x; // box 2\nConsole.Write(o1 == o2);\nConsole.Write(\" \");\nConsole.Write(o1.Equals(o2));",
    options: ["True True", "False True", "True False", "False False"],
    correct: 1,
    explanation: "== compares references (different boxes), Equals compares values",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int? a = null;\nint? b = null;\nConsole.Write(a == b);\nConsole.Write(\" \");\nConsole.Write(a > b);",
    options: ["True True", "True False", "False False", "Compile Error"],
    correct: 1,
    explanation: "null == null is true, null > null is false",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "object o = \"hello\";\nif(o is string s && s.Length > 3) {\n    Console.Write(\"Long: \" + s);\n}",
    options: ["Compile Error", "Nothing", "Long: hello", "Runtime Error"],
    correct: 2,
    explanation: "pattern matching with condition",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "(Assuming Circle and Square classes exist) Output?",
    code: "object shape = new Circle();\nstring result = shape switch {\n    Circle c => \"Circle\",\n    Square s => \"Square\",\n    _ => \"Unknown\"\n};\nConsole.Write(result);",
    options: ["Unknown", "Circle", "Compile Error", "Square"],
    correct: 1,
    explanation: "The correct answer is: Circle.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Temperature {\n    private double celsius;\n    public double Celsius {\n        get => celsius;\n        set => celsius = value < -273.15 ? -273.15 : value;\n    }\n    public double Fahrenheit => celsius * 9/5 + 32;\n}\nvar t = new Temperature();\nt.Celsius = -300;\nConsole.Write(t.Celsius + \" \" + t.Fahrenheit);",
    options: ["-300 -508", "-273.15 -459.67", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: -273.15 -459.67.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Matrix {\n    int[,] data = new int[3,3];\n    public int this[int r, int c] {\n        get => data[r,c];\n        set => data[r,c] = value;\n    }\n}\nvar m = new Matrix();\nm[1,2] = 42;\nConsole.Write(m[1,2] + \" \" + m[0,0]);",
    options: ["0 42", "42 0", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: 42 0.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Config {\n    Dictionary<string,string> settings = new();\n    public string this[string key] {\n        get => settings.ContainsKey(key) ? settings[key] : \"N/A\";\n        set => settings[key] = value;\n    }\n}\nvar c = new Config();\nc[\"theme\"] = \"dark\";\nConsole.Write(c[\"theme\"] + \" \" + c[\"missing\"]);",
    options: ["dark missing", "dark N/A", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: dark N/A.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "// Which is correct for reading all text from a file?",
    options: ["`File.Read('file.txt')`", "`File.ReadAllText('file.txt')`", "`File.ReadText('file.txt')`", "`FileStream.ReadAll('file.txt')`"],
    correct: 1,
    explanation: "The correct answer is: `File.ReadAllText('file.txt')`.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "The file will contain:",
    code: "using(StreamWriter sw = new StreamWriter(\"test.txt\")) {\n    sw.WriteLine(\"Line 1\");\n    sw.WriteLine(\"Line 2\");\n}\n// File is guaranteed to be closed/flushed after using block",
    options: ["Line 1 Line 2 (on one line)", "Line 1 and Line 2 on separate lines", "Compile Error", "Nothing  StreamWriter needs append mode"],
    correct: 1,
    explanation: "The correct answer is: Line 1 and Line 2 on separate lines.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Throws FileNotFoundException", "Creates the file and writes data", "Does nothing", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Creates the file and writes data.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  }
];

const patternBatch5 = [
  {
    question: "`ExecuteScalar()` returns:",
    code: "SqlConnection con = new SqlConnection(connStr);\nSqlCommand cmd = new SqlCommand(\"SELECT COUNT(*) FROM Users\", con);\ncon.Open();\nint count = (int)cmd.ExecuteScalar();",
    options: ["DataSet", "DataReader", "First column of first row", "Number of rows affected"],
    correct: 2,
    explanation: "The correct answer is: First column of first row.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["ExecuteScalar()", "ExecuteReader()", "ExecuteNonQuery()", "ExecuteCommand()"],
    correct: 2,
    explanation: "The correct answer is: ExecuteNonQuery().",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Open  ExecuteReader  Read loop  Close", "ExecuteReader  Open  Read loop  Close", "Open connection  ExecuteReader  while(reader.Read())  Close", "ExecuteNonQuery  Open  Read"],
    correct: 2,
    explanation: "The correct answer is: Open connection  ExecuteReader  while(reader.Read())  Close.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "If two employees have the same salary of 50000, what ranks do they get?",
    code: "SELECT name, salary,\n       RANK() OVER (ORDER BY salary DESC) as rank\nFROM employees;",
    options: ["1 and 2", "Both get 1, next gets 3", "Both get 1, next gets 2", "Error"],
    correct: 1,
    explanation: "RANK() skips numbers on ties",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This returns:",
    code: "SELECT * FROM employees\nWHERE department IN (\n    SELECT department FROM employees\n    GROUP BY department\n    HAVING AVG(salary) > 50000\n);",
    options: ["Employees with salary > 50000", "Employees in departments where average salary exceeds 50000", "Departments with avg salary > 50000", "Error"],
    correct: 1,
    explanation: "The correct answer is: Employees in departments where average salary exceeds 50000.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This is a:",
    code: "SELECT e.name, m.name as manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.id;",
    options: ["Cross Join", "Self Join", "Inner Join", "Full Join"],
    correct: 1,
    explanation: "The correct answer is: Self Join.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This returns:",
    code: "WITH CTE AS (\n    SELECT id, name, salary,\n           ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) as rn\n    FROM employees\n)\nSELECT * FROM CTE WHERE rn = 1;",
    options: ["All employees", "Highest paid employee overall", "Highest paid employee per department", "Error"],
    correct: 2,
    explanation: "The correct answer is: Highest paid employee per department.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "SELECT COALESCE(NULL, NULL, 'Hello', 'World');",
    options: ["NULL", "Hello", "World", "Error"],
    correct: 1,
    explanation: "COALESCE returns first non-null value",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does the final SELECT return (assuming within a transaction)?",
    code: "DELETE FROM Orders WHERE OrderDate < '2020-01-01';\nROLLBACK;\nSELECT COUNT(*) FROM Orders WHERE OrderDate < '2020-01-01';",
    options: ["0  rows were deleted", "Original count", "Error", "NULL"],
    correct: 1,
    explanation: "ROLLBACK undid the DELETE",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Which statement about this index is TRUE?",
    code: "CREATE INDEX idx_email ON Users(email);",
    options: ["Makes INSERT faster", "Makes SELECT by email faster", "Prevents duplicate emails", "Encrypts the email column"],
    correct: 1,
    explanation: "The correct answer is: Makes SELECT by email faster.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Which is TRUE?",
    code: "SELECT TOP 1 salary FROM employees ORDER BY salary DESC;\n-- vs --\nSELECT MAX(salary) FROM employees;",
    options: ["First query is always faster", "Both return the same result in most cases", "Second query returns multiple rows", "First query returns all rows"],
    correct: 1,
    explanation: "The correct answer is: Both return the same result in most cases.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does `ModelState.IsValid` check?",
    code: "[HttpPost]\n[ValidateAntiForgeryToken]\npublic IActionResult Create([FromForm] Product p) {\n    if(!ModelState.IsValid) return View(p);\n    _db.Products.Add(p);\n    _db.SaveChanges();\n    return RedirectToAction(\"Index\");\n}",
    options: ["Whether the database is available", "Whether model data satisfies Data Annotation validations", "Whether the user is authenticated", "Whether CSRF token is valid"],
    correct: 1,
    explanation: "The correct answer is: Whether model data satisfies Data Annotation validations.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "If Email is submitted as 'ab', ModelState.IsValid will be:",
    code: "[Required]\n[StringLength(50, MinimumLength = 3)]\n[EmailAddress]\npublic string Email { get; set; }",
    options: ["True", "False", "Compile Error", "Depends on configuration"],
    correct: 1,
    explanation: "fails StringLength minimum (3 chars minimum, 'ab' is 2) and EmailAddress",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Returns a response immediately", "Passes the request to the next middleware in the pipeline", "Terminates the request", "Authenticates the user"],
    correct: 1,
    explanation: "The correct answer is: Passes the request to the next middleware in the pipeline.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "If you swap UseAuthentication and UseAuthorization, what happens?",
    code: "app.UseAuthentication();\napp.UseAuthorization();\napp.MapControllers();",
    options: ["Nothing changes", "Authorization runs before authentication  [Authorize] may fail even for valid users", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: Authorization runs before authentication  [Authorize] may fail even for valid users.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This means:",
    code: "[ResponseCache(Duration = 60)]\npublic IActionResult Index() { return View(); }",
    options: ["The action runs every 60 seconds", "Response is cached by client/proxy for 60 seconds", "Session expires in 60 seconds", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Response is cached by client/proxy for 60 seconds.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What HTTP status code does `NoContent()` return?",
    code: "[HttpGet]\npublic IActionResult GetAll() {\n    var items = _service.GetAll();\n    return items == null ? NoContent() : Ok(items);\n}",
    options: ["200", "204", "404", "400"],
    correct: 1,
    explanation: "The correct answer is: 204.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "`CreatedAtAction` returns status code:",
    code: "[HttpPost]\npublic IActionResult Create(Product p) {\n    if(p == null) return BadRequest(\"Product is null\");\n    _db.Add(p); _db.SaveChanges();\n    return CreatedAtAction(nameof(GetById), new{id=p.Id}, p);\n}",
    options: ["200", "201 with Location header", "204", "302"],
    correct: 1,
    explanation: "The correct answer is: 201 with Location header.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["/getOrderById?id=5", "/order/get/5", "/api/orders/5", "/api/getOrder/5"],
    correct: 2,
    explanation: "The correct answer is: /api/orders/5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Both mean forbidden", "401 = Not authenticated; 403 = Authenticated but not authorized", "401 = Server error; 403 = Client error", "Both mean unauthorized"],
    correct: 1,
    explanation: "The correct answer is: 401 = Not authenticated; 403 = Authenticated but not authorized.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This configuration:",
    code: "services.AddCors(options => {\n    options.AddPolicy(\"AllowAll\", builder =>\n        builder.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());\n});",
    options: ["Blocks all cross-origin requests", "Allows requests from any origin with any method/header", "Only allows GET requests", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Allows requests from any origin with any method/header.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Is the database updated?",
    code: "var product = context.Products.Find(5);\nproduct.Price = 99.99m;\n// no SaveChanges called",
    options: ["Yes, immediately", "No  SaveChanges() must be called", "Yes, after transaction commit", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: No  SaveChanges() must be called.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What does `.Include(p => p.Category)` do?",
    code: "var products = context.Products\n    .Include(p => p.Category)\n    .Where(p => p.Price > 100)\n    .ToList();",
    options: ["Filters products by category", "Eager loads the related Category navigation property", "Creates a join table", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Eager loads the related Category navigation property.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This is preferred over string concatenation because:",
    code: "context.Database.ExecuteSqlRaw(\"DELETE FROM Logs WHERE CreatedAt < {0}\", cutoff);",
    options: ["It is faster", "It prevents SQL injection by parameterizing the input", "It uses less memory", "No difference"],
    correct: 1,
    explanation: "The correct answer is: It prevents SQL injection by parameterizing the input.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["No difference", "First() throws if no result; FirstOrDefault() returns null/default", "FirstOrDefault() throws if no result; First() returns null", "Both return null if no result"],
    correct: 1,
    explanation: "The correct answer is: First() throws if no result; FirstOrDefault() returns null/default.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Is this valid?",
    code: "services.AddSingleton<IEmailService, EmailService>();\nservices.AddScoped<IOrderService, OrderService>(); // OrderService depends on IEmailService",
    options: ["No  Singleton cannot be injected into Scoped", "Yes  Scoped service can use Singleton", "Compile Error", "Runtime Error always"],
    correct: 1,
    explanation: "Singleton lives longer, no captive dependency issue",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the captive dependency problem here?",
    code: "services.AddSingleton<ICache, MemoryCache>();\nservices.AddTransient<IProductService, ProductService>(); // ProductService uses ICache",
    options: ["MemoryCache cannot be a Singleton", "No problem here  Transient using Singleton is fine", "ProductService will only be created once", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: No problem here  Transient using Singleton is fine.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This pattern is called:",
    code: "public class MyService {\n    private readonly IServiceProvider _sp;\n    public MyService(IServiceProvider sp) { _sp = sp; }\n    public void DoWork() {\n        using var scope = _sp.CreateScope();\n        var svc = scope.ServiceProvider.GetRequiredService<IScopedService>();\n    }\n}",
    options: ["Factory Pattern", "Service Locator Pattern / Scope Factory", "Repository Pattern", "Observer Pattern"],
    correct: 1,
    explanation: "used to resolve scoped services from singleton",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Why is `GC.SuppressFinalize(this)` called?",
    code: "class Heavy : IDisposable {\n    bool disposed = false;\n    public void Dispose() {\n        if(!disposed) {\n            // cleanup\n            disposed = true;\n            GC.SuppressFinalize(this);\n        }\n    }\n    ~Heavy() { Dispose(); }\n}",
    options: ["To prevent GC from collecting the object", "To prevent the finalizer from running again after Dispose() already cleaned up", "To force GC collection", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: To prevent the finalizer from running again after Dispose() already cleaned up.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Gen 0", "Gen 1", "Gen 2", "None"],
    correct: 2,
    explanation: "objects >= 85,000 bytes go to LOH, which is collected with Gen 2",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "WeakReference<MyClass> wr = new WeakReference<MyClass>(new MyClass());\nGC.Collect();\nbool alive = wr.TryGetTarget(out var target);\nConsole.Write(alive);",
    options: ["True always", "False", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "WeakReference doesn't prevent GC collection",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "object obj = 42;\nif(obj is int n && n > 10) Console.Write(\"Big int: \" + n);\nelse Console.Write(\"Other\");",
    options: ["Other", "Big int: 42", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: Big int: 42.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Called with `new Circle{Radius=5}`:",
    code: "string GetDesc(object shape) => shape switch {\n    Circle c when c.Radius > 10 => \"Big Circle\",\n    Circle c => \"Small Circle\",\n    Square s => \"Square\",\n    null => \"Null\",\n    _ => \"Unknown\"\n};",
    options: ["Big Circle", "Small Circle", "Unknown", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: Small Circle.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var point = (X: 1, Y: 2);\nvar (x, y) = point;\nConsole.Write(x + \" \" + y);",
    options: ["(1, 2)", "1 2", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "tuple deconstruction",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "record Person(string Name, int Age);\nvar p1 = new Person(\"Alice\", 30);\nvar p2 = new Person(\"Alice\", 30);\nConsole.Write(p1 == p2);\nConsole.Write(\" \");\nConsole.Write(object.ReferenceEquals(p1, p2));",
    options: ["False False", "True False", "True True", "Compile Error"],
    correct: 1,
    explanation: "records use value equality by default",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "record Person(string Name, int Age);\nvar p1 = new Person(\"Alice\", 30);\nvar p2 = p1 with { Age = 31 };\nConsole.Write(p1.Age + \" \" + p2.Age);",
    options: ["31 31", "30 31", "30 30", "Compile Error"],
    correct: 1,
    explanation: "with expression creates new record, original unchanged",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] nums = {5,3,8,1,9,2};\nvar top3 = nums.OrderByDescending(x => x).Take(3).ToArray();\nConsole.Write(string.Join(\",\", top3));",
    options: ["5,3,8", "9,8,5", "1,2,3", "9,5,8"],
    correct: 1,
    explanation: "The correct answer is: 9,8,5.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int counter = 0;\nParallel.For(0, 1000, i => counter++);\nConsole.Write(counter == 1000);",
    options: ["True always", "False sometimes", "True always if CPU is single-core", "Compile Error"],
    correct: 1,
    explanation: "counter++ is not thread-safe; race condition",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "object lockObj = new object();\nint counter = 0;\nParallel.For(0, 1000, i => {\n    lock(lockObj) { counter++; }\n});\nConsole.Write(counter);",
    options: ["Less than 1000 sometimes", "1000 always", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "lock ensures thread safety",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var t = new Thread(() => {\n    Thread.Sleep(100);\n    Console.Write(\"Thread \");\n});\nt.Start();\nConsole.Write(\"Main\");\nt.Join();\nConsole.Write(\" Done\");",
    options: ["Thread Main Done", "Main Thread Done", "Main Done Thread", "Non-deterministic"],
    correct: 1,
    explanation: "The correct answer is: Main Thread Done.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["1NF", "2NF", "1NF", "2NF"],
    correct: 1,
    explanation: "CustomerID is a partial dependency (not part of composite key)",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["A table can have multiple clustered indexes", "A clustered index physically sorts the table data", "Clustered index is always on primary key", "Clustered index does not speed up queries"],
    correct: 1,
    explanation: "The correct answer is: A clustered index physically sorts the table data.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Can you do `UPDATE ActiveUsers SET name='Bob' WHERE id=1`?",
    code: "CREATE VIEW ActiveUsers AS\nSELECT id, name, email FROM Users WHERE status = 'active';",
    options: ["No, views are always read-only", "Yes, if the view meets updatability criteria", "Only with INSTEAD OF trigger", "Compile Error"],
    correct: 1,
    explanation: "simple views on one table are updatable",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["Signature only", "Header and Payload", "All three parts", "None"],
    correct: 1,
    explanation: "both are only Base64URL encoded, not encrypted",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "If ValidateLifetime = false, what happens with an expired token?",
    code: "services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)\n    .AddJwtBearer(options => {\n        options.TokenValidationParameters = new TokenValidationParameters {\n            ValidateIssuer = true,\n            ValidateAudience = true,\n            ValidateLifetime = true,\n            ValidateIssuerSigningKey = true\n        };\n    });",
    options: ["Token is rejected", "Token is accepted even if expired", "Compile Error", "Runtime Exception"],
    correct: 1,
    explanation: "The correct answer is: Token is accepted even if expired.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "What is the output?",
    code: "",
    options: ["To encrypt the access token", "To obtain a new access token without re-entering credentials", "To validate user roles", "To store user session on server"],
    correct: 1,
    explanation: "The correct answer is: To obtain a new access token without re-entering credentials.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Console.Write(true & false);\nConsole.Write(\" \");\nConsole.Write(true && false);\nConsole.Write(\" \");\n// What is the difference?",
    options: ["False False", "True False", "Compile Error", "False True"],
    correct: 0,
    explanation: "same output but & evaluates both sides; && short-circuits",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 10;\nint result = (x > 5) ? (x > 8) ? 1 : 2 : 3;\nConsole.Write(result);",
    options: ["2", "3", "1", "Compile Error"],
    correct: 2,
    explanation: "x>5 true, x>8 true  1",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = null;\nConsole.Write(s ?? \"default\");\nConsole.Write(\" \");\nConsole.Write(s?.ToUpper() ?? \"none\");",
    options: ["null none", "default none", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: default none.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = new List<int>{3,1,4,1,5,9,2,6};\nlist.Sort();\nint idx = list.BinarySearch(5);\nConsole.Write(idx);",
    options: ["4", "5", "4", "6"],
    correct: 0,
    explanation: "after sort: {1,1,2,3,4,5,6,9}, 5 is at index 5",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  }
];

const patternBatch6 = [
  {
    question: "Output?",
    code: "Console.Write(Math.Round(2.5));\nConsole.Write(\" \");\nConsole.Write(Math.Round(3.5));",
    options: ["3 4", "2 4", "3 3", "Compile Error"],
    correct: 1,
    explanation: "banker's rounding (round to even): 2.52, 3.54",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var sb = new StringBuilder(\"Hello World\");\nsb.Remove(5, 6);\nConsole.Write(sb);",
    options: ["Hello World", "Hello", "World", "Compile Error"],
    correct: 1,
    explanation: "Remove(startIndex, count): removes 6 chars starting at index 5",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] arr = {1,2,3,4,5};\nvar span = new Span<int>(arr, 1, 3);\nspan[0] = 99;\nConsole.Write(arr[1]);",
    options: ["2", "99", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Span is a view over array, modifying span modifies original",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Dictionary<string,int> scores = new(){\n    [\"Alice\"] = 90,\n    [\"Bob\"] = 85\n};\nscores.TryGetValue(\"Charlie\", out int val);\nConsole.Write(val);",
    options: ["Compile Error", "Runtime Error", "null", "0"],
    correct: 3,
    explanation: "TryGetValue sets val to default(int)=0 when key not found",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] a = {1,2,3};\nint[] b = new int[3];\nArray.Copy(a, b, 3);\nb[0] = 99;\nConsole.Write(a[0] + \" \" + b[0]);",
    options: ["99 99", "1 99", "1 1", "Compile Error"],
    correct: 1,
    explanation: "Array.Copy does a shallow copy, but for value types it's a full copy",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var dict = new Dictionary<int,string>{{1,\"a\"},{2,\"b\"},{3,\"c\"}};\nforeach(var key in dict.Keys.ToList()) {\n    if(key == 2) dict.Remove(key);\n}\nConsole.Write(dict.Count);",
    options: ["Compile Error", "InvalidOperationException", "2", "3"],
    correct: 2,
    explanation: "ToList() creates a copy of keys, so modifying dict is safe",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string result = string.Concat(\n    Enumerable.Range(1,5).Select(i => i.ToString())\n);\nConsole.Write(result);",
    options: ["1 2 3 4 5", "12345", "15", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 12345.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This implements which design pattern?",
    code: "class Lazy<T> where T : new() {\n    T _instance;\n    bool _created = false;\n    public T Value {\n        get {\n            if(!_created) { _instance = new T(); _created = true; }\n            return _instance;\n        }\n    }\n}",
    options: ["Singleton", "Lazy Initialization", "Factory", "Proxy"],
    correct: 1,
    explanation: "The correct answer is: Lazy Initialization.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IPlugin { void Execute(); }\nclass PluginA : IPlugin { public void Execute() => Console.Write(\"A\"); }\nclass PluginB : IPlugin { public void Execute() => Console.Write(\"B\"); }\n\nvar plugins = new List<IPlugin> { new PluginA(), new PluginB() };\nplugins.ForEach(p => p.Execute());",
    options: ["BA", "AB", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "The correct answer is: AB.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task<string> FetchData() {\n    var tasks = new[] {\n        Task.FromResult(\"A\"),\n        Task.FromResult(\"B\"),\n        Task.FromResult(\"C\")\n    };\n    var results = await Task.WhenAll(tasks);\n    return string.Join(\"\", results);\n}\nConsole.Write(await FetchData());",
    options: ["ABC", "CBA", "Compile Error", "Non-deterministic"],
    correct: 0,
    explanation: "The correct answer is: ABC.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var numbers = new List<int>{1,2,3,4,5};\nvar result = numbers.Aggregate(0, (acc, n) => acc + n, acc => acc * 2);\nConsole.Write(result);",
    options: ["15", "30", "0", "Compile Error"],
    correct: 1,
    explanation: "seed=0, sum=15, resultSelector multiplies by 2",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class EventDemo {\n    public event Action OnFire;\n    public void Fire() => OnFire?.Invoke();\n}\nvar d = new EventDemo();\nint count = 0;\nd.OnFire += () => count++;\nd.OnFire += () => count++;\nd.Fire();\nConsole.Write(count);",
    options: ["1", "2", "0", "Compile Error"],
    correct: 1,
    explanation: "The correct answer is: 2.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Func<int,int> memoize(Func<int,int> f) {\n    var cache = new Dictionary<int,int>();\n    return x => cache.ContainsKey(x) ? cache[x] : (cache[x] = f(x));\n}\nvar square = memoize(x => { Console.Write(\"calc \"); return x * x; });\nConsole.Write(square(3));\nConsole.Write(square(3));",
    options: ["calc 9 calc 9", "calc 9 9", "9 9", "Compile Error"],
    correct: 1,
    explanation: "second call uses cache, no recalculation",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "public IEnumerable<int> GetNumbers() {\n    Console.Write(\"Start \");\n    yield return 1;\n    Console.Write(\"Middle \");\n    yield return 2;\n    Console.Write(\"End \");\n}\nvar nums = GetNumbers();\nConsole.Write(\"Before \");\nforeach(var n in nums) Console.Write(n + \" \");",
    options: ["Start Middle End Before 1 2", "Before Start 1 Middle 2 End", "Before 1 2 Start Middle End", "Compile Error"],
    correct: 1,
    explanation: "yield: code runs lazily as values are requested",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int Fib(int n) => n <= 1 ? n : Fib(n-1) + Fib(n-2);\nConsole.Write(Fib(7));",
    options: ["11", "13", "8", "21"],
    correct: 1,
    explanation: "Fib: 0,1,1,2,3,5,8,13",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "string Reverse(string s) =>\n    s.Length == 0 ? s : Reverse(s[1..]) + s[0];\nConsole.Write(Reverse(\"Hello\"));",
    options: ["Hello", "olleH", "Compile Error", "StackOverflowException"],
    correct: 1,
    explanation: "The correct answer is: olleH.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var result = new[] {1,2,3}\n    .SelectMany(x => new[]{x, x*10})\n    .ToList();\nConsole.Write(string.Join(\",\", result));",
    options: ["1,2,3,10,20,30", "1,10,2,20,3,30", "1,2,3", "Compile Error"],
    correct: 1,
    explanation: "SelectMany flattens: for each x, produces x and x*10",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var dict = new Dictionary<string,int>(StringComparer.OrdinalIgnoreCase);\ndict[\"Hello\"] = 1;\ndict[\"HELLO\"] = 2;\nConsole.Write(dict.Count + \" \" + dict[\"hello\"]);",
    options: ["2 1", "1 2", "2 2", "Compile Error"],
    correct: 1,
    explanation: "case-insensitive comparer treats all as same key",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] arr = {5,3,8,1,9,2,7,4,6};\nint k = 3;\nvar topK = arr.OrderByDescending(x => x).Take(k).OrderBy(x => x);\nConsole.Write(string.Join(\",\", topK));",
    options: ["9,8,7", "7,8,9", "5,3,8", "Compile Error"],
    correct: 1,
    explanation: "top 3 are 9,8,7; then sorted ascending: 7,8,9",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "This is called:",
    code: "class Singleton {\n    private static Singleton _instance;\n    private static readonly object _lock = new object();\n    private Singleton() { }\n    public static Singleton Instance {\n        get {\n            if(_instance == null) {\n                lock(_lock) {\n                    if(_instance == null)\n                        _instance = new Singleton();\n                }\n            }\n            return _instance;\n        }\n    }\n}",
    options: ["Simple Singleton", "Thread-safe Singleton with double-checked locking", "Lazy Singleton", "Factory Pattern"],
    correct: 1,
    explanation: "The correct answer is: Thread-safe Singleton with double-checked locking.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "Console.Write(1 == 1.0);\nConsole.Write(\" \");\nConsole.Write(0.1 + 0.2 == 0.3);",
    options: ["True True", "True False", "False False", "Compile Error"],
    correct: 1,
    explanation: "floating point precision: 0.1+0.2  exactly 0.3",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var r = new Random(42);\nConsole.Write(r.Next(1,10) == new Random(42).Next(1,10));",
    options: ["False", "True", "Compile Error", "Non-deterministic"],
    correct: 1,
    explanation: "same seed produces same sequence",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "IEnumerable<int> InfiniteSequence() {\n    int i = 0;\n    while(true) yield return i++;\n}\nvar first5 = InfiniteSequence().Take(5).ToList();\nConsole.Write(string.Join(\",\", first5));",
    options: ["Infinite loop", "0,1,2,3,4", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Take(5) stops enumeration after 5 elements",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "If the commented line is uncommented, what happens?",
    code: "var obj = new { Name = \"Alice\", Age = 30 };\nConsole.Write(obj.Name + \" \" + obj.Age);\n// obj.Name = \"Bob\"; // this line",
    options: ["Name becomes Bob", "Compile Error", "Runtime Error", "Nothing"],
    correct: 1,
    explanation: "anonymous type properties are read-only",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "static class Extensions {\n    public static int WordCount(this string s) =>\n        s.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;\n}\nConsole.Write(\"Hello World C#\".WordCount());",
    options: ["14", "3", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "extension method counts words",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int Factorial(int n) {\n    if(n < 0) throw new ArgumentException(\"Negative\");\n    return n == 0 ? 1 : n * Factorial(n-1);\n}\ntry { Console.Write(Factorial(5)); }\ncatch(ArgumentException e) { Console.Write(e.Message); }",
    options: ["Negative", "120", "Compile Error", "StackOverflowException"],
    correct: 1,
    explanation: "The correct answer is: 120.",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var matrix = new int[3,3];\nfor(int i = 0; i < 3; i++)\n    for(int j = 0; j < 3; j++)\n        matrix[i,j] = i * 3 + j + 1;\nConsole.Write(matrix[1,2]);",
    options: ["5", "6", "7", "Compile Error"],
    correct: 1,
    explanation: "row 1, col 2: 1*3+2+1 = 6",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = Enumerable.Range(1, 10)\n    .Where(x => x % 2 != 0)\n    .Select(x => x * x)\n    .ToList();\nConsole.Write(list.Count + \" \" + list.Last());",
    options: ["5 81", "5 25", "10 81", "Compile Error"],
    correct: 0,
    explanation: "odds: 1,3,5,7,9  squares: 1,9,25,49,81",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Builder {\n    private List<string> parts = new();\n    public Builder Add(string part) { parts.Add(part); return this; }\n    public string Build() => string.Join(\", \", parts);\n}\nConsole.Write(new Builder().Add(\"A\").Add(\"B\").Add(\"C\").Build());",
    options: ["ABC", "A, B, C", "Compile Error", "A B C"],
    correct: 1,
    explanation: "method chaining / fluent builder pattern",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 10;\nint y = 3;\nConsole.Write(x / y);\nConsole.Write(\" \");\nConsole.Write((double)x / y);",
    options: ["3.33 3.33", "3 3.33", "3 3", "Compile Error"],
    correct: 1,
    explanation: "Integer division truncates the decimal  `10/3` gives `3`, not `3.33`. In the second expression, `(double)x` converts x to double before division, making it double division which gives `3.333...`. The key rule: if either operand is double, the result is double.",
    whyWrong: ["First expression is pure integer division  no decimal part.", "Second expression casts x to double, so result is not integer.", "This is perfectly valid C# syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "byte b = 250;\nb += 10;\nConsole.Write(b);",
    options: ["260", "Compile Error", "4", "Runtime Exception"],
    correct: 2,
    explanation: "byte range is 0255. 250+10=260, which overflows. By default C# does NOT throw on overflow for byte arithmetic  it wraps around. 260 - 256 = 4. This is called modular arithmetic / wrap-around behavior.",
    whyWrong: ["byte cannot hold 260  it overflows silently.", "This compiles fine; overflow is a runtime behavior not compile-time.", "Overflow for byte in unchecked context (default) does NOT throw  it just wraps.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "checked {\n    byte b = 250;\n    b += 10;\n    Console.Write(b);\n}",
    options: ["4", "260", "OverflowException", "Compile Error"],
    correct: 2,
    explanation: "The `checked` keyword tells the runtime to throw `OverflowException` instead of silently wrapping when arithmetic overflow occurs. 250+10=260 exceeds byte's max (255), so exception is thrown.",
    whyWrong: ["That would be the result in unchecked context.", "byte cannot hold 260 regardless  the question is whether it wraps or throws.", "checked is valid C# syntax, compiles fine.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int a = 5, b = 10;\nConsole.Write(a > b ? \"A\" : b > a ? \"B\" : \"Equal\");",
    options: ["A", "B", "Equal", "Compile Error"],
    correct: 1,
    explanation: "Ternary evaluates left to right. `a > b` = `5 > 10` = false, so moves to else branch: `b > a ? 'B' : 'Equal'`. `b > a` = `10 > 5` = true, so returns 'B'. Nested ternary is evaluated right-to-left in associativity but conditions are checked left-to-right.",
    whyWrong: ["`a > b` is false (5 is not greater than 10).", "`b > a` is true so it returns 'B' not 'Equal'.", "Valid nested ternary syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 5;\nConsole.Write(x++);\nConsole.Write(\" \");\nConsole.Write(++x);",
    options: ["5 7", "6 7", "5 6", "6 6"],
    correct: 0,
    explanation: "`x++` (post-increment) returns the current value FIRST (5), then increments x to 6. Then `++x` (pre-increment) increments x to 7 FIRST, then returns 7. So output is '5 7'.",
    whyWrong: ["x++ returns 5 (original value), not 6.", "After x++ x becomes 6, then ++x makes it 7, returns 7.", "Post-increment returns original value 5, not 6.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 10;\nint y = x++ + ++x;\nConsole.Write(x + \" \" + y);",
    options: ["12 22", "11 21", "12 21", "11 22"],
    correct: 0,
    explanation: "Step by step: `x++` returns 10 and x becomes 11. Then `++x` increments x to 12 and returns 12. So y = 10 + 12 = 22. Final x = 12. Output: '12 22'.",
    whyWrong: ["x++ returns 10 (not 11), and final x is 12 (not 11).", "y = 10 + 12 = 22, not 21.", "x ends at 12, not 11; y is 22.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "Console.Write(true & false);\nConsole.Write(\" \");\nConsole.Write(true && false);\nConsole.Write(\" \");\nint n = 0;\nConsole.Write(false & (++n > 0));\nConsole.Write(\" \" + n);",
    options: ["False False False 0", "False False False 1", "False False False 0", "Compile Error"],
    correct: 1,
    explanation: "`&` is eager/non-short-circuit: evaluates BOTH sides always. `&&` is short-circuit: if left is false, right is skipped. For `false & (++n > 0)`: both sides evaluated, so `++n` runs, n becomes 1, result is false. For `false && (++n > 0)`: right side skipped, n stays 0. But here we use `&` so n become",
    whyWrong: ["`&` evaluates both sides so `++n` runs, making n=1 not 0.", "Same as a  n becomes 1 with `&` operator.", "Valid syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int a = 0b1010;\nint b = 0b1100;\nConsole.Write(a & b);\nConsole.Write(\" \");\nConsole.Write(a | b);\nConsole.Write(\" \");\nConsole.Write(a ^ b);",
    options: ["8 14 6", "10 12 6", "8 12 6", "Compile Error"],
    correct: 0,
    explanation: "Binary: a=1010(10), b=1100(12). AND(&): 1010 & 1100 = 1000 = 8. OR(|): 1010 | 1100 = 1110 = 14. XOR(^): 1010 ^ 1100 = 0110 = 6. Bitwise operations work bit by bit.",
    whyWrong: ["a & b = 1000 = 8, not 10.", "a | b = 1110 = 14, not 12.", "0b prefix is valid binary literal in C# 7+.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "double d = 1.0 / 0.0;\nConsole.Write(d);\nConsole.Write(\" \");\nConsole.Write(double.IsInfinity(d));",
    options: ["Runtime Exception", "Compile Error", "Infinity True", "0 False"],
    correct: 2,
    explanation: "Unlike integer division by zero (which throws DivideByZeroException), double/float division by zero returns `Infinity` (positive or negative) per IEEE 754 floating-point standard. C# follows this standard for floating-point types.",
    whyWrong: ["Integer /0 throws, but double/0 returns Infinity  no exception.", "Valid syntax.", "1.0/0.0 is Infinity, not 0.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 7;\nConsole.Write(x >> 1);\nConsole.Write(\" \");\nConsole.Write(x << 2);",
    options: ["3 28", "3.5 28", "3 14", "Compile Error"],
    correct: 0,
    explanation: "Right shift `>>` divides by 2^n (integer division): 7>>1 = 7/2 = 3 (truncated). Left shift `<<` multiplies by 2^n: 7<<2 = 7*4 = 28. Shift operators work on binary representation.",
    whyWrong: ["Right shift on integer always gives integer  no decimal result.", "7<<2 = 28, not 14 (that would be 7<<1).", "Valid syntax.  ---  ## SECTION 2: TYPE CONVERSION & CASTING"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int i = 300;\nbyte b = (byte)i;\nConsole.Write(b);",
    options: ["300", "Compile Error", "44", "Runtime Exception"],
    correct: 2,
    explanation: "Explicit cast truncates to fit byte range (0255). 300 in binary is 100101100. Taking only the lower 8 bits: 00101100 = 44. The formula: 300 % 256 = 44.",
    whyWrong: ["byte cannot hold 300  it gets truncated.", "Explicit cast `(byte)` makes it compile.", "Explicit cast in default unchecked context silently truncates, no exception.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "object o = \"Hello\";\nint n = (int)o;\nConsole.Write(n);",
    options: ["0", "Compile Error", "Hello", "InvalidCastException"],
    correct: 3,
    explanation: "`o` contains a string 'Hello'. Casting it to `int` at runtime causes `InvalidCastException` because string cannot be cast to int. The compiler allows it (object can be cast to anything), but runtime type check fails.",
    whyWrong: ["The cast throws  nothing is printed.", "Compiles fine  casting from object to any type is allowed at compile time.", "You're casting to int, not string  and it throws anyway.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"123abc\";\nint result;\nbool success = int.TryParse(s, out result);\nConsole.Write(success + \" \" + result);",
    options: ["True 123", "False 0", "Compile Error", "FormatException"],
    correct: 1,
    explanation: "`TryParse` attempts to parse the entire string as an integer. '123abc' is not a valid integer (letters present), so it returns `false` and sets `result` to its default value `0`. TryParse never throws  it returns bool indicating success.",
    whyWrong: ["'123abc' is not a pure integer string  cannot parse.", "Valid syntax.", "TryParse doesn't throw  that's the whole point of TryParse over Parse.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "double d = 9.99;\nint i = (int)d;\nConsole.Write(i);",
    options: ["10", "9", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Casting double to int in C# truncates (not rounds)  it drops the decimal part. 9.99 becomes 9. This is different from `Math.Round()` which would give 10.",
    whyWrong: ["Cast truncates, doesn't round. Use `(int)Math.Round(d)` for rounding.", "Explicit cast is valid syntax.", "No exception  just truncation.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int x = 10;\nlong l = x;\nConsole.Write(l.GetType().Name);",
    options: ["Int32", "Int64", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "`l` is declared as `long` (Int64). Even though the value came from an int, the type of the variable `l` is `long`. `GetType()` returns the runtime type of the object, which is Int64.",
    whyWrong: ["Int32 is the type of `x`, not `l`. `l` is declared as long.", "Implicit widening conversion from int to long is valid.", "Safe conversion, no error.  ---  ## SECTION 3: STRINGS  DEEP BEHAVIOR"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s1 = \"Hello\";\nstring s2 = \"Hello\";\nstring s3 = new string(new char[]{'H','e','l','l','o'});\nConsole.Write(s1 == s2);\nConsole.Write(\" \");\nConsole.Write(s1 == s3);\nConsole.Write(\" \");\nConsole.Write(object.ReferenceEquals(s1, s2));\nConsole.Write(\" \");\nConsole.Write(object.ReferenceEquals(s1, s3));",
    options: ["True True True True", "True True True False", "True False True False", "True True False False"],
    correct: 1,
    explanation: "`==` on strings compares VALUES (overloaded). s1 and s2 are string literals  C# interns them, so they share the same memory reference (ReferenceEquals = true). s3 is created with `new string()`  separate heap object, different reference (ReferenceEquals = false). But value is same so `==` is true.",
    whyWrong: ["s3 is a new object, so ReferenceEquals(s1,s3) is false.", "s1==s3 is true  both have value 'Hello'.", "s1 and s2 are interned literals  they share reference, so ReferenceEquals is true.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"Hello World\";\ns.Replace(\"World\", \"C#\");\nConsole.Write(s);",
    options: ["Hello C#", "Hello World", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Strings are IMMUTABLE. `Replace()` returns a NEW string but does NOT modify the original. Since the returned value is discarded and `s` still points to original, it prints 'Hello World'. Correct code: `s = s.Replace('World', 'C#');`",
    whyWrong: ["Replace doesn't modify s  it returns a new string that's ignored here.", "Valid syntax  just logically incorrect usage.", "No error  just unexpected behavior due to immutability.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string a = \"5\";\nstring b = \"10\";\nConsole.Write(a + b);\nConsole.Write(\" \");\nConsole.Write(int.Parse(a) + int.Parse(b));",
    options: ["15 15", "510 15", "510 510", "Compile Error"],
    correct: 1,
    explanation: "`+` on strings is concatenation, not addition. '5' + '10' = '510'. After parsing to int, `+` is numeric addition: 5 + 10 = 15. Type of operands determines behavior of `+` operator.",
    whyWrong: ["String + is concatenation, not addition.", "int.Parse gives integers  their + is numeric.", "Valid syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = null;\nConsole.Write(s == null);\nConsole.Write(\" \");\nConsole.Write(s?.Length);\nConsole.Write(\" \");\nConsole.Write(s?.ToUpper() ?? \"empty\");",
    options: ["True  empty", "True 0 empty", "NullReferenceException", "Compile Error"],
    correct: 0,
    explanation: "`s == null` is true. `s?.Length` uses null-conditional  since s is null, returns null (prints blank). `s?.ToUpper()` returns null since s is null, then `?? 'empty'` provides fallback 'empty'. Null-conditional operator `?.` safely returns null instead of throwing.",
    whyWrong: ["`s?.Length` returns null (not 0) since s itself is null.", "`?.` operator prevents NullReferenceException.", "Valid C# 6+ syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"abcdef\";\nConsole.Write(s[2]);\nConsole.Write(\" \");\nConsole.Write(s.Substring(2, 3));\nConsole.Write(\" \");\nConsole.Write(s[2..5]);",
    options: ["c cde cde", "c def def", "b bcd cde", "Compile Error"],
    correct: 0,
    explanation: "`s[2]` = 'c' (0-indexed). `Substring(2,3)` = start at index 2, take 3 chars = 'cde'. `s[2..5]` is C# 8 range syntax = from index 2 up to (not including) 5 = 'cde'. Range `[start..end]` excludes the end index.",
    whyWrong: ["Substring(2,3) takes 3 chars starting at index 2, giving 'cde' not 'def'.", "s[2] is 'c', not 'b'  indexing is 0-based.", "Range syntax `[2..5]` is valid in C# 8+.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"Hello World\";\nvar words = s.Split(' ');\nConsole.Write(words.Length + \" \" + words[1]);",
    options: ["2 World", "11 World", "2 Hello", "Compile Error"],
    correct: 0,
    explanation: "Split(' ') splits by space character, giving array ['Hello', 'World']. Length is 2. Index 1 gives 'World' (0-indexed).",
    whyWrong: ["11 is the length of the string s, not the words array.", "words[0]='Hello', words[1]='World'.", "Valid syntax.  ---"],
    tip: ""
  }
];

const patternBatch7 = [
  {
    question: "Output?",
    code: "string result = string.Join(\", \", new[]{\"A\",\"B\",\"C\",\"D\"});\nConsole.Write(result);",
    options: ["A B C D", "ABCD", "A, B, C, D", "Compile Error"],
    correct: 2,
    explanation: "`string.Join(separator, array)` concatenates all elements with the separator between each. ', ' separator placed between each element gives 'A, B, C, D'. No separator at start or end.",
    whyWrong: ["Space-separated would require ' ' as separator.", "No separator concatenation would require string.Concat or Join('').", "Valid syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"Hello\";\nConsole.Write(s.PadLeft(8));\nConsole.Write(\"|\");\nConsole.Write(s.PadRight(8, '*'));",
    options: ["Hello|Hello***", "Hello|Hello***", "Hello   |Hello***", "Compile Error"],
    correct: 1,
    explanation: "`PadLeft(8)` pads with spaces on the LEFT to make total length 8. 'Hello' is 5 chars, so 3 spaces added before: '   Hello'. `PadRight(8,'*')` pads with '*' on the RIGHT: 'Hello***'.",
    whyWrong: ["PadLeft adds spaces on LEFT, not right.", "PadLeft adds spaces before, not after.", "Valid syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int n = 255;\nConsole.Write(n.ToString(\"X2\"));\nConsole.Write(\" \");\nConsole.Write(n.ToString(\"D5\"));\nConsole.Write(\" \");\nConsole.Write(n.ToString(\"F2\"));",
    options: ["FF 00255 255.00", "ff 255 255.00", "255 00255 255", "Compile Error"],
    correct: 0,
    explanation: "'X2' = uppercase hex with minimum 2 digits: 255 = FF. 'D5' = decimal with minimum 5 digits, zero-padded: 00255. 'F2' = fixed-point with 2 decimal places: 255.00.",
    whyWrong: ["'X' without case specification in C# gives uppercase (use 'x' for lowercase).", "'D5' zero-pads to 5 digits.", "Valid format specifiers.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "StringBuilder sb = new StringBuilder(\"Hello\");\nsb.Append(\" World\");\nsb.Insert(5, \",\");\nsb.Remove(0, 6);\nConsole.Write(sb.ToString());",
    options: ["Hello, World", "World", "World", "Compile Error"],
    correct: 1,
    explanation: "Step by step: Start: 'Hello'. After Append: 'Hello World'. After Insert(5,','): 'Hello, World'. After Remove(0,6): removes 6 chars from index 0 = removes 'Hello,'  leaves 'World'.",
    whyWrong: ["Remove(0,6) removes the first 6 characters.", "Remove starts at index 0 and removes exactly 6 chars including the comma.", "Valid StringBuilder operations.  ---  ## SECTION 4: ARRAYS  BEHAVIOR & TRAPS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] arr = new int[5];\nConsole.Write(arr[0] + \" \" + arr[4]);\narr[5] = 10;",
    options: ["0 0 then Runtime Error", "Compile Error", "0 0 10", "0 0 then nothing"],
    correct: 0,
    explanation: "`arr[0]` and `arr[4]` print fine  int arrays default-initialize to 0. But `arr[5]` is out of bounds (valid indices are 04), causing `IndexOutOfRangeException` at runtime.",
    whyWrong: ["Compiler doesn't check array bounds  that's a runtime check.", "arr[5] throws before any value could be stored.", "Exception is thrown, not silently ignored.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string[] arr = new string[3];\nConsole.Write(arr[0] == null);\nConsole.Write(\" \");\nConsole.Write(arr[0]?.Length ?? -1);",
    options: ["False -1", "True -1", "True 0", "Compile Error"],
    correct: 1,
    explanation: "Reference type arrays (like string[]) default to null for all elements. So `arr[0]` is null, making `arr[0] == null` true. `arr[0]?.Length` = null (null-conditional), then `?? -1` gives -1.",
    whyWrong: ["string[] defaults to null, not empty string.", "null?.Length is null, not 0.", "Valid syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] a = {1,2,3,4,5};\nint[] b = a;\nb[2] = 99;\nConsole.Write(a[2] + \" \" + b[2]);",
    options: ["3 99", "99 99", "3 3", "Compile Error"],
    correct: 1,
    explanation: "Arrays are reference types. `b = a` does NOT copy the array  it copies the reference. Both `a` and `b` now point to the SAME array in memory. Modifying `b[2]` modifies the shared array, so `a[2]` also shows 99.",
    whyWrong: ["b is not a copy  it's the same array. a[2] becomes 99 too.", "b[2] is explicitly set to 99.", "Valid syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] a = {1,2,3};\nint[] b = (int[])a.Clone();\nb[0] = 99;\nConsole.Write(a[0] + \" \" + b[0]);",
    options: ["99 99", "1 99", "1 1", "Compile Error"],
    correct: 1,
    explanation: "`Clone()` creates a SHALLOW COPY  a new array with copied values. For value types (int), shallow copy is sufficient  b gets its own copies. Modifying b[0] does NOT affect a[0].",
    whyWrong: ["Clone creates separate array  they're independent for value types.", "b[0] is explicitly set to 99.", "Clone() returns object, cast to int[] is valid.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[,] matrix = {\n    {1,2,3},\n    {4,5,6},\n    {7,8,9}\n};\nConsole.Write(matrix[1,2] + \" \" + matrix.GetLength(0) + \" \" + matrix.GetLength(1));",
    options: ["6 3 3", "5 3 3", "6 9 3", "Compile Error"],
    correct: 0,
    explanation: "`matrix[1,2]` = row 1, col 2 = 6. `GetLength(0)` = number of rows = 3. `GetLength(1)` = number of columns = 3. For 2D arrays, GetLength(dimension) gives size of that dimension.",
    whyWrong: ["matrix[1,2] is row 1 col 2 = 6, not 5 (which is [1,1]).", "GetLength(0) returns 3 (rows), not 9 (total elements).", "Valid 2D array syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[][] jagged = new int[3][];\njagged[0] = new int[]{1,2,3};\njagged[1] = new int[]{4,5};\njagged[2] = new int[]{6};\nConsole.Write(jagged[0].Length + \" \" + jagged[1].Length + \" \" + jagged[2][0]);",
    options: ["3 3 6", "3 2 6", "3 2 1", "Compile Error"],
    correct: 1,
    explanation: "Jagged arrays allow different row lengths. jagged[0] has 3 elements, jagged[1] has 2 elements. jagged[2][0] = first element of third row = 6.",
    whyWrong: ["jagged[1] has only 2 elements, not 3.", "jagged[2][0] is the value 6, not the length 1.", "Jagged array syntax is valid.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] arr = {3,1,4,1,5,9,2,6};\nArray.Sort(arr);\nConsole.Write(arr[0] + \" \" + arr[arr.Length-1]);\nint idx = Array.BinarySearch(arr, 5);\nConsole.Write(\" \" + idx);",
    options: ["1 9 5", "3 9 5", "1 9 4", "Compile Error"],
    correct: 0,
    explanation: "After Sort: {1,1,2,3,4,5,6,9}. arr[0]=1, arr[7]=9. BinarySearch for 5: sorted array is {1,1,2,3,4,5,6,9}, 5 is at index 5.",
    whyWrong: ["After sorting, arr[0]=1 (smallest), not 3.", "5 is at index 5 in the sorted array, not 4.", "Array.Sort and BinarySearch are valid methods.  ---  ## SECTION 5: ref, out, params  TRAPS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "void Double(ref int x) { x *= 2; }\nint n = 5;\nDouble(ref n);\nDouble(ref n);\nConsole.Write(n);",
    options: ["10", "20", "5", "Compile Error"],
    correct: 1,
    explanation: "`ref` passes by reference  any change inside method affects original variable. First call: n=5*2=10. Second call: n=10*2=20. The keyword `ref` must appear both in method signature AND at call site.",
    whyWrong: ["Double is called twice. After first call n=10, after second n=20.", "ref means original n is modified.", "Valid ref usage.  ---"],
    tip: ""
  },
  {
    question: "What happens?",
    code: "void GetValues(out int x, out int y) {\n    x = 10;\n    // y not assigned\n}\nint a, b;\nGetValues(out a, out b);",
    options: ["a=10, b=0", "Compile Error", "Runtime Error", "a=10, b=default"],
    correct: 1,
    explanation: "`out` parameters MUST be assigned before the method returns. `y` is never assigned in the method body. The compiler detects this and gives a compile-time error: 'The out parameter 'y' must be assigned to before control leaves the current method.'",
    whyWrong: ["Compile error prevents execution.", "It's a compile-time error, not runtime.", "`out` has no 'default' fallback  assignment is mandatory.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "void Print(params string[] items) {\n    Console.Write(items.Length);\n}\nPrint(\"A\", \"B\", \"C\");\nPrint(new string[]{\"X\",\"Y\"});\nPrint();",
    options: ["3 2 0", "3 2 1", "Compile Error", "1 1 0"],
    correct: 0,
    explanation: "`params` allows calling with variable args. 'A','B','C' = 3 items. Passing an array directly also works. Empty call = 0 items (empty array). All three call styles are valid.",
    whyWrong: ["`Print()` with no args gives empty array, Length=0.", "All three call styles are valid with params.", "params collects all args into array  3 args = Length 3.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "void M(int x) { x = 99; }\nvoid N(ref int x) { x = 99; }\nint a = 1, b = 1;\nM(a);\nN(ref b);\nConsole.Write(a + \" \" + b);",
    options: ["99 99", "1 1", "1 99", "99 1"],
    correct: 2,
    explanation: "`M(a)`: value type passed by value  `a` is copied, modification inside M doesn't affect original a. `N(ref b)`: passed by reference  modification inside N directly changes original b. Classic demonstration of value vs reference parameter passing.",
    whyWrong: ["M doesn't modify original a  it works on a copy.", "N with ref does modify original b.", "ref modifies b, not a.  ---  ## SECTION 6: OOPs  CONSTRUCTORS DEEP DIVE"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public int X;\n    public A() { X = 10; Console.Write(\"A \"); }\n}\nclass B : A {\n    public int Y;\n    public B() { Y = 20; Console.Write(\"B \"); }\n}\nB obj = new B();\nConsole.Write(obj.X + \" \" + obj.Y);",
    options: ["B A 10 20", "A B 10 20", "A B 0 20", "Compile Error"],
    correct: 1,
    explanation: "Base constructor always runs before derived. A() runs first (prints 'A', sets X=10), then B() runs (prints 'B', sets Y=20). After construction, obj.X=10 and obj.Y=20. Inheritance ensures all base members are initialized before derived can use them.",
    whyWrong: ["Base constructor runs BEFORE derived, so 'A' prints before 'B'.", "X is set to 10 in A's constructor, which runs successfully.", "Valid inheritance and constructor syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Singleton {\n    private static Singleton _inst;\n    private Singleton() { Console.Write(\"Created \"); }\n    public static Singleton Get() {\n        if(_inst == null) _inst = new Singleton();\n        return _inst;\n    }\n}\nvar a = Singleton.Get();\nvar b = Singleton.Get();\nConsole.Write(a == b);",
    options: ["Created Created True", "Created True", "Created Created False", "Compile Error"],
    correct: 1,
    explanation: "Singleton pattern ensures only ONE instance. First Get(): _inst is null, creates new Singleton (prints 'Created'), stores in _inst. Second Get(): _inst is not null, returns existing instance. `a == b` compares references  both point to same object = true.",
    whyWrong: ["Constructor called only once  'Created' printed once.", "a and b reference the same object, so a==b is true.", "Valid singleton implementation.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    static A() { Console.Write(\"SA \"); }\n    public A() { Console.Write(\"IA \"); }\n}\nclass B : A {\n    static B() { Console.Write(\"SB \"); }\n    public B() { Console.Write(\"IB \"); }\n}\nnew B();\nnew B();",
    options: ["SA SB IA IB SA SB IA IB", "SB SA IA IB IB", "SA SB IA IB IB", "SA IA SB IB SA IA SB IB"],
    correct: 2,
    explanation: "Static constructors run ONCE per type, before first use. When creating first B: A's static runs (SA), B's static runs (SB), then A's instance (IA), then B's instance (IB). Second `new B()`: static constructors already ran  skip them. Only IA and IB run. Order: static of base  static of derived  inst",
    whyWrong: ["Static constructors run only once per type lifetime.", "A's static constructor runs before B's  base type initialized first.", "Static constructors don't interleave with instance constructors that way.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public A(int x) { Console.Write(\"A\" + x + \" \"); }\n}\nclass B : A {\n    public B() : base(5) { Console.Write(\"B \"); }\n    public B(int x) : base(x * 2) { Console.Write(\"B\" + x + \" \"); }\n}\nnew B();\nnew B(3);",
    options: ["A5 B A6 B3", "B A5 B3 A6", "A5 B A3 B3", "Compile Error"],
    correct: 0,
    explanation: "`new B()`: calls `base(5)`  A(5) prints 'A5', then B body prints 'B'. `new B(3)`: calls `base(3*2)` = `base(6)`  A(6) prints 'A6', then B(3) body prints 'B3'.",
    whyWrong: ["Base constructor always runs before derived body.", "B(3) calls base(3*2)=base(6), so A prints 'A6' not 'A3'.", "Valid constructor chaining with base.  ---  ## SECTION 7: INHERITANCE  ADVANCED SCENARIOS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A { public virtual void M() { Console.Write(\"A\"); } }\nclass B : A { public override void M() { Console.Write(\"B\"); } }\nclass C : B { public override void M() { Console.Write(\"C\"); } }\nclass D : C { }\n\nA obj = new D();\nobj.M();",
    options: ["A", "B", "C", "D"],
    correct: 2,
    explanation: "D doesn't override M, so it inherits C's version. Virtual dispatch finds the MOST DERIVED override. Chain: A(virtual)  B(override)  C(override)  D(inherits C's). obj is declared as A but actual object is D, so runtime type is D which uses C's implementation.",
    whyWrong: ["Virtual dispatch uses runtime type, not declared type.", "C overrides further after B.", "D has no M()  it uses C's.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Animal {\n    public string Name = \"Animal\";\n    public virtual void Speak() { Console.Write(Name + \" speaks\"); }\n}\nclass Dog : Animal {\n    public new string Name = \"Dog\";\n    public override void Speak() { Console.Write(Name + \" barks\"); }\n}\nAnimal a = new Dog();\nConsole.Write(a.Name + \" \");\na.Speak();",
    options: ["Dog Dog barks", "Animal Dog barks", "Animal Animal speaks", "Dog Animal speaks"],
    correct: 1,
    explanation: "`a.Name`: Name is a FIELD (not virtual). Accessed through Animal reference  uses Animal's Name field = 'Animal'. `a.Speak()`: virtual method  runtime dispatch  Dog's Speak() runs. Inside Dog's Speak(), `Name` refers to Dog's own Name field = 'Dog'. Result: 'Animal Dog barks'.",
    whyWrong: ["Field access is NOT virtual  uses declared type's field.", "Speak() is overridden  virtual dispatch gives Dog's version.", "a.Name uses Animal's Name (field hiding not virtual).  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Base {\n    public void Method() { Console.Write(\"Base \"); }\n}\nclass Derived : Base {\n    public new void Method() { Console.Write(\"Derived \"); }\n}\nBase b = new Derived();\nb.Method();\nDerived d = new Derived();\nd.Method();\n((Base)d).Method();",
    options: ["Derived Derived Derived", "Base Derived Base", "Base Base Base", "Derived Derived Base"],
    correct: 1,
    explanation: "`new` keyword HIDES base method (not overrides). No virtual dispatch. Method called depends on DECLARED TYPE of reference. `b` is Base type  calls Base.Method. `d` is Derived type  calls Derived.Method. `(Base)d` cast to Base type  calls Base.Method. This is why `new` hiding  `override`.",
    whyWrong: ["`b` is declared as Base  hiding doesn't do virtual dispatch.", "`d` declared as Derived calls Derived.Method.", "Cast to Base gives Base.Method, not Derived.Method.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public virtual void M() {\n        Console.Write(\"A \");\n        N();\n    }\n    public virtual void N() { Console.Write(\"AN \"); }\n}\nclass B : A {\n    public override void N() { Console.Write(\"BN \"); }\n}\nA obj = new B();\nobj.M();",
    options: ["A AN", "A BN", "A A AN", "Compile Error"],
    correct: 1,
    explanation: "`obj.M()`  B doesn't override M, so A's M runs. Inside A's M, `N()` is called. Even though we're inside class A's code, `N()` is virtual and `this` is a B object  virtual dispatch picks B's N(). This is called 'virtual method table dispatch'  always uses most derived override regardless of where cal",
    whyWrong: ["N() is virtual  B's override is used even when called from A's code.", "M() is not recursive.", "Valid virtual method behavior.  ---"],
    tip: ""
  },
  {
    question: "What happens?",
    code: "class A {\n    public virtual void M() { Console.Write(\"A\"); }\n}\nclass B : A {\n    public sealed override void M() { Console.Write(\"B\"); }\n}\nclass C : B {\n    public override void M() { Console.Write(\"C\"); }\n}",
    options: ["C's M prints 'C'", "Compile Error", "Runtime Error", "B's M is called for C objects"],
    correct: 1,
    explanation: "`sealed override` prevents further overriding. C tries to override a sealed method  compile error: 'cannot override inherited member 'B.M()' because it is sealed.'",
    whyWrong: ["Compile error prevents any execution.", "Error is at compile time.", "Can't even compile  override of sealed is forbidden.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public void M() { Console.Write(\"A.M \"); }\n}\nclass B : A {\n    public void M() { Console.Write(\"B.M \"); }  // no 'new' keyword\n}\nB obj = new B();\nobj.M();",
    options: ["A.M", "B.M", "A.M B.M", "Compile Error"],
    correct: 1,
    explanation: "Even without `new`, B.M hides A.M. The compiler issues a WARNING (not error) suggesting you add `new` to make hiding explicit. The code still compiles and runs, calling B.M. Best practice: use `new` to be explicit about hiding.",
    whyWrong: ["B's M shadows A's M  B.M is called on B reference.", "Only one M runs.", "Missing `new` is a warning, not an error.  ---  ## SECTION 8: ABSTRACT CLASS & INTERFACE"],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class Shape {\n    public string Color = \"Red\";\n    public abstract double Area();\n    public void Show() { Console.Write(Color + \": \" + Area()); }\n}\nclass Circle : Shape {\n    double r;\n    public Circle(double r) { this.r = r; }\n    public override double Area() => Math.Round(Math.PI * r * r, 2);\n}\nnew Circle(3).Show();",
    options: ["Red: 0", "Red: 28.27", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Abstract class can have fields and concrete methods. Show() calls Area() which is virtual dispatch  Circle's Area() returns *9  28.27. Abstract class can't be instantiated directly, but Circle (concrete) can.",
    whyWrong: ["Area() is overridden in Circle and returns actual calculation.", "Circle implements all abstract members  valid concrete class.", "No runtime errors  valid usage.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IAnimal {\n    string Name { get; }\n    void Speak();\n    void Info() { Console.Write(\"Animal: \" + Name); }  // default\n}\nclass Cat : IAnimal {\n    public string Name => \"Cat\";\n    public void Speak() { Console.Write(\"Meow\"); }\n}\nCat c = new Cat();\nc.Speak();\n((IAnimal)c).Info();",
    options: ["MeowAnimal: Cat", "Compile Error", "Meow", "MeowAnimal:"],
    correct: 0,
    explanation: "Default interface methods (C# 8+) are accessible only through interface reference, not class reference. `c.Speak()` works normally. `((IAnimal)c).Info()` accesses default method via interface reference  prints 'Animal: Cat'.",
    whyWrong: ["Default interface methods are valid in C# 8+.", "Info() is accessible via interface cast.", "Name returns 'Cat' fully.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IA { void M(); }\ninterface IB : IA { new void M(); }\nclass C : IB {\n    void IA.M() { Console.Write(\"IA.M \"); }\n    void IB.M() { Console.Write(\"IB.M \"); }\n}\nC obj = new C();\n((IA)obj).M();\n((IB)obj).M();",
    options: ["IB.M IB.M", "IA.M IB.M", "Compile Error", "IA.M IA.M"],
    correct: 1,
    explanation: "Explicit interface implementation. IB uses `new void M()` creating a new contract separate from IA.M. When cast to IA and M called  IA's explicit impl runs. When cast to IB and M called  IB's explicit impl runs. Each interface gets its own implementation.",
    whyWrong: ["IA cast uses IA's explicit implementation.", "Valid explicit interface implementation syntax.", "IB cast uses IB's explicit implementation.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class Vehicle {\n    protected int speed;\n    public Vehicle(int s) { speed = s; }\n    public abstract void Drive();\n    public virtual void Info() { Console.Write(\"Speed: \" + speed); }\n}\nclass Car : Vehicle {\n    public Car(int s) : base(s) { }\n    public override void Drive() { Console.Write(\"Car drives \"); }\n    public override void Info() {\n        base.Info();\n        Console.Write(\" km/h\");\n    }\n}\nVehicle v = new Car(120);\nv.Drive();\nv.Info();",
    options: ["Car drives Speed: 120", "Car drives Speed: 120 km/h", "Compile Error", "Car drives km/h"],
    correct: 1,
    explanation: "`v.Drive()`  virtual dispatch  Car.Drive()  'Car drives '. `v.Info()`  Car.Info() runs, which calls `base.Info()` (Vehicle's Info) printing 'Speed: 120', then adds ' km/h'.",
    whyWrong: ["Car.Info() also calls base.Info() AND adds ' km/h'.", "Car implements all abstract members  valid.", "base.Info() prints 'Speed: 120' before ' km/h'.  ---  ## SECTION 9: POLYMORPHISM  ALL FORMS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Calculator {\n    public int Add(int a, int b) => a + b;\n    public double Add(double a, double b) => a + b;\n    public int Add(int a, int b, int c) => a + b + c;\n}\nvar calc = new Calculator();\nConsole.Write(calc.Add(1, 2) + \" \");\nConsole.Write(calc.Add(1.5, 2.5) + \" \");\nConsole.Write(calc.Add(1, 2, 3));",
    options: ["3 4 6", "3.0 4.0 6", "Compile Error", "3 4.0 6"],
    correct: 0,
    explanation: "Method overloading (compile-time polymorphism). Compiler selects overload based on argument types. (int,int)  int Add, (double,double)  double Add, (int,int,int)  3-param Add. Results: 3, 4.0 (but prints as 4), 6.",
    whyWrong: ["int Add returns int, printed without decimal.", "Overloading is valid  all three signatures are distinct.", "1.5+2.5=4.0 prints as '4' when printed directly.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public virtual void M(int x) { Console.Write(\"A.M(int) \"); }\n    public void M(double x) { Console.Write(\"A.M(double) \"); }\n}\nclass B : A {\n    public override void M(int x) { Console.Write(\"B.M(int) \"); }\n}\nA obj = new B();\nobj.M(5);\nobj.M(5.0);\nobj.M(5.5);",
    options: ["B.M(int) A.M(double) A.M(double)", "A.M(int) A.M(double) A.M(double)", "B.M(int) B.M(double) A.M(double)", "Compile Error"],
    correct: 0,
    explanation: "`obj.M(5)`  virtual dispatch  B.M(int). `obj.M(5.0)`  declared type A has M(double)  not virtual, no override in B  A.M(double). `obj.M(5.5)`  also A.M(double). Overriding only applies to virtual methods, not overloaded non-virtual ones.",
    whyWrong: ["M(int) is virtual  B's override is used.", "B doesn't override M(double)  it doesn't even have it.", "Valid code.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Base {\n    public static void StaticMethod() { Console.Write(\"Base.Static \"); }\n    public virtual void VirtualMethod() { Console.Write(\"Base.Virtual \"); }\n}\nclass Derived : Base {\n    public new static void StaticMethod() { Console.Write(\"Derived.Static \"); }\n    public override void VirtualMethod() { Console.Write(\"Derived.Virtual \"); }\n}\nBase obj = new Derived();\nobj.VirtualMethod();\nBase.StaticMethod();\nDerived.StaticMethod();",
    options: ["Derived.Virtual Base.Static Derived.Static", "Base.Virtual Base.Static Derived.Static", "Derived.Virtual Derived.Static Derived.Static", "Compile Error"],
    correct: 0,
    explanation: "Virtual method  runtime dispatch  Derived.Virtual. Static methods are NOT polymorphic  called on class name, not instance. `Base.StaticMethod()` always calls Base's version. `Derived.StaticMethod()` calls Derived's version. Static method hiding with `new` doesn't participate in runtime polymorphism.",
    whyWrong: ["VirtualMethod is overridden  Derived version runs.", "Calling `Base.StaticMethod()` explicitly calls Base's version.", "Valid code.  ---  ## SECTION 10: ENCAPSULATION & PROPERTIES"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class BankAccount {\n    private decimal _balance;\n    public decimal Balance {\n        get => _balance;\n        private set => _balance = value >= 0 ? value : 0;\n    }\n    public BankAccount(decimal initial) => Balance = initial;\n    public void Deposit(decimal amount) { if(amount > 0) Balance += amount; }\n    public bool Withdraw(decimal amount) {\n        if(amount > 0 && amount <= Balance) { Balance -= amount; return true; }\n        return false;\n    }\n}\nvar acc = new BankAccount(-100);\nacc.Deposit(500);\nConsole.Write(acc.Balance + \" \");\nConsole.Write(acc.Withdraw(200) + \" \");\nConsole.Write(acc.Balance);",
    options: ["500 True 300", "-100 True 300", "0 True 300", "Compile Error"],
    correct: 0,
    explanation: "Constructor tries Balance = -100, setter rejects negatives  Balance = 0. Deposit 500  Balance = 500. Withdraw 200: 200 <= 500, so succeeds  Balance = 300, returns true. Output: '500 True 300'.",
    whyWrong: ["Setter rejects negative initial value, starts at 0.", "After deposit of 500, balance is 500 not 0.", "Private setter is accessible within the class itself.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Person {\n    public string FirstName { get; set; }\n    public string LastName { get; set; }\n    public string FullName => $\"{FirstName} {LastName}\";\n    public int Age { get; init; }\n}\nvar p = new Person { FirstName=\"John\", LastName=\"Doe\", Age=30 };\np.FirstName = \"Jane\";\np.Age = 31;\nConsole.Write(p.FullName);",
    options: ["John Doe then Compile Error on Age", "Jane Doe then Compile Error", "Jane Doe", "Compile Error on FirstName"],
    correct: 1,
    explanation: "`init` properties can only be set during object initialization (in `{ }` block or constructor). After initialization, `p.Age = 31` is a compile error. `p.FirstName` has regular setter  can be changed after init. So 'Jane Doe' would print but p.Age=31 causes compile error.",
    whyWrong: ["FirstName has regular set  no error there.", "p.Age=31 is a compile error  init-only after construction.", "FirstName has regular setter, no error there.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Circle {\n    private double _radius;\n    public double Radius {\n        get => _radius;\n        set {\n            if(value <= 0) throw new ArgumentException(\"Must be positive\");\n            _radius = value;\n        }\n    }\n    public double Area => Math.PI * _radius * _radius;\n}\ntry {\n    var c = new Circle();\n    c.Radius = -5;\n} catch(ArgumentException e) {\n    Console.Write(\"Error: \" + e.Message);\n}",
    options: ["Error: Must be positive", "Area: 0", "Compile Error", "Runtime crash"],
    correct: 0,
    explanation: "Setter validates  negative value throws ArgumentException with 'Must be positive'. Caught by catch block which prints 'Error: Must be positive'. Properties allow validation logic on set  this is encapsulation.",
    whyWrong: ["Exception is thrown before Area can be computed.", "Valid property with throw in setter.", "Exception is caught gracefully.  ---  ## SECTION 11: STATIC MEMBERS & CONST/READONLY"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Config {\n    public const string Version = \"1.0\";\n    public static readonly string BuildDate;\n    static Config() { BuildDate = DateTime.Now.ToString(\"yyyy\"); }\n}\nConfig.BuildDate = \"2020\";\nConsole.Write(Config.Version);",
    options: ["1.0 then Compile Error on BuildDate assignment", "1.0", "Compile Error on Version", "Runtime Error"],
    correct: 0,
    explanation: "`const` = compile-time constant, cannot be changed ever. `static readonly` = set once, only in static constructor or declaration. Trying to assign `Config.BuildDate = '2020'` outside the class is a compile error. If that line weren't there, Version prints '1.0'.",
    whyWrong: ["The BuildDate assignment line causes compile error.", "Version is const  reading it is fine, can't write to it.", "It's a compile error, not runtime.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Counter {\n    private static int _count = 0;\n    public int Id { get; }\n    public Counter() { Id = ++_count; }\n    public static int TotalCreated => _count;\n}\nvar a = new Counter();\nvar b = new Counter();\nvar c = new Counter();\nConsole.Write($\"a:{a.Id} b:{b.Id} c:{c.Id} Total:{Counter.TotalCreated}\");",
    options: ["a:0 b:0 c:0 Total:3", "a:1 b:2 c:3 Total:3", "a:1 b:1 c:1 Total:1", "Compile Error"],
    correct: 1,
    explanation: "`_count` is static  shared across ALL instances. Each constructor call increments it and assigns to instance's Id. a gets Id=1, b gets Id=2, c gets Id=3. TotalCreated reads static _count = 3.",
    whyWrong: ["Id is set to ++_count in constructor  starts from 1.", "Each instance gets unique Id because _count increments each time.", "Valid static field and auto-property usage.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class MathHelper {\n    public const double PI = 3.14159;\n    public static double CircleArea(double r) => PI * r * r;\n}\nConsole.Write(MathHelper.CircleArea(5));",
    options: ["78.53975", "Compile Error  cannot use const in static method", "0", "Runtime Error"],
    correct: 0,
    explanation: "`const` can be used in static methods  it's even more accessible since it's essentially a compile-time literal. PI * 5 * 5 = 3.14159 * 25 = 78.53975.",
    whyWrong: ["const is perfectly usable in static methods.", "Calculation uses actual PI value.", "No errors  valid code.  ---  ## SECTION 12: EXCEPTION HANDLING  ADVANCED"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int result = 0;\ntry {\n    result = 10;\n    throw new Exception(\"test\");\n    result = 20;\n} catch(Exception) {\n    result += 5;\n} finally {\n    result += 1;\n}\nConsole.Write(result);",
    options: ["21", "16", "11", "Compile Error"],
    correct: 1,
    explanation: "result=10. Exception thrown  skips result=20. Catch: result += 5  result=15. Finally: result += 1  result=16. Note: `result = 20` causes unreachable code warning but doesn't prevent compilation.",
    whyWrong: ["result=20 line is never reached due to exception.", "Catch adds 5 (result=15), finally adds 1 (result=16).", "Unreachable code is a warning, not error.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "void M() {\n    try {\n        throw new ArgumentException(\"Arg\");\n    } catch(Exception e) {\n        Console.Write(\"Caught: \" + e.Message + \" \");\n        throw;  // re-throw\n    }\n}\ntry { M(); }\ncatch(Exception e) { Console.Write(\"Outer: \" + e.Message); }",
    options: ["Caught: Arg", "Caught: Arg Outer: Arg", "Outer: Arg", "Compile Error"],
    correct: 1,
    explanation: "Inside M: exception caught, prints 'Caught: Arg', then `throw` (bare throw) re-throws the SAME exception preserving original stack trace. Outer catch catches it  prints 'Outer: Arg'. Bare `throw` vs `throw e`: bare throw preserves stack trace, `throw e` resets it.",
    whyWrong: ["After re-throw, outer catch also runs.", "Inner catch runs first before re-throwing.", "Valid exception handling with re-throw.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "try {\n    try {\n        int[] arr = new int[3];\n        arr[10] = 5;\n    } finally {\n        Console.Write(\"Inner Finally \");\n    }\n} catch(IndexOutOfRangeException) {\n    Console.Write(\"Caught\");\n}",
    options: ["Caught", "Inner Finally Caught", "Inner Finally", "Compile Error"],
    correct: 1,
    explanation: "Exception occurs  before propagating, inner `finally` runs printing 'Inner Finally'. Exception then propagates to outer catch which catches IndexOutOfRangeException  prints 'Caught'. Finally ALWAYS runs before exception propagation.",
    whyWrong: ["Finally runs before catch in outer scope.", "Exception does get caught by outer catch.", "Valid nested try-finally-catch.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "static int Compute() {\n    try {\n        Console.Write(\"Try \");\n        return 1;\n    } catch {\n        Console.Write(\"Catch \");\n        return 2;\n    } finally {\n        Console.Write(\"Finally \");\n        // no return here\n    }\n}\nConsole.Write(Compute());",
    options: ["Try Finally 1", "Try 1", "Try Finally 1 Catch", "Compile Error"],
    correct: 0,
    explanation: "`return 1` in try sets return value to 1. Before actually returning, finally runs  'Finally '. Then function returns 1. If finally had a `return`, it would override the try's return value. Since finally here has no return, try's return value (1) is used.",
    whyWrong: ["Finally always runs  even with return in try.", "No exception  catch doesn't run.", "Valid code.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class CustomException : Exception {\n    public int Code { get; }\n    public CustomException(string msg, int code) : base(msg) { Code = code; }\n}\ntry {\n    throw new CustomException(\"Not Found\", 404);\n} catch(CustomException ex) when(ex.Code == 404) {\n    Console.Write(\"404: \" + ex.Message);\n} catch(CustomException ex) {\n    Console.Write(\"Other: \" + ex.Message);\n}",
    options: ["Other: Not Found", "404: Not Found", "Compile Error", "Both catch blocks run"],
    correct: 1,
    explanation: "Exception filters (`when`) allow conditional catching. First catch has `when(ex.Code == 404)`  since Code is 404, condition is true  this catch handles it. Second catch is never reached. Exception filters are evaluated BEFORE the catch block is entered.",
    whyWrong: ["First catch matches because Code==404.", "`when` filter is valid C# 6+ syntax.", "Only ONE catch block handles an exception.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "void ProcessList(List<int> list) {\n    if(list == null) throw new ArgumentNullException(nameof(list));\n    if(list.Count == 0) throw new ArgumentException(\"List is empty\", nameof(list));\n    Console.Write(list[0]);\n}\ntry { ProcessList(null); }\ncatch(ArgumentNullException e) { Console.Write(\"Null: \" + e.ParamName); }\ncatch(ArgumentException e) { Console.Write(\"Empty: \" + e.ParamName); }",
    options: ["Empty: list", "Null: list", "Compile Error", "Runtime crash"],
    correct: 1,
    explanation: "`list` is null  throws ArgumentNullException (not ArgumentException). ArgumentNullException is a subclass of ArgumentException  but more specific catch comes first. `e.ParamName` = 'list' (from nameof(list)). Always catch more specific exceptions first.",
    whyWrong: ["null list throws ArgumentNullException, not ArgumentException.", "Valid exception hierarchy usage.", "Exception is properly caught.  ---  ## SECTION 13: COLLECTIONS  ADVANCED"],
    tip: ""
  },
  {
    question: "Output?",
    code: "List<int> list = new(){1,2,3,4,5};\nforeach(var item in list) {\n    if(item == 3) list.Remove(item);\n}\nConsole.Write(string.Join(\",\", list));",
    options: ["1,2,4,5", "InvalidOperationException", "1,2,3,4,5", "Compile Error"],
    correct: 1,
    explanation: "You CANNOT modify a collection while iterating over it with foreach. `list.Remove(item)` during foreach throws `InvalidOperationException: Collection was modified; enumeration operation may not execute.` Correct fix: iterate over a copy or use `list.RemoveAll(x => x == 3)`.",
    whyWrong: ["Exception thrown before we see any output.", "Remove is attempted inside foreach.", "Compiles fine  runtime exception.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var dict = new Dictionary<string,int>(StringComparer.OrdinalIgnoreCase);\ndict[\"Hello\"] = 1;\ndict[\"HELLO\"] = 2;\ndict[\"hello\"] = 3;\nConsole.Write(dict.Count + \" \" + dict[\"hElLo\"]);",
    options: ["3 1", "1 3", "3 3", "Compile Error"],
    correct: 1,
    explanation: "`StringComparer.OrdinalIgnoreCase` makes dictionary case-insensitive for keys. 'Hello', 'HELLO', 'hello' are treated as the SAME key. Each assignment overwrites the previous. Count = 1. dict['hElLo']  same key  value 3 (last assigned).",
    whyWrong: ["All three are same key (case-insensitive), so Count=1.", "Count is 1, not 3.", "Valid StringComparer usage.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var stack = new Stack<int>();\nstack.Push(1); stack.Push(2); stack.Push(3);\nvar arr = stack.ToArray();\nConsole.Write(string.Join(\",\", arr));",
    options: ["1,2,3", "3,2,1", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "`Stack.ToArray()` returns elements in LIFO order  top of stack first. 3 was pushed last (top), so arr = {3,2,1}. Stack is Last-In-First-Out.",
    whyWrong: ["ToArray on Stack returns top-first, not insertion order.", "Valid Stack operations.", "No error.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var hs = new HashSet<string>(StringComparer.OrdinalIgnoreCase);\nhs.Add(\"apple\");\nhs.Add(\"Apple\");\nhs.Add(\"APPLE\");\nConsole.Write(hs.Count);\nbool found = hs.Contains(\"aPpLe\");\nConsole.Write(\" \" + found);",
    options: ["3 True", "1 True", "1 False", "3 False"],
    correct: 1,
    explanation: "Case-insensitive comparer means 'apple', 'Apple', 'APPLE' are all same element. HashSet rejects duplicates  Count = 1. Contains('aPpLe') with same comparer  matches the single element  true.",
    whyWrong: ["Case-insensitive comparer deduplicates  only 1 element.", "Contains uses same comparer  finds the element.", "1 element, and Contains returns true.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var queue = new Queue<string>();\nqueue.Enqueue(\"First\");\nqueue.Enqueue(\"Second\");\nqueue.Enqueue(\"Third\");\nConsole.Write(queue.Dequeue() + \" \");\nConsole.Write(queue.Peek() + \" \");\nConsole.Write(queue.Count);",
    options: ["First First 3", "First Second 2", "Third First 2", "Compile Error"],
    correct: 1,
    explanation: "Queue is FIFO. Dequeue removes and returns 'First' (first in). Peek returns front without removing  'Second' (next in line). Count = 2 (Third and Second remain). Dequeue removes, Peek only looks.",
    whyWrong: ["Dequeue removes 'First'  Count becomes 2.", "Queue is FIFO  first item is 'First', not 'Third'.", "Valid Queue operations.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = new List<int>{1,2,3,4,5,6,7,8,9,10};\nlist.RemoveAll(x => x % 3 == 0);\nConsole.Write(list.Count + \" \" + string.Join(\",\", list));",
    options: ["10 1,2,3,4,5,6,7,8,9,10", "7 1,2,4,5,7,8,10", "3 3,6,9", "Compile Error"],
    correct: 1,
    explanation: "RemoveAll removes elements where predicate is true. Multiples of 3: 3,6,9  3 items removed. Remaining: 1,2,4,5,7,8,10  Count=7.",
    whyWrong: ["RemoveAll modifies the list.", "RemoveAll removes matching items, not keeps them.", "Valid RemoveAll usage.  ---"],
    tip: ""
  }
];

const patternBatch8 = [
  {
    question: "Output?",
    code: "var dict = new Dictionary<int,string>{{1,\"a\"},{2,\"b\"},{3,\"c\"}};\nforeach(var kv in dict) {\n    Console.Write(kv.Key + \":\" + kv.Value + \" \");\n}",
    options: ["Always 1:a 2:b 3:c", "Random order", "Compile Error", "Runtime Error"],
    correct: 0,
    explanation: "Dictionary does NOT guarantee order officially, but in practice with .NET Core/.NET 5+, small integer-keyed dictionaries maintain insertion order. However, the CORRECT answer for exam purposes: Dictionary does not guarantee order. For exams, b might be the 'textbook' answer. Use SortedDictionary for",
    whyWrong: ["Valid syntax.", "No errors.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "SortedList<int,string> sl = new SortedList<int,string>();\nsl.Add(3,\"C\"); sl.Add(1,\"A\"); sl.Add(2,\"B\");\nConsole.Write(sl.Keys[0] + \":\" + sl.Values[0]);\nConsole.Write(\" \" + sl.IndexOfKey(2));",
    options: ["3:C 2", "1:A 1", "1:A 2", "Compile Error"],
    correct: 1,
    explanation: "SortedList maintains keys in sorted (ascending) order. After adding, sorted order is: 1'A', 2'B', 3'C'. Keys[0]=1, Values[0]='A'. `IndexOfKey(2)` returns the index of key 2 in sorted list = index 1 (0-indexed).",
    whyWrong: ["SortedList sorts by key  key 1 comes first.", "IndexOfKey(2) returns 1 (second position, 0-indexed).", "Valid SortedList operations.  ---  ## SECTION 14: DELEGATES & LAMBDA  ADVANCED"],
    tip: ""
  },
  {
    question: "Output?",
    code: "Func<int, Func<int, int>> multiply = x => y => x * y;\nvar triple = multiply(3);\nvar quintuple = multiply(5);\nConsole.Write(triple(4) + \" \" + quintuple(3));",
    options: ["7 8", "12 15", "Compile Error", "12 3"],
    correct: 1,
    explanation: "This is currying. `multiply(3)` returns a function `y => 3 * y`. Stored as `triple`. `multiply(5)` returns `y => 5 * y`. `triple(4)` = 3*4=12. `quintuple(3)` = 5*3=15. Closures capture the `x` value.",
    whyWrong: ["These are multiplications, not additions.", "Valid higher-order function / currying syntax.", "quintuple(3) = 5*3 = 15.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var actions = new List<Action>();\nfor(int i = 0; i < 5; i++) {\n    int captured = i;\n    actions.Add(() => Console.Write(captured + \" \"));\n}\nactions.ForEach(a => a());",
    options: ["4 4 4 4 4", "0 1 2 3 4", "0 0 0 0 0", "Compile Error"],
    correct: 1,
    explanation: "`int captured = i` creates a new variable each iteration. Each lambda captures its OWN `captured` copy with the current value of `i`. So each lambda has 0,1,2,3,4 respectively. Compare to NOT using captured  all would capture same `i` variable.",
    whyWrong: ["Each iteration creates new `captured` variable  independent copies.", "captured starts at 0 only for first iteration.", "Valid closure with loop variable copy.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "Predicate<string> isLong = s => s.Length > 5;\nFunc<string,bool> isUpper = s => s == s.ToUpper();\n\nvar words = new[]{\"hello\",\"WORLD\",\"hi\",\"EXCELLENT\"};\nvar result = words.Where(w => isLong(w) && isUpper(w)).ToList();\nConsole.Write(result.Count + \" \" + result[0]);",
    options: ["1 WORLD", "2 WORLD", "1 EXCELLENT", "Compile Error"],
    correct: 2,
    explanation: "Filter: isLong (length > 5) AND isUpper (all uppercase). 'hello'  long no, upper no. 'WORLD'  length=5, NOT > 5, fails isLong. 'hi'  short, no. 'EXCELLENT'  length=9>5, all uppercase  passes both. Only 1 result: 'EXCELLENT'.",
    whyWrong: ["'WORLD' has length 5, not > 5  fails isLong.", "Only 'EXCELLENT' passes both conditions.", "Predicate<T> is compatible with Func<T,bool> in LINQ.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "delegate void Notify(string message);\nclass EventSource {\n    public event Notify OnNotify;\n    public void Trigger(string msg) => OnNotify?.Invoke(msg);\n}\nvar src = new EventSource();\nsrc.OnNotify += msg => Console.Write(\"Handler1: \" + msg + \" \");\nsrc.OnNotify += msg => Console.Write(\"Handler2: \" + msg);\nsrc.Trigger(\"Alert\");",
    options: ["Handler2: Alert", "Handler1: Alert Handler2: Alert", "Handler1: Alert", "Compile Error"],
    correct: 1,
    explanation: "Events support multicast  multiple subscribers. `+=` adds handlers to invocation list. When Triggered, ALL handlers are called in subscription order. Both handlers execute with the same message.",
    whyWrong: ["Both handlers are subscribed  both run.", "Handler2 also runs after Handler1.", "Valid event definition and subscription.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "Func<int,int> square = x => x * x;\nFunc<int,int> addOne = x => x + 1;\nFunc<int,int> squareThenAdd = x => addOne(square(x));\nFunc<int,int> addThenSquare = x => square(addOne(x));\n\nConsole.Write(squareThenAdd(4) + \" \" + addThenSquare(4));",
    options: ["17 25", "25 17", "20 20", "Compile Error"],
    correct: 0,
    explanation: "`squareThenAdd(4)`: square(4)=16, addOne(16)=17. `addThenSquare(4)`: addOne(4)=5, square(5)=25. Function composition  order matters: f(g(x))  g(f(x)) in general.",
    whyWrong: ["squareThenAdd applies square first, then add.", "Results differ due to different operation order.", "Valid higher-order function composition.  ---  ## SECTION 15: LINQ  COMPLEX SCENARIOS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var nums = new[]{1,2,3,4,5,6,7,8,9,10};\nvar result = nums\n    .Where(n => n % 2 == 0)\n    .Select(n => new { Num = n, Square = n*n })\n    .Where(x => x.Square > 20)\n    .Select(x => x.Num);\nConsole.Write(string.Join(\",\", result));",
    options: ["4,6,8,10", "6,8,10", "2,4,6,8,10", "Compile Error"],
    correct: 1,
    explanation: "Even numbers: 2,4,6,8,10. With squares: (2,4),(4,16),(6,36),(8,64),(10,100). Where square>20: 4's square is 16 (not >20, excluded), 636, 864, 10100  {6,8,10}. Select back to Num: 6,8,10.",
    whyWrong: ["4's square is 16 which is NOT > 20.", "First filter keeps only evens; second filter removes 2 and 4.", "Anonymous types in LINQ are valid.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var students = new[] {\n    new{Name=\"Alice\", Grade=85},\n    new{Name=\"Bob\", Grade=72},\n    new{Name=\"Carol\", Grade=91},\n    new{Name=\"Dave\", Grade=85},\n    new{Name=\"Eve\", Grade=68}\n};\nvar result = students\n    .GroupBy(s => s.Grade)\n    .Where(g => g.Count() > 1)\n    .SelectMany(g => g)\n    .Select(s => s.Name);\nConsole.Write(string.Join(\",\", result));",
    options: ["Alice,Dave", "Alice,Bob,Carol,Dave,Eve", "Carol", "Compile Error"],
    correct: 0,
    explanation: "Group by grade: 85{Alice,Dave}, 72{Bob}, 91{Carol}, 68{Eve}. Where count>1: only grade 85 group. SelectMany flattens that group  Alice, Dave. Select names  'Alice,Dave'.",
    whyWrong: ["Only grade 85 has more than 1 student.", "Carol has unique grade 91  group count is 1.", "Valid LINQ chaining.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = new List<int>{1,2,3,4,5};\nbool anyBig = list.Any(x => x > 10);\nbool allPositive = list.All(x => x > 0);\nbool noneNeg = !list.Any(x => x < 0);\nConsole.Write(anyBig + \" \" + allPositive + \" \" + noneNeg);",
    options: ["True True True", "False True True", "False True False", "Compile Error"],
    correct: 1,
    explanation: "`Any(x > 10)`: no element > 10  false. `All(x > 0)`: all 1,2,3,4,5 are positive  true. `Any(x < 0)`: no negatives  false, `!false` = true. Three useful predicates: Any=exists at least one, All=every element matches.",
    whyWrong: ["anyBig is false  no element exceeds 10.", "noneNeg is true  there are no negatives.", "Valid LINQ predicates.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var data = Enumerable.Range(1, 10);\nvar result = data.TakeWhile(x => x < 5).Sum();\nConsole.Write(result);\nvar result2 = data.SkipWhile(x => x < 5).Sum();\nConsole.Write(\" \" + result2);",
    options: ["10 45", "10 50", "10 45", "Compile Error"],
    correct: 2,
    explanation: "TakeWhile(x<5): takes 1,2,3,4 (stops when 5 is reached). Sum=10. SkipWhile(x<5): skips 1,2,3,4, then takes 5,6,7,8,9,10. Sum=5+6+7+8+9+10=45.",
    whyWrong: ["SkipWhile skips first 4 elements, sum of rest is 45.", "SkipWhile sum is 45 not 50  5 through 10 = 45.", "Valid LINQ methods.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var people = new[]{\n    new{Name=\"Alice\", City=\"NYC\"},\n    new{Name=\"Bob\", City=\"LA\"},\n    new{Name=\"Carol\", City=\"NYC\"},\n    new{Name=\"Dave\", City=\"Chicago\"}\n};\nvar grouped = people\n    .GroupBy(p => p.City)\n    .Select(g => $\"{g.Key}:{g.Count()}\")\n    .OrderBy(s => s);\nConsole.Write(string.Join(\", \", grouped));",
    options: ["NYC:2, LA:1, Chicago:1", "Chicago:1, LA:1, NYC:2", "Compile Error", "NYC:2, Chicago:1, LA:1"],
    correct: 1,
    explanation: "GroupBy city: NYC2, LA1, Chicago1. Select formatted strings. OrderBy alphabetically: Chicago < LA < NYC  'Chicago:1, LA:1, NYC:2'.",
    whyWrong: ["OrderBy sorts alphabetically, not by insertion order.", "Valid LINQ with string interpolation.", "Alphabetical order: C < L < N.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] a = {1,2,3};\nint[] b = {4,5,6};\nvar zipped = a.Zip(b, (x,y) => x + y);\nConsole.Write(string.Join(\",\", zipped));",
    options: ["1,2,3,4,5,6", "5,7,9", "4,10,18", "Compile Error"],
    correct: 1,
    explanation: "`Zip` pairs elements from two sequences by position and applies selector: (1,4)5, (2,5)7, (3,6)9. Like a zipper  combines element-by-element.",
    whyWrong: ["Zip doesn't concatenate  it pairs and transforms.", "Selector is addition not multiplication: 1+4=5, not 1*4=4.", "Valid Zip usage.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var nums = new[]{5,3,8,1,9,2,7};\nvar top3 = nums.OrderByDescending(x => x)\n               .Take(3)\n               .OrderBy(x => x)\n               .ToList();\nConsole.Write(string.Join(\",\", top3));",
    options: ["9,8,7", "7,8,9", "5,8,9", "Compile Error"],
    correct: 1,
    explanation: "OrderByDescending: 9,8,7,5,3,2,1. Take(3): 9,8,7. OrderBy ascending: 7,8,9. Double sort  first to find top N, then sort those N results.",
    whyWrong: ["Final OrderBy sorts ascending  7,8,9.", "Top 3 descending are 9,8,7  not 5.", "Valid chained LINQ.  ---  ## SECTION 16: GENERICS  ADVANCED"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Repository<T> where T : class {\n    private List<T> _items = new();\n    public void Add(T item) { if(item != null) _items.Add(item); }\n    public IEnumerable<T> GetAll() => _items.AsReadOnly();\n    public int Count => _items.Count;\n}\nvar repo = new Repository<string>();\nrepo.Add(\"Hello\");\nrepo.Add(null);\nrepo.Add(\"World\");\nConsole.Write(repo.Count);",
    options: ["3", "2", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "`where T : class` allows null check. Add checks `if(item != null)`  null is rejected. 'Hello' added, null rejected, 'World' added. Count = 2.",
    whyWrong: ["null item is rejected by the null check.", "where T : class is valid constraint.", "Null check prevents any error.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "T Identity<T>(T x) => x;\nstring s = Identity(\"Hello\");\nint n = Identity(42);\ndouble d = Identity(3.14);\nConsole.Write(s + \" \" + n + \" \" + d);",
    options: ["Compile Error  cannot infer type", "Hello 42 3.14", "Hello 42 3", "Runtime Error"],
    correct: 1,
    explanation: "C# compiler infers type parameter T from argument type. `Identity('Hello')`  T=string. `Identity(42)`  T=int. `Identity(3.14)`  T=double. Type inference eliminates need to write `Identity<string>('Hello')`.",
    whyWrong: ["Type inference works here  T is inferred from argument.", "Identity returns exact value  3.14 not truncated to 3.", "Valid generic method.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "void PrintType<T>() => Console.Write(typeof(T).Name + \" \");\nPrintType<int>();\nPrintType<string>();\nPrintType<List<double>>();",
    options: ["int string List", "Int32 String List`1", "Compile Error", "int String List<Double>"],
    correct: 1,
    explanation: "`typeof(T).Name` returns runtime type name. int  'Int32', string  'String', List<double>  'List`1' (generic type with 1 type parameter, backtick notation). For full name with type args, use `typeof(T).FullName`.",
    whyWrong: ["C# aliases (int, string) map to Int32, String in reflection.", "Valid generic method with typeof.", ".Name uses backtick notation for generics, not angle brackets.  ---  ## SECTION 17: ASYNC/AWAIT  ADVANCED"],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task<int> SlowAdd(int a, int b) {\n    await Task.Delay(100);\n    return a + b;\n}\nasync Task Main() {\n    var t1 = SlowAdd(1, 2);\n    var t2 = SlowAdd(3, 4);\n    int[] results = await Task.WhenAll(t1, t2);\n    Console.Write(results[0] + \" \" + results[1]);\n}",
    options: ["3 7", "7 3", "Compile Error", "Deadlock"],
    correct: 0,
    explanation: "Both tasks START concurrently (before any await). `Task.WhenAll` awaits BOTH to complete. Results array corresponds to task order: results[0]=t1's result=3, results[1]=t2's result=7. Concurrent execution, ordered results.",
    whyWrong: ["Results array preserves task order, not completion order.", "Valid async pattern.", "WhenAll properly awaits tasks  no deadlock.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task M() {\n    Console.Write(\"1 \");\n    await Task.Delay(0);\n    Console.Write(\"2 \");\n}\nConsole.Write(\"Start \");\nvar t = M();\nConsole.Write(\"3 \");\nawait t;\nConsole.Write(\"End\");",
    options: ["Start 1 2 3 End", "Start 1 3 2 End", "Start 3 1 2 End", "Non-deterministic"],
    correct: 1,
    explanation: "'Start' prints. `M()` starts executing synchronously until first await  prints '1', then hits `await Task.Delay(0)` which yields. Control returns to caller which prints '3'. Then M resumes and prints '2'. Then 'End'. `await Task.Delay(0)` yields even if delay is 0.",
    whyWrong: ["'2' prints after '3' because M yields at its await.", "M starts executing immediately when called, printing '1' before '3'.", "This is deterministic  single-threaded async in console app.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task<string> FetchAsync() {\n    throw new HttpRequestException(\"Network Error\");\n    return \"data\";\n}\ntry {\n    string result = await FetchAsync();\n    Console.Write(result);\n} catch(HttpRequestException e) {\n    Console.Write(\"Error: \" + e.Message);\n}",
    options: ["data", "Error: Network Error", "Compile Error  unreachable return", "Unobserved exception crash"],
    correct: 1,
    explanation: "Exception thrown in async method is captured in the returned Task. When `await` is used, exceptions are re-thrown at the await point and caught by the surrounding try-catch. `return 'data'` is unreachable but only a warning, not error.",
    whyWrong: ["Exception thrown before return  never returns 'data'.", "Unreachable code is a WARNING, not compile error.", "`await` properly observes and re-throws the exception.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task DoWork() {\n    await Task.Run(() => {\n        Console.Write(\"Worker \");\n        Thread.Sleep(100);\n    });\n    Console.Write(\"Done\");\n}\nawait DoWork();\nConsole.Write(\" Main\");",
    options: ["Worker Done Main", "Worker Main Done", "Done Worker Main", "Non-deterministic"],
    correct: 0,
    explanation: "`await Task.Run(...)` runs lambda on thread pool and awaits completion. After worker thread finishes, 'Done' prints. Then 'Main' prints. `await` ensures sequential execution after the awaited task.",
    whyWrong: ["await ensures 'Done' prints before returning to Main.", "Worker runs inside DoWork before Done.", "await makes this deterministic.  ---  ## SECTION 18: THREADING & CONCURRENCY"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int shared = 0;\nobject lockObj = new object();\nvar threads = Enumerable.Range(0, 10)\n    .Select(_ => new Thread(() => {\n        for(int i = 0; i < 1000; i++) {\n            lock(lockObj) { shared++; }\n        }\n    })).ToList();\nthreads.ForEach(t => t.Start());\nthreads.ForEach(t => t.Join());\nConsole.Write(shared);",
    options: ["Less than 10000 sometimes", "10000 always", "Compile Error", "Deadlock"],
    correct: 1,
    explanation: "`lock(lockObj)` provides mutual exclusion  only one thread increments at a time. 10 threads  1000 increments each = exactly 10000. Join waits for all threads to finish before printing. Proper synchronization gives deterministic result.",
    whyWrong: ["Lock prevents race conditions  result is always exactly 10000.", "Valid threading code.", "Only one lock object, always acquired and released properly  no circular dependency.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var results = new System.Collections.Concurrent.ConcurrentBag<int>();\nParallel.For(0, 100, i => results.Add(i));\nConsole.Write(results.Count);",
    options: ["Less than 100 sometimes", "100", "Compile Error", "Race condition"],
    correct: 1,
    explanation: "`ConcurrentBag<T>` is thread-safe  concurrent additions are safe. `Parallel.For` runs iterations in parallel. Count = 100 always because ConcurrentBag handles concurrent adds correctly.",
    whyWrong: ["ConcurrentBag is thread-safe  no items lost.", "Valid concurrent collection usage.", "ConcurrentBag eliminates race conditions for add operations.  ---  ## SECTION 19: NULLABLE TYPES & NULL HANDLING"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int? a = 5;\nint? b = null;\nint? c = a + b;\nint? d = a ?? 0 + b ?? 0;\nConsole.Write(c + \" \" + d);",
    options: ["5 5", "null 5", "5 null", "Compile Error"],
    correct: 1,
    explanation: "`a + b` = 5 + null = null (nullable arithmetic: null propagates). `a ?? 0 + b ?? 0`: operator precedence! `??` has lower precedence than `+`. This parses as `a ?? (0 + b) ?? 0` = `a ?? (null) ?? 0` = 5 (a is not null). So d=5. c=null prints blank or ''.",
    whyWrong: ["c = 5 + null = null, not 5.", "d = 5 (a is not null, ?? returns a).", "Valid nullable arithmetic.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string name = null;\nint length = name?.Length ?? -1;\nstring upper = name?.ToUpper() ?? \"NONE\";\nstring first = name?[0].ToString() ?? \"?\";\nConsole.Write(length + \" \" + upper + \" \" + first);",
    options: ["0 NONE ?", "-1 NONE ?", "Compile Error", "NullReferenceException"],
    correct: 1,
    explanation: "`name?.Length` = null (name is null)  `?? -1` = -1. `name?.ToUpper()` = null  `?? 'NONE'` = 'NONE'. `name?[0]` = null  `?? '?'` = '?'. Null-conditional chain safely short-circuits.",
    whyWrong: ["name is null  Length is null, not 0.", "Valid null-conditional syntax.", "`?.` prevents NullReferenceException.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "List<string> names = null;\nvar result = names?.Where(n => n.Length > 3)?.ToList() ?? new List<string>();\nConsole.Write(result.Count);",
    options: ["NullReferenceException", "0", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "`names?.Where(...)`  names is null  returns null. `null?.ToList()`  null  returns null. `null ?? new List<string>()`  null  returns empty list. Count=0. Chained null-conditionals allow safe navigation of potentially null chains.",
    whyWrong: ["Chained `?.` prevents exception.", "Valid chained null-conditional.", "No exception  null handled at each step.  ---  ## SECTION 20: PATTERN MATCHING  MODERN C#"],
    tip: ""
  },
  {
    question: "Output?",
    code: "object[] items = { 42, \"hello\", 3.14, true, null };\nforeach(var item in items) {\n    string desc = item switch {\n        int n when n > 10 => $\"Big int: {n}\",\n        int n => $\"Small int: {n}\",\n        string s => $\"String: {s}\",\n        double d => $\"Double: {d}\",\n        bool b => $\"Bool: {b}\",\n        null => \"Null\",\n        _ => \"Unknown\"\n    };\n    Console.WriteLine(desc);\n}",
    options: ["Compile Error", "Big int: 42 / String: hello / Double: 3.14 / Bool: True / Null", "Unknown for all", "Runtime Error"],
    correct: 1,
    explanation: "Switch expression with pattern matching. 42: int, n>10  'Big int: 42'. 'hello': string  'String: hello'. 3.14: double  'Double: 3.14'. true: bool  'Bool: True'. null: null pattern  'Null'. Each arm checked in order.",
    whyWrong: ["Switch expressions with when guards are valid C# 8+.", "Each type matches its specific pattern.", "All patterns safely handled.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "record Point(int X, int Y);\nrecord Point3D(int X, int Y, int Z) : Point(X, Y);\n\nobject p = new Point3D(1, 2, 3);\nstring result = p switch {\n    Point3D(var x, var y, var z) => $\"3D:{x},{y},{z}\",\n    Point(var x, var y) => $\"2D:{x},{y}\",\n    _ => \"Other\"\n};\nConsole.Write(result);",
    options: ["2D:1,2", "3D:1,2,3", "Other", "Compile Error"],
    correct: 1,
    explanation: "Switch checks patterns in ORDER. Point3D pattern comes first and matches (p IS a Point3D). Deconstructs to x=1,y=2,z=3. Returns '3D:1,2,3'. Even though Point3D is also a Point, the more specific pattern is checked first.",
    whyWrong: ["Point3D pattern is listed first  matched before Point.", "p matches Point3D pattern.", "Record deconstruction in switch is valid C# 9+.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var (x, y, z) = (1, 2, 3);\nConsole.Write(x + \" \" + y + \" \" + z);\n(x, y) = (y, x);\nConsole.Write(\" \" + x + \" \" + y);",
    options: ["1 2 3 1 2", "1 2 3 2 1", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Tuple deconstruction: x=1,y=2,z=3. Then `(x,y) = (y,x)` swaps x and y in ONE statement. No temp variable needed  right side evaluated first: (2,1), then assigned. x=2, y=1. Elegant swap using tuples.",
    whyWrong: ["Swap successfully exchanges x and y.", "Tuple deconstruction and swap are valid C# 7+.", "No errors.  ---  ## SECTION 21: RECORDS, STRUCTS, VALUE SEMANTICS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "record Person(string Name, int Age);\nvar p1 = new Person(\"Alice\", 30);\nvar p2 = new Person(\"Alice\", 30);\nvar p3 = p1 with { Age = 31 };\n\nConsole.Write(p1 == p2);\nConsole.Write(\" \");\nConsole.Write(p1 == p3);\nConsole.Write(\" \");\nConsole.Write(object.ReferenceEquals(p1, p2));",
    options: ["True True False", "True False False", "False False False", "Compile Error"],
    correct: 1,
    explanation: "Records use VALUE equality by default. p1==p2: same Name and Age  true. p1==p3: different Age (30 vs 31)  false. ReferenceEquals: p1 and p2 are different objects (different references)  false. Records give value semantics with reference type performance.",
    whyWrong: ["p1==p3 is false because Age differs.", "p1==p2 is true  record value equality.", "Record equality is built-in.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "struct Point {\n    public int X, Y;\n    public Point(int x, int y) { X=x; Y=y; }\n    public void Move(int dx, int dy) { X+=dx; Y+=dy; }\n}\nPoint p1 = new Point(1,1);\nPoint p2 = p1;\np2.Move(5,5);\nConsole.Write($\"p1:{p1.X},{p1.Y} p2:{p2.X},{p2.Y}\");",
    options: ["p1:6,6 p2:6,6", "p1:1,1 p2:6,6", "p1:1,1 p2:1,1", "Compile Error"],
    correct: 1,
    explanation: "struct is VALUE TYPE. `p2 = p1` creates a COPY. p2.Move modifies p2's own X,Y  doesn't affect p1. Contrast with class: class assignment copies reference, struct copies value.",
    whyWrong: ["Structs are copied  p1 is unaffected by p2.Move.", "p2.Move does change p2's values.", "Valid struct with mutable fields.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "readonly struct Immutable {\n    public int X { get; }\n    public int Y { get; }\n    public Immutable(int x, int y) { X=x; Y=y; }\n    public Immutable Translate(int dx, int dy) => new Immutable(X+dx, Y+dy);\n}\nvar p = new Immutable(1,2);\nvar q = p.Translate(3,4);\nConsole.Write($\"{p.X},{p.Y} {q.X},{q.Y}\");",
    options: ["4,6 4,6", "1,2 4,6", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "`readonly struct` = immutable value type. Translate doesn't modify `p`  it returns a NEW Immutable. p stays (1,2), q is (1+3, 2+4) = (4,6). Immutable structs are defensive copies  safe for concurrent use.",
    whyWrong: ["p is immutable  Translate returns new instance.", "readonly struct with get-only properties is valid.", "No errors.  ---  ## SECTION 22: ITERATORS & YIELD"],
    tip: ""
  },
  {
    question: "Output?",
    code: "IEnumerable<int> Generate() {\n    Console.Write(\"Start \");\n    yield return 1;\n    Console.Write(\"Middle \");\n    yield return 2;\n    Console.Write(\"End \");\n    yield return 3;\n}\nConsole.Write(\"Before \");\nvar gen = Generate();\nConsole.Write(\"Created \");\nforeach(var n in gen) Console.Write(n + \" \");\nConsole.Write(\"Done\");",
    options: ["Before Start 1 Middle 2 End 3 Done", "Before Created Start 1 Middle 2 End 3 Done", "Before Start Created 1 Middle 2 End 3 Done", "Compile Error"],
    correct: 1,
    explanation: "Generator body does NOT run when called  runs lazily. 'Before' prints. `Generate()` returns IEnumerable immediately, doesn't execute body  'Created' prints. foreach begins: first MoveNext()  runs body until yield return 1  'Start 1'. Second:  'Middle 2'. Third:  'End 3'. Then 'Done'.",
    whyWrong: ["'Created' prints before foreach starts the generator body.", "Generator body starts only when iteration begins (foreach).", "yield return is valid iterator syntax.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "IEnumerable<int> Fibonacci() {\n    int a=0, b=1;\n    while(true) {\n        yield return a;\n        (a,b) = (b, a+b);\n    }\n}\nvar fibs = Fibonacci().Take(7).ToList();\nConsole.Write(string.Join(\",\", fibs));",
    options: ["1,1,2,3,5,8,13", "0,1,1,2,3,5,8", "Infinite loop", "Compile Error"],
    correct: 1,
    explanation: "Fibonacci starting from 0,1: 0,1,1,2,3,5,8. Take(7) stops after 7 elements  infinite generator safely limited. Tuple swap `(a,b)=(b,a+b)` is elegant update.",
    whyWrong: ["Fibonacci starts at 0, not 1.", "Take(7) stops the infinite generator after 7 elements.", "Infinite generators with yield are valid  just need Take or similar to stop.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "IEnumerable<int> GetEvens(IEnumerable<int> source) {\n    foreach(var n in source) {\n        if(n % 2 == 0) yield return n;\n    }\n}\nvar nums = new List<int>{1,2,3,4,5,6};\nvar evens = GetEvens(nums);\nnums.Add(8);\nConsole.Write(string.Join(\",\", evens));",
    options: ["2,4,6", "2,4,6,8", "Compile Error", "InvalidOperationException"],
    correct: 1,
    explanation: "`evens` is a lazy iterator  NOT evaluated yet. `nums.Add(8)` modifies the list before iteration starts. When `string.Join` evaluates evens, it iterates the CURRENT state of nums (which includes 8). Unlike LINQ ToList(), lazy iterators use source at enumeration time.",
    whyWrong: ["8 is added before enumeration happens  it's included.", "Valid iterator.", "This is NOT modifying during enumeration  evens iterates fresh when joined.  ---  ## SECTION 23: OPERATOR OVERLOADING"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Money {\n    public decimal Amount { get; }\n    public string Currency { get; }\n    public Money(decimal amt, string cur) { Amount=amt; Currency=cur; }\n    public static Money operator+(Money a, Money b) {\n        if(a.Currency != b.Currency) throw new InvalidOperationException(\"Currency mismatch\");\n        return new Money(a.Amount + b.Amount, a.Currency);\n    }\n    public override string ToString() => $\"{Amount} {Currency}\";\n}\nvar m1 = new Money(10, \"USD\");\nvar m2 = new Money(20, \"USD\");\nvar m3 = new Money(5, \"EUR\");\nConsole.Write(m1 + m2);\ntry { Console.Write(m1 + m3); }\ncatch(InvalidOperationException e) { Console.Write(\" \" + e.Message); }",
    options: ["30 USD 15 USD", "30 USD Currency mismatch", "Compile Error", "Runtime crash"],
    correct: 1,
    explanation: "m1+m2: same currency  30 USD. m1+m3: different currencies  throws InvalidOperationException. Caught  prints 'Currency mismatch'. Operator overloading allows natural syntax with custom validation.",
    whyWrong: ["USD + EUR throws exception.", "Operator overloading is valid.", "Exception is caught gracefully.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Vector {\n    public double X, Y;\n    public Vector(double x, double y) { X=x; Y=y; }\n    public static Vector operator*(Vector v, double scalar) =>\n        new Vector(v.X * scalar, v.Y * scalar);\n    public static Vector operator*(double scalar, Vector v) => v * scalar;\n    public override string ToString() => $\"({X},{Y})\";\n}\nvar v = new Vector(2, 3);\nConsole.Write(v * 2);\nConsole.Write(\" \");\nConsole.Write(3 * v);",
    options: ["(4,6) (6,9)", "(4,6) Compile Error", "Compile Error", "(6,9) (4,6)"],
    correct: 0,
    explanation: "`v * 2` uses `operator*(Vector, double)`  (4,6). `3 * v` uses `operator*(double, Vector)`  delegates to `v * scalar`  (6,9). Commutativity requires defining BOTH overloads. Without the second overload, `3 * v` would fail.",
    whyWrong: ["Second overload enables `scalar * vector` syntax.", "Both overloads are defined.", "v*2=(4,6), 3*v=(6,9)  correct calculation.  ---  ## SECTION 24: GARBAGE COLLECTION & DISPOSE"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Resource : IDisposable {\n    private bool _disposed = false;\n    public string Name;\n    public Resource(string name) { Name=name; Console.Write($\"Created {name} \"); }\n    public void Dispose() {\n        if(!_disposed) {\n            Console.Write($\"Disposed {Name} \");\n            _disposed = true;\n            GC.SuppressFinalize(this);\n        }\n    }\n    ~Resource() { if(!_disposed) Console.Write($\"Finalized {Name} \"); }\n}\nusing(var r1 = new Resource(\"A\")) {\n    using(var r2 = new Resource(\"B\")) {\n        Console.Write(\"Using \");\n    }\n    Console.Write(\"After B \");\n}\nConsole.Write(\"Done\");",
    options: ["Created A Created B Using Disposed B After B Disposed A Done", "Created A Created B Using Disposed A Disposed B After B Done", "Created A Created B Disposed A Disposed B Using After B Done", "Compile Error"],
    correct: 0,
    explanation: "`using` calls Dispose at end of block in REVERSE order. r2 (B) is inner using  disposed first when inner block ends: 'Disposed B'. Then 'After B' prints. Then outer using ends  r1 (A) disposed: 'Disposed A'. Then 'Done'. LIFO disposal order.",
    whyWrong: ["B's using block ends first  B disposed before A.", "Dispose happens at END of using block, not before 'Using'.", "Valid using statement with IDisposable.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class MyClass {\n    public static int Count = 0;\n    public MyClass() { Count++; }\n    ~MyClass() { Count--; }\n}\nvoid CreateObjects() {\n    var x = new MyClass();\n    var y = new MyClass();\n}\nCreateObjects();\nGC.Collect();\nGC.WaitForPendingFinalizers();\nConsole.Write(MyClass.Count);",
    options: ["2", "0", "1", "Compile Error"],
    correct: 1,
    explanation: "CreateObjects creates 2 objects (Count=2). After method returns, x and y go out of scope  eligible for GC. `GC.Collect()` forces collection. `GC.WaitForPendingFinalizers()` waits for destructors to run. Each destructor decrements Count. Count = 2-2 = 0.",
    whyWrong: ["GC collects and finalizers run, decrementing Count.", "Both objects are collected.", "Valid GC interaction.  ---  ## SECTION 25: ADVANCED OOP PATTERNS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class Logger {\n    public void Log(string message) {\n        string formatted = Format(message);\n        Write(formatted);\n    }\n    protected abstract string Format(string message);\n    protected abstract void Write(string message);\n}\nclass ConsoleLogger : Logger {\n    protected override string Format(string m) => $\"[LOG] {m}\";\n    protected override void Write(string m) => Console.Write(m);\n}\nclass TimestampLogger : Logger {\n    protected override string Format(string m) => $\"[2024] {m}\";\n    protected override void Write(string m) => Console.Write(m);\n}\nLogger l = new TimestampLogger();\nl.Log(\"Hello\");",
    options: ["[LOG] Hello", "[2024] Hello", "Compile Error", "Hello"],
    correct: 1,
    explanation: "This is the Template Method Pattern. Base class defines algorithm skeleton (Log), subclasses implement steps (Format, Write). `l` is TimestampLogger at runtime  Format returns '[2024] Hello'  Write prints it. Virtual dispatch selects TimestampLogger's implementations.",
    whyWrong: ["l is TimestampLogger, not ConsoleLogger.", "All abstract members are implemented.", "Format adds prefix.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IObserver { void Update(string event); }\nclass EventBus {\n    List<IObserver> observers = new();\n    public void Subscribe(IObserver o) => observers.Add(o);\n    public void Publish(string evt) => observers.ForEach(o => o.Update(evt));\n}\nclass Logger : IObserver {\n    public void Update(string e) => Console.Write(\"Log:\" + e + \" \");\n}\nclass Mailer : IObserver {\n    public void Update(string e) => Console.Write(\"Mail:\" + e + \" \");\n}\nvar bus = new EventBus();\nbus.Subscribe(new Logger());\nbus.Subscribe(new Mailer());\nbus.Publish(\"OrderPlaced\");",
    options: ["Mail:OrderPlaced Log:OrderPlaced", "Log:OrderPlaced Mail:OrderPlaced", "Compile Error", "Only one observer notified"],
    correct: 1,
    explanation: "Observer pattern. Both observers subscribed. Publish calls Update on each in subscription order. Logger subscribed first  runs first. Mailer second. Output in subscription order.",
    whyWrong: ["Logger subscribed before Mailer.", "event is a keyword  but 'event' as method param name needs @event. Actually this would cause compile error  `string event` uses keyword `event` as parameter name.  **Correction:** This would actually be a compile error because `event` is a reserved keyword. The parameter should be named `evt` or `@e"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Decorator : IAnimal {\n    protected IAnimal _inner;\n    public Decorator(IAnimal inner) { _inner = inner; }\n    public virtual void Speak() { _inner.Speak(); }\n}\nclass LoudDecorator : Decorator {\n    public LoudDecorator(IAnimal a) : base(a) { }\n    public override void Speak() {\n        Console.Write(\"LOUD: \");\n        base.Speak();\n    }\n}\ninterface IAnimal { void Speak(); }\nclass Cat : IAnimal { public void Speak() => Console.Write(\"Meow\"); }\n\nIAnimal cat = new LoudDecorator(new Cat());\ncat.Speak();",
    options: ["Meow", "LOUD: Meow", "Compile Error", "LOUD: LOUD: Meow"],
    correct: 1,
    explanation: "Decorator pattern. LoudDecorator wraps Cat. cat.Speak()  LoudDecorator.Speak()  prints 'LOUD: '  calls base.Speak()  Decorator.Speak()  _inner.Speak()  Cat.Speak()  'Meow'. Result: 'LOUD: Meow'.",
    whyWrong: ["LoudDecorator intercepts and adds prefix.", "Valid decorator pattern.", "Decorator wraps Cat only once.  ---  ## SECTION 26: SQL  ADVANCED"],
    tip: ""
  },
  {
    question: "What does `OVER (PARTITION BY e.DeptID)` do?",
    code: "SELECT e.Name, d.DeptName,\n       AVG(e.Salary) OVER (PARTITION BY e.DeptID) as AvgDeptSalary\nFROM Employees e\nJOIN Departments d ON e.DeptID = d.DeptID;",
    options: ["Groups rows and removes them like GROUP BY", "Calculates AVG per department without reducing row count", "Filters rows where salary > average", "Syntax Error"],
    correct: 1,
    explanation: "Window functions with OVER don't collapse rows like GROUP BY. Each row retains its data AND gets the window calculation (avg per dept) added as a column. Every employee row shows their dept's average alongside their own data.",
    whyWrong: ["Window functions don't remove rows  GROUP BY does.", "OVER is for window calculation, not filtering.", "Valid window function syntax.  ---"],
    tip: ""
  },
  {
    question: "What does this return?",
    code: "SELECT Name FROM Employees\nWHERE Salary > ALL (SELECT Salary FROM Employees WHERE DeptID = 2);",
    options: ["Employees in dept 2", "Employees with salary greater than EVERY salary in dept 2", "Employees with salary greater than average of dept 2", "Error"],
    correct: 1,
    explanation: "`> ALL(subquery)` means greater than EVERY value in the subquery result. So only employees whose salary exceeds the MAXIMUM salary in dept 2 are returned. `> ALL` is equivalent to `> MAX(subquery)`.",
    whyWrong: ["Dept 2 employees might not exceed all of dept 2's salaries.", "ALL means every value, not average.", "Valid ALL subquery syntax.  ---"],
    tip: ""
  },
  {
    question: "What happens?",
    code: "CREATE TABLE Orders (\n    OrderID INT PRIMARY KEY,\n    CustomerID INT NOT NULL,\n    Amount DECIMAL(10,2) CHECK (Amount > 0),\n    Status VARCHAR(20) DEFAULT 'Pending'\n);\nINSERT INTO Orders(OrderID, CustomerID, Amount) VALUES (1, 100, -50);",
    options: ["Row inserted with Amount=-50", "CHECK constraint violation  insert fails", "Amount set to 0 by constraint", "Status defaults to 'Pending' but Amount stored as-is"],
    correct: 1,
    explanation: "CHECK constraint `Amount > 0` rejects negative values. INSERT with Amount=-50 violates the constraint  fails with constraint violation error. CHECK constraints enforce business rules at database level.",
    whyWrong: ["CHECK constraint prevents negative amount insertion.", "CHECK doesn't modify values  it rejects.", "Fails before Status default can even matter.  ---"],
    tip: ""
  },
  {
    question: "What does this query do?",
    code: "WITH RECURSIVE Hierarchy AS (\n    SELECT id, name, manager_id, 0 as level\n    FROM Employees WHERE manager_id IS NULL\n    UNION ALL\n    SELECT e.id, e.name, e.manager_id, h.level + 1\n    FROM Employees e\n    JOIN Hierarchy h ON e.manager_id = h.id\n)\nSELECT * FROM Hierarchy ORDER BY level;",
    options: ["Gets all employees sorted by name", "Builds organizational hierarchy tree starting from top-level managers", "Finds recursive duplicate employees", "Syntax Error in all databases"],
    correct: 1,
    explanation: "Recursive CTE: anchor (level=0, no manager) UNION ALL recursive part (employees whose manager is in hierarchy, incrementing level). Builds tree top-down. Level 0 = CEO/top, Level 1 = direct reports, etc.",
    whyWrong: ["Ordered by level (hierarchy depth), not name.", "No duplicate detection  hierarchical traversal.", "Valid in SQL Server, PostgreSQL, MySQL 8+ (not older MySQL).  ---"],
    tip: ""
  },
  {
    question: "If you move `SUM(Amount) > 1000` to WHERE clause instead of HAVING:",
    code: "SELECT CustomerID, SUM(Amount) as Total\nFROM Orders\nGROUP BY CustomerID\nHAVING SUM(Amount) > 1000\nORDER BY Total DESC;",
    options: ["Same result", "Compile/Syntax Error", "Returns more rows", "Returns fewer rows"],
    correct: 1,
    explanation: "WHERE cannot use aggregate functions like SUM(). WHERE filters INDIVIDUAL rows before grouping; HAVING filters GROUPS after aggregation. Using `WHERE SUM(Amount) > 1000` causes syntax/logical error. Rule: WHERE  before GROUP BY, HAVING  after GROUP BY.",
    whyWrong: ["WHERE can't use aggregates  different behavior.", "Error prevents any result.", "Error prevents any result.  ---"],
    tip: ""
  },
  {
    question: "Which index would help this query most?",
    code: "SELECT * FROM Products\nWHERE CategoryID IN (1,2,3)\nAND Price BETWEEN 10 AND 100\nAND Name LIKE 'A%'\nAND StockQuantity IS NOT NULL;",
    options: ["Index on StockQuantity", "Index on Name", "Composite index on (CategoryID, Price, Name)", "No index helps"],
    correct: 2,
    explanation: "Composite index on columns used in WHERE clause (in selectivity order) helps most. CategoryID (IN), Price (BETWEEN), Name (LIKE with prefix 'A%') can all use index. IS NOT NULL check is less selective. Index column order matters  most selective/filtered first.",
    whyWrong: ["IS NOT NULL check is least selective.", "Single column index helps less than composite.", "Proper indexing significantly improves query performance.  ---"],
    tip: ""
  },
  {
    question: "After execution (with error handled):",
    code: "BEGIN TRANSACTION;\nUPDATE Accounts SET Balance = Balance - 500 WHERE AccountID = 1;\nSAVE TRANSACTION sp1;\nUPDATE Accounts SET Balance = Balance + 500 WHERE AccountID = 2;\n-- Error occurs here\nROLLBACK TRANSACTION sp1;\nCOMMIT;",
    options: ["Both updates rolled back", "First update committed, second rolled back", "Both updates committed", "Neither update changes anything"],
    correct: 1,
    explanation: "SAVE TRANSACTION creates a savepoint. ROLLBACK to savepoint `sp1` only rolls back changes AFTER the savepoint  undoes the second UPDATE. First UPDATE (before sp1) is preserved. COMMIT then commits the first update. Savepoints enable partial rollbacks.",
    whyWrong: ["Only changes after savepoint are rolled back.", "Second update was rolled back.", "First update is committed.  ---  ## SECTION 27: ASP.NET CORE  ADVANCED"],
    tip: ""
  },
  {
    question: "What happens if `app.UseRouting()` is removed?",
    code: "public class Startup {\n    public void ConfigureServices(IServiceCollection services) {\n        services.AddControllers();\n        services.AddScoped<IUserService, UserService>();\n        services.AddSingleton<ICache, MemoryCache>();\n    }\n    public void Configure(IApplicationBuilder app) {\n        app.UseRouting();\n        app.UseAuthentication();\n        app.UseAuthorization();\n        app.UseEndpoints(e => e.MapControllers());\n    }\n}",
    options: ["Application works fine", "Routing doesn't work  endpoints can't be matched", "Compile Error", "Authentication fails"],
    correct: 1,
    explanation: "`UseRouting()` sets up route matching middleware. Without it, `UseEndpoints()` doesn't know which endpoint to map requests to. Middleware order matters: Routing  Auth  Authorization  Endpoints is the correct pipeline order.",
    whyWrong: ["Routing is required for endpoint matching.", "Not a compile error  runtime routing failure.", "Auth might fail too, but the root cause is routing.  ---"],
    tip: ""
  }
];

const patternBatch9 = [
  {
    question: "Request to `GET /api/products/123` hits:",
    code: "[ApiController]\n[Route(\"api/[controller]\")]\npublic class ProductsController : ControllerBase {\n    [HttpGet(\"{id:int:min(1)}\")]\n    public IActionResult Get(int id) => Ok(new { Id = id });\n    \n    [HttpGet(\"{name:alpha}\")]\n    public IActionResult GetByName(string name) => Ok(new { Name = name });\n}",
    options: ["GetByName  alpha matches digits", "Get  int:min(1) constraint matches 123", "Both  ambiguous route", "Neither  404"],
    correct: 1,
    explanation: "Route constraints narrow matching. `{id:int:min(1)}` matches positive integers. `{name:alpha}` matches only alphabetic characters. '123' is an integer  matches first route. Routes are evaluated in registration order, and constraints filter appropriately.",
    whyWrong: ["'123' is not alphabetic  alpha constraint fails.", "Route constraints make routes unambiguous.", "First route matches.  ---"],
    tip: ""
  },
  {
    question: "`ValidationProblem(ModelState)` returns status code:",
    code: "[HttpPost]\npublic async Task<IActionResult> Create([FromBody] Product product) {\n    if(!ModelState.IsValid)\n        return ValidationProblem(ModelState);\n    \n    await _db.Products.AddAsync(product);\n    await _db.SaveChangesAsync();\n    \n    return CreatedAtAction(nameof(Get), new { id = product.Id }, product);\n}",
    options: ["200", "400", "422", "500"],
    correct: 1,
    explanation: "`ValidationProblem()` returns HTTP 400 Bad Request with ProblemDetails format including validation errors from ModelState. It's the standard way to return validation failures in ASP.NET Core Web APIs.",
    whyWrong: ["200 means success  validation failure is a client error.", "422 is Unprocessable Entity  ValidationProblem uses 400.", "500 is server error  this is a client error.  ---  ## SECTION 28: ENTITY FRAMEWORK  ADVANCED"],
    tip: ""
  },
  {
    question: "What happens?",
    code: "public class Order {\n    public int Id { get; set; }\n    public List<OrderItem> Items { get; set; } = new();\n    public decimal Total => Items.Sum(i => i.Price * i.Quantity);\n}\nvar order = context.Orders.Find(1);  // No Include\nConsole.Write(order.Total);",
    options: ["Correct total calculated", "Total = 0 or exception", "Compile Error", "EF auto-loads Items"],
    correct: 1,
    explanation: "Without `.Include(o => o.Items)`, Items is NOT loaded (lazy loading disabled by default in EF Core). Items collection is null or empty  Total = 0, or NullReferenceException. Must use eager loading (Include) or explicit loading. Forgetting Include is a common EF Core bug.",
    whyWrong: ["Items not loaded without Include.", "Valid code  runtime issue.", "EF Core doesn't auto-include related data without configuration.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "// Context tracks entities\nvar product = context.Products.First();\nvar sameProduct = context.Products.First();\nConsole.Write(object.ReferenceEquals(product, sameProduct));",
    options: ["False  two separate queries", "True", "Compile Error", "Exception  duplicate tracking"],
    correct: 1,
    explanation: "EF Core's DbContext has an IDENTITY MAP (change tracker). If you query the same entity twice (by same primary key), EF returns the SAME C# object instance from its cache  no second DB roundtrip. ReferenceEquals = true.",
    whyWrong: ["EF identity map returns cached instance.", "Valid code.", "Identity map prevents duplicate tracking conflicts.  ---  ## SECTION 29: DEPENDENCY INJECTION  ADVANCED"],
    tip: ""
  },
  {
    question: "This pattern demonstrates:",
    code: "public class OrderService {\n    private readonly IEmailService _email;\n    private readonly ILogger<OrderService> _logger;\n    private readonly IConfiguration _config;\n    \n    public OrderService(IEmailService email, ILogger<OrderService> logger,\n                        IConfiguration config) {\n        _email = email ?? throw new ArgumentNullException(nameof(email));\n        _logger = logger;\n        _config = config;\n    }\n}",
    options: ["Service Locator", "Constructor Injection", "Property Injection", "Method Injection"],
    correct: 1,
    explanation: "Constructor Injection: all dependencies declared in constructor parameters, injected by DI container. Advantages: dependencies explicit, required at creation, easy to test (mock via constructor), null guard ensures non-null. This is the RECOMMENDED pattern in ASP.NET Core.",
    whyWrong: ["Service Locator would use IServiceProvider inside the class to resolve.", "Property injection uses public properties, not constructor.", "Method injection passes dependencies in specific method calls.  ---"],
    tip: ""
  },
  {
    question: "A request comes in and uses IEmailSender. How many instances are created?",
    code: "// Registration:\nservices.AddSingleton<ITokenService, JwtTokenService>();\nservices.AddScoped<IUserRepository, UserRepository>(); // needs ITokenService\nservices.AddTransient<IEmailSender, SmtpEmailSender>(); // needs IUserRepository",
    options: ["1 total (all singletons effectively)", "1 ITokenService, 1 IUserRepository per request, 1+ IEmailSender per resolve", "All new instances per resolve", "Compile Error"],
    correct: 1,
    explanation: "Singleton: ITokenService = 1 instance ever. Scoped: IUserRepository = 1 per HTTP request. Transient: IEmailSender = new instance every time it's resolved. Lifetimes compose correctly when shorter-lived services use longer-lived ones (not vice versa).",
    whyWrong: ["Transient creates new instance every resolve.", "Singleton creates only once total.", "Valid DI registrations.  ---  ## SECTION 30: MEMORY & PERFORMANCE"],
    tip: ""
  },
  {
    question: "Performance issue?",
    code: "string result = \"\";\nfor(int i = 0; i < 10000; i++) {\n    result += i.ToString();\n}\nConsole.Write(result.Length);",
    options: ["No issue  strings are fast", "Yes  creates 10000 intermediate string objects", "Compile Error", "StackOverflow"],
    correct: 1,
    explanation: "String concatenation in loop creates a NEW string object each iteration. 10000 iterations = ~10000 intermediate strings allocated on heap, most immediately garbage. Solution: use StringBuilder. `result += str` is `result = new string(result + str)`  new allocation each time.",
    whyWrong: ["Massive memory waste and GC pressure.", "Valid but poor code.", "No recursion involved.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "Span<int> span = stackalloc int[100];\nfor(int i = 0; i < span.Length; i++) span[i] = i;\nConsole.Write(span[50]);",
    options: ["Compile Error", "50", "Runtime Error", "0"],
    correct: 1,
    explanation: "`stackalloc` allocates memory on the STACK (not heap). `Span<T>` wraps it safely. No GC pressure for stack-allocated memory. span[50] = 50 (assigned in loop). stackalloc is great for small, short-lived buffers.",
    whyWrong: ["stackalloc with Span<T> is valid C# 7.2+.", "100 ints is small enough for stack.", "span[i]=i assigns value i to each position.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = new List<int>(1000);  // capacity pre-allocated\nfor(int i = 0; i < 1000; i++) list.Add(i);\nConsole.Write(list.Count + \" \" + list.Capacity);",
    options: ["1000 2000", "1000 1000", "1000 1024", "Compile Error"],
    correct: 1,
    explanation: "`new List<int>(1000)` pre-allocates capacity for 1000 items. Adding exactly 1000 items fills it perfectly  no reallocation needed. Count=1000 (items added), Capacity=1000 (pre-allocated, not exceeded). Without pre-allocation, Capacity would likely be 1024 or 2048 due to doubling strategy.",
    whyWrong: ["Capacity stays 1000  we pre-allocated exactly enough.", "1024 would be default doubling  pre-allocated 1000 stays 1000.", "List constructor with capacity is valid.  ---  ## SECTION 31: ADVANCED C# FEATURES"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] numbers = {1,2,3,4,5,6,7,8,9,10};\nref int first = ref numbers[0];\nfirst = 99;\nConsole.Write(numbers[0]);",
    options: ["1", "99", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "`ref` local variables store a REFERENCE to the array element, not a copy. `first = 99` modifies the actual array element through the reference. numbers[0] is now 99. ref locals avoid copying large structs.",
    whyWrong: ["ref modifies original  numbers[0] becomes 99.", "ref locals are valid C# 7+.", "No errors.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "static class MathExtensions {\n    public static bool IsEven(this int n) => n % 2 == 0;\n    public static int Square(this int n) => n * n;\n    public static int SumSquaresOfEvens(this IEnumerable<int> nums) =>\n        nums.Where(n => n.IsEven()).Select(n => n.Square()).Sum();\n}\nvar list = new[]{1,2,3,4,5,6};\nConsole.Write(list.SumSquaresOfEvens());",
    options: ["20", "56", "Compile Error", "91"],
    correct: 1,
    explanation: "IsEven filters: 2,4,6. Square each: 4,16,36. Sum: 56. Extension methods chain naturally  this is fluent API design using extensions.",
    whyWrong: ["2+4+6 = 4+16+36 = 56, not 20.", "Extension methods are valid.", "91 would be sum of all squares (1+4+9+16+25+36).  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface ISerializer {\n    string Serialize<T>(T obj);\n    T Deserialize<T>(string data);\n}\nclass JsonSerializer : ISerializer {\n    public string Serialize<T>(T obj) => System.Text.Json.JsonSerializer.Serialize(obj);\n    public T Deserialize<T>(string data) => System.Text.Json.JsonSerializer.Deserialize<T>(data);\n}\nvar s = new JsonSerializer();\nvar json = s.Serialize(new{Name=\"Alice\", Age=30});\nConsole.Write(json.Contains(\"Alice\"));",
    options: ["False", "True", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "JsonSerializer.Serialize produces JSON string containing property names and values. JSON of {Name='Alice',Age=30} = `{'Name':'Alice','Age':30}`. Contains('Alice') = true.",
    whyWrong: ["JSON includes the value 'Alice'.", "Generic interface methods and implementations are valid.", "System.Text.Json handles anonymous types.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "public record struct Point(int X, int Y);\nvar p1 = new Point(1, 2);\nvar p2 = new Point(1, 2);\nConsole.Write(p1 == p2);\np1 = p1 with { X = 5 };\nConsole.Write(\" \" + p1.X);",
    options: ["False 5", "True 5", "Compile Error", "True 1"],
    correct: 1,
    explanation: "`record struct` (C# 10) = value type with record semantics. Value equality: p1==p2 because both (1,2)  true. `with` expression creates new Point (since record struct is value type, it's copied). p1 reassigned to (5,2). p1.X = 5.",
    whyWrong: ["record struct uses value equality  same values  equal.", "record struct is valid C# 10+.", "with expression creates new value  p1.X becomes 5.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "public class LazyExample {\n    private Lazy<int> _expensiveValue = new Lazy<int>(() => {\n        Console.Write(\"Computing \");\n        return 42;\n    });\n    public int Value => _expensiveValue.Value;\n}\nvar obj = new LazyExample();\nConsole.Write(\"Created \");\nint v1 = obj.Value;\nint v2 = obj.Value;\nConsole.Write(v1 + \" \" + v2);",
    options: ["Created Computing 42 42", "Created Computing 42 Computing 42", "Created Computing 42 42", "Created Computing 42 42"],
    correct: 2,
    explanation: "`Lazy<T>` defers computation until first access, then CACHES result. 'Computing' printed only once. Both accesses return 42. Thread-safe by default (LazyThreadSafetyMode.ExecutionAndPublication).",
    whyWrong: ["Lazy caches after first computation  'Computing' prints only once.", "'Created' prints before first Value access.", "Valid Lazy<T> usage.  ---  ## SECTION 32: ADVANCED EXCEPTION PATTERNS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class AggregateDemo {\n    static async Task ProcessItems(int[] items) {\n        var tasks = items.Select(async item => {\n            if(item < 0) throw new ArgumentException($\"Negative: {item}\");\n            await Task.Delay(10);\n            return item * 2;\n        });\n        var results = await Task.WhenAll(tasks);\n        Console.Write(string.Join(\",\", results));\n    }\n}\ntry {\n    await AggregateDemo.ProcessItems(new[]{1, -2, 3, -4});\n} catch(AggregateException ae) {\n    Console.Write(\"Aggregate: \" + ae.InnerExceptions.Count);\n} catch(ArgumentException e) {\n    Console.Write(\"Arg: \" + e.Message);\n}",
    options: ["Arg: Negative: -2", "Aggregate: 2", "2,4,6,8", "Compile Error"],
    correct: 1,
    explanation: "`Task.WhenAll` when multiple tasks throw collects ALL exceptions into `AggregateException`. Items -2 and -4 both throw. When awaited, AggregateException is thrown with 2 InnerExceptions. Note: await unwraps AggregateException to first inner exception in some cases, but Task.WhenAll preserves all.",
    whyWrong: ["Task.WhenAll collects all errors  AggregateException with 2 inner exceptions.", "Exceptions prevent results.", "Valid async LINQ with exception handling.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "ExceptionDispatchInfo captured = null;\ntry {\n    throw new InvalidOperationException(\"Original\");\n} catch(Exception e) {\n    captured = ExceptionDispatchInfo.Capture(e);\n}\n// Later...\ntry {\n    captured.Throw();\n} catch(InvalidOperationException e) {\n    Console.Write(e.Message);\n}",
    options: ["Compile Error", "Original", "Runtime crash", "Nothing  exception lost"],
    correct: 1,
    explanation: "`ExceptionDispatchInfo.Capture` captures an exception WITH its original stack trace. `Throw()` re-throws it preserving original stack trace (unlike `throw new Exception()`). Used in async exception marshaling and manual exception propagation. e.Message = 'Original'.",
    whyWrong: ["ExceptionDispatchInfo is valid in System.Runtime.ExceptionServices.", "Exception is caught and handled.", "Exception is re-thrown and caught.  ---  ## SECTION 33: ADVANCED STRING OPERATIONS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "ReadOnlySpan<char> text = \"Hello, World!\";\nReadOnlySpan<char> word = text.Slice(7, 5);\nConsole.Write(word.ToString());\nConsole.Write(\" \" + word.Length);",
    options: ["Hello 5", "World 5", "Compile Error", ", Worl"],
    correct: 1,
    explanation: "`Slice(7,5)` = start at index 7, take 5 chars. 'Hello, World!'[7..12] = 'World'. No heap allocation  Span is a view over original memory. Length=5. Span<char> is highly efficient for string parsing.",
    whyWrong: ["Slice starts at index 7, not 0.", "ReadOnlySpan<char> Slice is valid.", "Index 7 is 'W'  'World' is the slice.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string template = \"Hello, {name}! You have {count} messages.\";\nvar replacements = new Dictionary<string,string> {\n    [\"name\"] = \"Alice\",\n    [\"count\"] = \"5\"\n};\nstring result = replacements.Aggregate(template,\n    (current, kv) => current.Replace(\"{\" + kv.Key + \"}\", kv.Value));\nConsole.Write(result);",
    options: ["Hello, {name}! You have {count} messages.", "Hello, Alice! You have 5 messages.", "Compile Error", "Hello, Alice! You have {count} messages."],
    correct: 1,
    explanation: "Aggregate with string replacement applies each dictionary entry sequentially. First iteration: replaces '{name}' with 'Alice'. Second: replaces '{count}' with '5'. Both replacements applied. Simple template engine pattern.",
    whyWrong: ["Aggregate applies all replacements.", "Valid Aggregate overload.", "Second iteration replaces {count} too.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string[] words = {\"banana\",\"apple\",\"cherry\",\"date\",\"elderberry\"};\nvar result = words\n    .Select((w,i) => new{Word=w, Index=i, Length=w.Length})\n    .OrderBy(x => x.Length)\n    .ThenBy(x => x.Word)\n    .Select(x => $\"{x.Index}:{x.Word}\");\nConsole.Write(string.Join(\", \", result));",
    options: ["3:date, 0:banana, 1:apple, 2:cherry, 4:elderberry", "3:date, 1:apple, 0:banana, 2:cherry, 4:elderberry", "Compile Error", "0:banana, 1:apple, 2:cherry, 3:date, 4:elderberry"],
    correct: 1,
    explanation: "Select with index gives original positions. Lengths: banana=6, apple=5, cherry=6, date=4, elderberry=10. OrderBy length: date(4), apple(5), banana(6), cherry(6), elderberry(10). ThenBy word for ties (banana,cherry both 6): banana<cherry. Indices preserved: date=3, apple=1, banana=0, cherry=2, elderb",
    whyWrong: ["ThenBy sorts banana before cherry alphabetically.", "Select with index overload is valid.", "Sorted by length, not original index.  ---  ## SECTION 34: DESIGN PATTERNS IN CODE"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class CommandInvoker {\n    Stack<ICommand> _history = new();\n    public void Execute(ICommand cmd) { cmd.Execute(); _history.Push(cmd); }\n    public void Undo() { if(_history.Count > 0) _history.Pop().Undo(); }\n}\ninterface ICommand { void Execute(); void Undo(); }\nclass AddCommand : ICommand {\n    List<int> _list; int _value;\n    public AddCommand(List<int> list, int val) { _list=list; _value=val; }\n    public void Execute() => _list.Add(_value);\n    public void Undo() => _list.Remove(_value);\n}\nvar list = new List<int>();\nvar invoker = new CommandInvoker();\ninvoker.Execute(new AddCommand(list, 5));\ninvoker.Execute(new AddCommand(list, 10));\ninvoker.Undo();\nConsole.Write(list.Count + \" \" + (list.Count > 0 ? list[0].ToString() : \"empty\"));",
    options: ["2 5", "1 5", "0 empty", "Compile Error"],
    correct: 1,
    explanation: "Execute add 5: list={5}. Execute add 10: list={5,10}. Undo: pops last command (AddCommand 10), calls Undo  removes 10. list={5}. Count=1, list[0]=5.",
    whyWrong: ["Undo removes the last added item (10).", "Only second command undone  first (add 5) remains.", "Valid Command pattern implementation.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Cache<TKey, TValue> {\n    Dictionary<TKey,TValue> _store = new();\n    Func<TKey, TValue> _factory;\n    public Cache(Func<TKey,TValue> factory) { _factory = factory; }\n    public TValue Get(TKey key) {\n        if(!_store.ContainsKey(key)) {\n            Console.Write($\"Computing {key} \");\n            _store[key] = _factory(key);\n        }\n        return _store[key];\n    }\n}\nvar cache = new Cache<int,int>(n => n * n);\nConsole.Write(cache.Get(4) + \" \");\nConsole.Write(cache.Get(4) + \" \");\nConsole.Write(cache.Get(5));",
    options: ["Computing 4 16 16 Computing 5 25", "Computing 4 16 Computing 4 16 Computing 5 25", "Compile Error", "16 16 25"],
    correct: 0,
    explanation: "First Get(4): not in cache  'Computing 4 ', stores 16, returns 16. Second Get(4): in cache  returns 16 (no recompute). Get(5): not in cache  'Computing 5 ', stores 25, returns 25.",
    whyWrong: ["Second Get(4) uses cache  no 'Computing' again.", "Generic Cache with Func factory is valid.", "'Computing X' prints on cache miss.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "abstract class GameCharacter {\n    public string Name { get; }\n    protected int _health;\n    public GameCharacter(string name, int health) { Name=name; _health=health; }\n    public abstract int Attack();\n    public virtual bool IsAlive => _health > 0;\n    public virtual void TakeDamage(int dmg) {\n        _health = Math.Max(0, _health - dmg);\n        Console.Write($\"{Name} takes {dmg} dmg, HP:{_health} \");\n    }\n}\nclass Warrior : GameCharacter {\n    int _armor;\n    public Warrior(string name, int hp, int armor) : base(name, hp) { _armor=armor; }\n    public override int Attack() => 20;\n    public override void TakeDamage(int dmg) {\n        int reduced = Math.Max(0, dmg - _armor);\n        base.TakeDamage(reduced);\n    }\n}\nvar w = new Warrior(\"Thor\", 100, 5);\nw.TakeDamage(15);\nw.TakeDamage(3);\nConsole.Write(w.IsAlive);",
    options: ["Thor takes 15 dmg, HP:85 Thor takes 3 dmg, HP:82 True", "Thor takes 10 dmg, HP:90 Thor takes 0 dmg, HP:90 True", "Compile Error", "Thor takes 15 dmg, HP:85 True"],
    correct: 1,
    explanation: "Warrior.TakeDamage reduces damage by armor (5). 15-5=10, calls base.TakeDamage(10): 'Thor takes 10 dmg, HP:90'. 3-5=negative  Math.Max(0,-2)=0, calls base.TakeDamage(0): 'Thor takes 0 dmg, HP:90'. IsAlive: 90>0=True.",
    whyWrong: ["Armor reduces incoming damage before applying.", "Valid abstract class with override.", "Second TakeDamage also runs.  ---  ## SECTION 35: ADVANCED LINQ & DATA TRANSFORMATION"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var transactions = new[] {\n    new{Id=1, Amount=100m, Type=\"Credit\"},\n    new{Id=2, Amount=50m, Type=\"Debit\"},\n    new{Id=3, Amount=200m, Type=\"Credit\"},\n    new{Id=4, Amount=75m, Type=\"Debit\"},\n    new{Id=5, Amount=150m, Type=\"Credit\"}\n};\nvar summary = transactions\n    .GroupBy(t => t.Type)\n    .ToDictionary(\n        g => g.Key,\n        g => new { Count=g.Count(), Total=g.Sum(t=>t.Amount) }\n    );\nConsole.Write($\"Credits: {summary[\"Credit\"].Count}, Total: {summary[\"Credit\"].Total}\");",
    options: ["Credits: 2, Total: 300", "Credits: 3, Total: 450", "Compile Error", "Credits: 5, Total: 575"],
    correct: 1,
    explanation: "Credits: Id 1(100), 3(200), 5(150) = 3 items. Total = 100+200+150 = 450. GroupByToDictionary is powerful for building lookup structures.",
    whyWrong: ["There are 3 credit transactions, not 2.", "Anonymous type in ToDictionary is valid.", "That would be all transactions combined.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "IEnumerable<int> numbers = Enumerable.Range(1, 20);\nvar result = numbers\n    .Where(n => n % 2 == 0)\n    .Where(n => n % 3 == 0)\n    .Select(n => n * n);\nConsole.Write(string.Join(\",\", result));",
    options: ["4,9,16,36", "36,144", "36,144,324", "6,12,18"],
    correct: 1,
    explanation: "First Where: evens {2,4,6,8,10,12,14,16,18,20}. Second Where: also div by 3, so div by 6: {6,12,18}. Select square: {36,144,324}.",
    whyWrong: ["Applying both filters gives numbers divisible by 6.", "Select transforms to squares, not original values.", "Multiple Where chaining is valid.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var matrix = new[]{\n    new[]{1,2,3},\n    new[]{4,5,6},\n    new[]{7,8,9}\n};\nvar flattened = matrix.SelectMany(row => row);\nvar diagonal = matrix.Select((row,i) => row[i]);\nConsole.Write(flattened.Sum() + \" \" + diagonal.Sum());",
    options: ["45 15", "45 45", "Compile Error", "9 15"],
    correct: 0,
    explanation: "Flattened = all elements 1..9, sum=45. Diagonal (i,i): row0[0]=1, row1[1]=5, row2[2]=9, sum=15. SelectMany flattens jagged arrays; Select with index gives index-based access.",
    whyWrong: ["Diagonal sum is 1+5+9=15, not 45.", "Both operations are valid LINQ.", "Flattened sum is 1+2+...+9=45, not 9.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var data = new[]{\n    new{Name=\"A\", Score=80},\n    new{Name=\"B\", Score=95},\n    new{Name=\"C\", Score=80},\n    new{Name=\"D\", Score=70},\n    new{Name=\"E\", Score=95}\n};\nvar ranked = data\n    .OrderByDescending(x => x.Score)\n    .Select((x, i) => new{x.Name, x.Score, Rank=i+1});\nforeach(var r in ranked) Console.Write($\"{r.Rank}:{r.Name} \");",
    options: ["1:B 2:E 3:A 4:C 5:D", "1:A 2:B 3:C 4:D 5:E", "Compile Error", "1:B 1:E 3:A 3:C 5:D"],
    correct: 0,
    explanation: "Ordered by Score desc: 95(B), 95(E), 80(A), 80(C), 70(D). LINQ OrderBy is stable  original order preserved for equal elements. B appears before E in original data  B=1, E=2. Select with index gives sequential rank.",
    whyWrong: ["Sorted by score desc, not name.", "Anonymous type with index Select is valid.", "d would be correct for RANK() SQL behavior  but Select index gives sequential numbering.  ---  ## SECTION 36: MISCELLANEOUS ADVANCED TRAPS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int a = 1, b = 2, c = 3;\nint result = a < b ? b < c ? c : b : a;\nConsole.Write(result);",
    options: ["1", "2", "3", "Compile Error"],
    correct: 2,
    explanation: "Nested ternary (right-associative): `a < b` = true  evaluate `b < c ? c : b`. `b < c` = true  return c = 3.",
    whyWrong: ["a < b is true so a is not returned.", "b < c is also true so b is not returned.", "Valid nested ternary.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var list = new List<int>{1,2,3,4,5};\nvar doubled = list.Select(x => {\n    Console.Write(x + \" \");\n    return x * 2;\n});\nConsole.Write(\"Before: \");\nvar result = doubled.ToList();\nConsole.Write(\"After\");",
    options: ["1 2 3 4 5 Before: After", "Before: 1 2 3 4 5 After", "Before: After 1 2 3 4 5", "Compile Error"],
    correct: 1,
    explanation: "LINQ is LAZILY evaluated. `doubled` is just a query  no execution yet. 'Before: ' prints. `ToList()` forces enumeration  THEN the selector lambda runs for each element, printing '1 2 3 4 5 '. Then 'After' prints.",
    whyWrong: ["Select doesn't execute until ToList forces it.", "Execution happens during ToList, not after.", "Valid deferred LINQ with side effects.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Node<T> {\n    public T Value;\n    public Node<T> Next;\n    public Node(T val) { Value = val; }\n}\nclass LinkedList<T> {\n    Node<T> head;\n    public void Add(T val) {\n        var node = new Node<T>(val);\n        node.Next = head;\n        head = node;\n    }\n    public void Print() {\n        var curr = head;\n        while(curr != null) { Console.Write(curr.Value + \" \"); curr = curr.Next; }\n    }\n}\nvar ll = new LinkedList<int>();\nll.Add(1); ll.Add(2); ll.Add(3);\nll.Print();",
    options: ["1 2 3", "3 2 1", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Each Add inserts at HEAD (prepend). Add(1): head1. Add(2): 21, head2. Add(3): 321, head3. Print follows chain: 3,2,1. Prepend-based linked list reverses insertion order.",
    whyWrong: ["Prepend reverses order  last added is first printed.", "Generic linked list is valid.", "No null pointer issues  while checks curr != null.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string s = \"The quick brown fox\";\nvar wordFreq = s.Split(' ')\n    .GroupBy(w => w.ToLower())\n    .ToDictionary(g => g.Key, g => g.Count());\nConsole.Write(wordFreq.Count + \" \" + wordFreq[\"quick\"]);",
    options: ["4 1", "5 1", "Compile Error", "4 2"],
    correct: 0,
    explanation: "4 distinct words: 'the','quick','brown','fox'. Each appears once. wordFreq.Count=4. wordFreq['quick']=1.",
    whyWrong: ["4 words, not 5.", "Valid string processing with LINQ.", "'quick' appears only once.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "async Task<T> Retry<T>(Func<Task<T>> operation, int maxRetries) {\n    for(int i = 0; i < maxRetries; i++) {\n        try { return await operation(); }\n        catch when(i < maxRetries - 1) { await Task.Delay(100); }\n    }\n    return await operation(); // last attempt, let exception propagate\n}\nint attempts = 0;\nint result = await Retry(async () => {\n    attempts++;\n    if(attempts < 3) throw new Exception(\"Fail\");\n    return 42;\n}, 5);\nConsole.Write(result + \" attempts:\" + attempts);",
    options: ["42 attempts:2", "42 attempts:3", "Exception thrown", "Compile Error"],
    correct: 1,
    explanation: "Retry calls operation: attempt 1throws (caught, delay). Attempt 2throws (caught, delay). Attempt 3returns 42. Total attempts=3, result=42.",
    whyWrong: ["First 2 attempts throw, third succeeds  3 total attempts.", "Third attempt succeeds before maxRetries exceeded.", "Generic async retry with exception filter is valid.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class EventArgs<T> : EventArgs {\n    public T Data { get; }\n    public EventArgs(T data) { Data = data; }\n}\nclass Sensor {\n    public event EventHandler<EventArgs<double>> ReadingChanged;\n    private double _value;\n    public double Value {\n        get => _value;\n        set { _value = value; ReadingChanged?.Invoke(this, new EventArgs<double>(value)); }\n    }\n}\nvar sensor = new Sensor();\nvar readings = new List<double>();\nsensor.ReadingChanged += (s, e) => readings.Add(e.Data);\nsensor.Value = 1.5;\nsensor.Value = 2.7;\nsensor.Value = 0.3;\nConsole.Write(readings.Count + \" \" + readings.Max());",
    options: ["0 0", "3 2.7", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Each Value set fires ReadingChanged event. Lambda handler adds to readings list. 3 values set  3 readings. Max of {1.5, 2.7, 0.3} = 2.7.",
    whyWrong: ["Each assignment fires event  handler adds to list.", "Generic EventArgs and EventHandler<> are valid.", "No errors.  ---"],
    tip: ""
  },
  {
    question: "This pattern is called:",
    code: "interface IRepository<T, TKey> {\n    T GetById(TKey id);\n    IEnumerable<T> GetAll();\n    void Save(T entity);\n    void Delete(TKey id);\n}\nclass InMemoryRepo<T, TKey> : IRepository<T, TKey> {\n    Dictionary<TKey,T> _store = new();\n    public T GetById(TKey id) => _store.TryGetValue(id, out var v) ? v : default;\n    public IEnumerable<T> GetAll() => _store.Values;\n    public void Save(T entity) { }  // simplified\n    public void Delete(TKey id) => _store.Remove(id);\n}",
    options: ["Factory Pattern", "Generic Repository Pattern", "Service Locator", "Observer Pattern"],
    correct: 1,
    explanation: "Generic Repository Pattern provides abstraction over data access. `IRepository<T,TKey>` = contract for any entity type T with key type TKey. Enables swapping storage (in-memory, SQL, NoSQL) without changing business logic. Standard enterprise pattern.",
    whyWrong: ["Factory creates objects  this stores and retrieves.", "Service Locator resolves services  this is data access abstraction.", "Observer is for event notification  unrelated.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var numbers = Enumerable.Range(1, 100);\nvar sum = 0;\nvar query = numbers.Where(n => { sum += n; return n % 2 == 0; });\nConsole.Write(\"Before: \" + sum);\nvar count = query.Count();\nConsole.Write(\" After: \" + sum);",
    options: ["Before: 0 After: 5050", "Before: 5050 After: 5050", "Before: 0 After: 2550", "Compile Error"],
    correct: 0,
    explanation: "Before Count(): LINQ deferred  Where not executed, sum=0. `query.Count()` forces enumeration of ALL 100 numbers (Where runs predicate for each). All 100 numbers added to sum: 1+2+...+100=5050. Count returns number of evens (50) but sum captures all predicate calls.",
    whyWrong: ["LINQ deferred  sum is 0 before iteration.", "Predicate runs for ALL numbers (not just evens), so sum=5050.", "Side effects in predicates are allowed (though bad practice).  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string Classify(int n) => n switch {\n    < 0 => \"Negative\",\n    0 => \"Zero\",\n    > 0 and < 10 => \"Single digit\",\n    >= 10 and < 100 => \"Double digit\",\n    _ => \"Large\"\n};\nConsole.Write(Classify(-5) + \" \");\nConsole.Write(Classify(0) + \" \");\nConsole.Write(Classify(7) + \" \");\nConsole.Write(Classify(42) + \" \");\nConsole.Write(Classify(999));",
    options: ["Compile Error", "Negative Zero Single digit Double digit Large", "Negative Zero 7 42 Large", "Runtime Error"],
    correct: 1,
    explanation: "C# 9 relational and logical patterns in switch. `< 0` matches negative. `0` exact match. `> 0 and < 10` uses logical `and` pattern. `>= 10 and < 100` for double digits. `_` catch-all for rest. Clean switch expression with range patterns.",
    whyWrong: ["Relational patterns `< 0`, `> 0 and < 10` are valid C# 9+.", "Returns string description, not the number.", "No runtime errors.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface IConverter<TIn, TOut> {\n    TOut Convert(TIn input);\n}\nclass NumberToString : IConverter<int, string> {\n    public string Convert(int input) => input.ToString();\n}\nclass StringToUpper : IConverter<string, string> {\n    public string Convert(string input) => input.ToUpper();\n}\nTOut Pipeline<TIn, TMid, TOut>(TIn input, IConverter<TIn,TMid> step1, IConverter<TMid,TOut> step2)\n    => step2.Convert(step1.Convert(input));\n\nvar result = Pipeline(42, new NumberToString(), new StringToUpper());\nConsole.Write(result);",
    options: ["42", "'42'", "42 (as string)", "'42' uppercase = '42'"],
    correct: 3,
    explanation: "ToUpper on '42' = '42'  digits have no uppercase form. Console writes '42'.  ---",
    whyWrong: ["Check the code carefully.", "Verify step by step."],
    tip: ""
  },
  {
    question: "Output?",
    code: "class FluentBuilder {\n    List<string> _steps = new();\n    int _timeout = 30;\n    bool _retry = false;\n    \n    public FluentBuilder WithStep(string step) { _steps.Add(step); return this; }\n    public FluentBuilder WithTimeout(int seconds) { _timeout = seconds; return this; }\n    public FluentBuilder WithRetry() { _retry = true; return this; }\n    public string Build() => $\"Steps:{_steps.Count}, Timeout:{_timeout}, Retry:{_retry}\";\n}\nvar config = new FluentBuilder()\n    .WithStep(\"A\")\n    .WithStep(\"B\")\n    .WithTimeout(60)\n    .WithRetry()\n    .WithStep(\"C\")\n    .Build();\nConsole.Write(config);",
    options: ["Steps:2, Timeout:60, Retry:True", "Steps:3, Timeout:60, Retry:True", "Compile Error", "Steps:3, Timeout:30, Retry:False"],
    correct: 1,
    explanation: "3 WithStep calls (A,B,C)  3 steps. WithTimeout(60) sets timeout. WithRetry sets retry=true. Fluent API chains  each method returns `this` for chaining. All mutations applied before Build().",
    whyWrong: ["3 steps added: A, B, C.", "Fluent Builder pattern is valid.", "Timeout changed to 60, retry changed to true.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int Ackermann(int m, int n) {\n    if(m == 0) return n + 1;\n    if(n == 0) return Ackermann(m - 1, 1);\n    return Ackermann(m - 1, Ackermann(m, n - 1));\n}\nConsole.Write(Ackermann(2, 3));",
    options: ["6", "9", "Compile Error", "StackOverflow"],
    correct: 1,
    explanation: "Ackermann(2,3): A(2,3)=A(1,A(2,2))=A(1,A(1,A(2,1)))=A(1,A(1,A(1,A(2,0))))=A(1,A(1,A(1,A(1,1))))=... Working through: A(2,3)=9. Ackermann function grows extremely fast  small inputs give computable results.",
    whyWrong: ["A(2,3)=9 by definition.", "Valid recursive function.", "A(2,3) is computable  only larger inputs cause stack overflow.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var options = new[] { \"A\", \"B\", \"C\", \"D\" };\nstring chosen = options[new Random(42).Next(options.Length)];\nConsole.Write(chosen);",
    options: ["A", "B", "C", "Non-deterministic"],
    correct: 1,
    explanation: "`Random(42)` with fixed seed 42 produces deterministic sequence. `Next(4)` returns a specific value  for seed 42, first Next(4) = 1. options[1] = 'B'. Fixed seed = reproducible results  useful for testing.",
    whyWrong: ["Seed 42, Next(4) = 1, not 0.", "Fixed seed makes Random deterministic.", "Next(4) with seed 42 returns 1.  ---  ## SECTION 37: WEB API & REST  ADVANCED"],
    tip: ""
  },
  {
    question: "Request: `GET /api/orders?page=2&size=5` What values does the action receive?",
    code: "[ApiController]\n[Route(\"api/[controller]\")]\npublic class OrdersController : ControllerBase {\n    [HttpGet]\n    public IActionResult GetAll([FromQuery] int page = 1, [FromQuery] int size = 10) {\n        var orders = _service.GetPaged(page, size);\n        return Ok(new {\n            Data = orders,\n            Page = page,\n            PageSize = size,\n            TotalCount = _service.TotalCount\n        });\n    }\n}",
    options: ["page=1, size=10 (defaults)", "page=2, size=5", "Compile Error", "Returns 404"],
    correct: 1,
    explanation: "`[FromQuery]` reads values from query string. Query string `?page=2&size=5` provides page=2 and size=5, overriding defaults. Default values (1, 10) only used when parameter not in query string.",
    whyWrong: ["Query string values override defaults.", "FromQuery with defaults is valid.", "Route matches, action executes.  ---"],
    tip: ""
  },
  {
    question: "Successful delete returns:",
    code: "[HttpDelete(\"{id}\")]\npublic async Task<IActionResult> Delete(int id) {\n    var exists = await _db.Products.AnyAsync(p => p.Id == id);\n    if(!exists) return NotFound();\n    \n    var product = await _db.Products.FindAsync(id);\n    _db.Products.Remove(product);\n    await _db.SaveChangesAsync();\n    return NoContent();\n}",
    options: ["200 OK", "204 No Content", "200 with deleted item", "202 Accepted"],
    correct: 1,
    explanation: "`NoContent()` returns HTTP 204  standard response for successful DELETE. No body needed (resource deleted). 204 = 'I did the thing, nothing to return.' Common REST convention: DELETE  204 if successful.",
    whyWrong: ["200 typically returns a body  DELETE usually returns 204.", "NoContent returns no body.", "202 means 'accepted but not yet processed'  async operations.  ---"],
    tip: ""
  },
  {
    question: "This is called:",
    code: "services.AddHttpClient<IProductService, ProductService>(client => {\n    client.BaseAddress = new Uri(\"https://api.products.com/\");\n    client.DefaultRequestHeaders.Add(\"X-API-Key\", \"secret\");\n    client.Timeout = TimeSpan.FromSeconds(30);\n});",
    options: ["Manual HttpClient creation", "Typed HttpClient pattern with IHttpClientFactory", "Static HttpClient", "Compile Error"],
    correct: 1,
    explanation: "`AddHttpClient<TInterface, TImpl>` registers a Typed HttpClient. IHttpClientFactory manages HttpClient lifetime, connection pooling, DNS refresh. Avoids socket exhaustion from `new HttpClient()`. Client injected into ProductService constructor as HttpClient.",
    whyWrong: ["IHttpClientFactory manages lifetime  not manual.", "Static HttpClient doesn't participate in DI.", "Valid typed HttpClient registration.  ---  ## SECTION 38: ENTITY FRAMEWORK  ADVANCED SCENARIOS"],
    tip: ""
  },
  {
    question: "What does `[Timestamp]` do?",
    code: "// Optimistic concurrency\npublic class Product {\n    public int Id { get; set; }\n    public string Name { get; set; }\n    public decimal Price { get; set; }\n    [Timestamp]\n    public byte[] RowVersion { get; set; }\n}",
    options: ["Records creation time", "Enables optimistic concurrency  detects concurrent modifications", "Auto-increments on update", "Compile Error  Timestamp not valid"],
    correct: 1,
    explanation: "`[Timestamp]` marks RowVersion as a concurrency token. EF includes it in UPDATE/DELETE WHERE clauses. If another user modified the row (RowVersion changed), EF throws `DbUpdateConcurrencyException`. Enables optimistic locking  detect conflicts without locking rows.",
    whyWrong: ["Timestamp in EF is for concurrency, not time recording.", "RowVersion is set by database, not auto-incremented numerically.", "[Timestamp] is a valid EF Core data annotation.  ---"],
    tip: ""
  },
  {
    question: "Why use `AsNoTracking()`?",
    code: "var products = await context.Products\n    .AsNoTracking()\n    .Where(p => p.IsActive)\n    .Select(p => new ProductDto { Id=p.Id, Name=p.Name })\n    .ToListAsync();",
    options: ["To prevent saving changes", "For read-only queries  no change tracking overhead, better performance", "To prevent lazy loading", "Required for async queries"],
    correct: 1,
    explanation: "By default, EF Core tracks loaded entities (for change detection). `AsNoTracking()` skips tracking  entities not added to ChangeTracker. Result: faster queries, less memory for read-only scenarios (like API responses). Use tracking only when you need to update/delete.",
    whyWrong: ["AsNoTracking means untracked objects can't be updated via SaveChanges, but that's a side effect of why  not the primary reason.", "Separate concern  LazyLoading is configured separately.", "Async works with or without AsNoTracking.  ---  ## SECTION 39: SECURITY & AUTHENTICATION"],
    tip: ""
  },
  {
    question: "A user with role 'Admin' but no 'department' claim tries to delete. Result?",
    code: "[Authorize(Policy = \"AdminOnly\")]\n[HttpDelete(\"{id}\")]\npublic IActionResult Delete(int id) { /* ... */ }\n\n// Policy setup:\nservices.AddAuthorization(options => {\n    options.AddPolicy(\"AdminOnly\", policy =>\n        policy.RequireRole(\"Admin\")\n              .RequireClaim(\"department\", \"IT\")\n              .RequireAuthenticatedUser());\n});",
    options: ["Allowed  has Admin role", "Forbidden (403)", "Unauthorized (401)", "Compile Error"],
    correct: 1,
    explanation: "Policy requires ALL conditions: Role='Admin' AND Claim 'department'='IT' AND authenticated. Missing the department claim means policy fails  403 Forbidden (authenticated but not authorized).",
    whyWrong: ["All policy conditions must be met  role alone is insufficient.", "401 = not authenticated. User IS authenticated  they just lack the claim.", "Valid authorization policy setup.  ---"],
    tip: ""
  },
  {
    question: "This JWT is:",
    code: "// JWT Claims:\nvar claims = new[] {\n    new Claim(ClaimTypes.Name, \"alice\"),\n    new Claim(ClaimTypes.Role, \"Admin\"),\n    new Claim(\"custom\", \"value\"),\n    new Claim(JwtRegisteredClaimNames.Exp,\n              DateTimeOffset.UtcNow.AddHours(-1).ToUnixTimeSeconds().ToString())\n};",
    options: ["Valid  all required claims present", "Expired  Exp is 1 hour in the past", "Invalid  custom claims not allowed", "Valid  Exp not checked by default"],
    correct: 1,
    explanation: "`Exp` (expiration) is set to 1 hour AGO (`AddHours(-1)`). When ValidateLifetime=true (default in proper JWT setup), expired token is rejected. Token validation checks Exp against current time.",
    whyWrong: ["Token is expired  past expiration.", "Custom claims are fully allowed in JWT.", "ValidateLifetime=true by default with proper AddJwtBearer setup.  ---  ## SECTION 40: FINAL ADVANCED CHALLENGES"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class SmartList<T> : IEnumerable<T> {\n    private List<T> _inner = new();\n    private int _accessCount = 0;\n    \n    public void Add(T item) => _inner.Add(item);\n    \n    public IEnumerator<T> GetEnumerator() {\n        _accessCount++;\n        return _inner.GetEnumerator();\n    }\n    IEnumerator IEnumerable.GetEnumerator() => GetEnumerator();\n    public int AccessCount => _accessCount;\n}\nvar sl = new SmartList<int>();\nsl.Add(1); sl.Add(2); sl.Add(3);\nforeach(var _ in sl) { }\nvar sum = sl.Sum();\nvar list = sl.ToList();\nConsole.Write(sl.AccessCount);",
    options: ["1", "3", "0", "Compile Error"],
    correct: 1,
    explanation: "Each enumeration (foreach, Sum, ToList) calls GetEnumerator() once. 3 enumerations = AccessCount = 3. IEnumerable doesn't cache  each enumeration is separate.",
    whyWrong: ["Three separate enumerations.", "All three operations enumerate the collection.", "Valid custom IEnumerable implementation.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Observable<T> {\n    T _value;\n    Action<T, T> _onChange;\n    \n    public Observable(T initial, Action<T,T> onChange) {\n        _value = initial; _onChange = onChange;\n    }\n    public T Value {\n        get => _value;\n        set { var old = _value; _value = value; _onChange(old, value); }\n    }\n}\nvar counter = new Observable<int>(0, (old, @new) =>\n    Console.Write($\"{old}→{@new} \"));\ncounter.Value = 5;\ncounter.Value = 3;\ncounter.Value = 3;\nConsole.Write(\"Final:\" + counter.Value);",
    options: ["05 53 33 Final:3", "05 53 Final:3", "Compile Error", "5 3 3 Final:3"],
    correct: 0,
    explanation: "Every set triggers onChange, even when value doesn't change (33). onChange prints oldnew. Three sets: 05, 53, 33. Final value is 3. Note: `@new` uses @ to escape `new` keyword as identifier.",
    whyWrong: ["Third set (33) also triggers onChange.", "`@new` is valid  @ escapes keywords as identifiers.", "onChange format is 'oldnew'.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "static IEnumerable<T> Interleave<T>(IEnumerable<T> a, IEnumerable<T> b) {\n    using var ea = a.GetEnumerator();\n    using var eb = b.GetEnumerator();\n    while(ea.MoveNext() && eb.MoveNext()) {\n        yield return ea.Current;\n        yield return eb.Current;\n    }\n}\nvar result = Interleave(new[]{1,3,5,7}, new[]{2,4,6});\nConsole.Write(string.Join(\",\", result));",
    options: ["1,2,3,4,5,6,7", "1,2,3,4,5,6", "Compile Error", "1,3,5,7,2,4,6"],
    correct: 1,
    explanation: "Loop continues while BOTH enumerators have elements. b has 3 elements (2,4,6). After 3 iterations: yields 1,2,3,4,5,6. Then `eb.MoveNext()` returns false  loop ends. 7 from a never yielded. Interleave stops at shorter sequence.",
    whyWrong: ["7 is not yielded  b exhausted first.", "`using var` on enumerator and yield return is valid C# 8+.", "Interleave alternates, doesn't concatenate.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Pipeline<T> {\n    private List<Func<T,T>> _steps = new();\n    public Pipeline<T> AddStep(Func<T,T> step) { _steps.Add(step); return this; }\n    public T Execute(T input) => _steps.Aggregate(input, (current, step) => step(current));\n}\nvar pipe = new Pipeline<string>()\n    .AddStep(s => s.Trim())\n    .AddStep(s => s.ToLower())\n    .AddStep(s => s.Replace(\" \", \"_\"))\n    .AddStep(s => $\"processed_{s}\");\nConsole.Write(pipe.Execute(\"  Hello World  \"));",
    options: ["processed_Hello World", "processed_hello_world", "Compile Error", "Hello_World"],
    correct: 1,
    explanation: "Pipeline applies steps sequentially. '  Hello World  '  Trim  'Hello World'  ToLower  'hello world'  Replace spaces  'hello_world'  prefix  'processed_hello_world'. Aggregate threads value through each step.",
    whyWrong: ["ToLower applied before Replace  lowercase result.", "Pipeline<T> with Func<T,T> steps is valid.", "All 4 steps applied including prefix.  ---"],
    tip: ""
  }
];

const patternBatch10 = [
  {
    question: "Output?",
    code: "record Result<T> {\n    public bool IsSuccess { get; init; }\n    public T Value { get; init; }\n    public string Error { get; init; }\n    \n    public static Result<T> Success(T value) => new() { IsSuccess=true, Value=value };\n    public static Result<T> Failure(string error) => new() { IsSuccess=false, Error=error };\n    \n    public Result<TNew> Map<TNew>(Func<T,TNew> transform) =>\n        IsSuccess ? Result<TNew>.Success(transform(Value)) : Result<TNew>.Failure(Error);\n}\n\nvar result = Result<int>.Success(5)\n    .Map(x => x * 2)\n    .Map(x => x.ToString())\n    .Map(s => s + \"!\");\nConsole.Write(result.IsSuccess + \" \" + result.Value);",
    options: ["True 10", "True 10!", "Compile Error", "False Error"],
    correct: 1,
    explanation: "Railway-oriented/Result pattern. Start with Success(5). Map *2  Success(10). Map ToString  Success('10'). Map +'!'  Success('10!'). IsSuccess=True, Value='10!'. Each Map transforms value if success, passes failure through.",
    whyWrong: ["Three Maps applied: 510'10''10!'.", "Generic record with Map is valid.", "All operations succeed  never a failure.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class CircularBuffer<T> {\n    T[] _buffer;\n    int _head = 0, _tail = 0, _count = 0;\n    int _capacity;\n    public CircularBuffer(int capacity) { _capacity=capacity; _buffer=new T[capacity]; }\n    public void Enqueue(T item) {\n        _buffer[_tail] = item;\n        _tail = (_tail + 1) % _capacity;\n        if(_count < _capacity) _count++; else _head = (_head + 1) % _capacity;\n    }\n    public T Dequeue() {\n        var item = _buffer[_head];\n        _head = (_head + 1) % _capacity;\n        _count--;\n        return item;\n    }\n    public int Count => _count;\n}\nvar cb = new CircularBuffer<int>(3);\ncb.Enqueue(1); cb.Enqueue(2); cb.Enqueue(3);\ncb.Enqueue(4);  // overflow — overwrites oldest\nConsole.Write(cb.Count + \" \" + cb.Dequeue());",
    options: ["3 1", "4 1", "3 2", "Compile Error"],
    correct: 2,
    explanation: "Buffer capacity=3. Enqueue 1,2,3: fills buffer, head=0, tail=0 (wrapped), count=3. Enqueue 4: overwrites position 0 (oldest=1), head advances to 1, tail to 1, count stays 3. Dequeue returns _buffer[head=1] = 2. Count still 3 before Dequeue prints... actually count=3, Dequeue returns 2.",
    whyWrong: ["Enqueue(4) overwrites oldest (1). Dequeue returns 2 (new oldest).", "Circular buffer maintains max capacity  count stays 3.", "Valid circular buffer implementation.  ---"],
    tip: ""
  },
  {
    question: "What happens?",
    code: "async IAsyncEnumerable<int> GenerateAsync([EnumeratorCancellation] CancellationToken ct = default) {\n    for(int i = 0; i < 10; i++) {\n        ct.ThrowIfCancellationRequested();\n        await Task.Delay(10, ct);\n        yield return i;\n    }\n}\nvar cts = new CancellationTokenSource();\nint count = 0;\nawait foreach(var n in GenerateAsync(cts.Token)) {\n    count++;\n    if(count == 3) cts.Cancel();\n}",
    options: ["Generates all 10 numbers", "OperationCanceledException after 3 numbers", "Compile Error", "Generates exactly 3 numbers silently"],
    correct: 1,
    explanation: "After 3rd yield consumed, `cts.Cancel()` cancels token. Next iteration: `ThrowIfCancellationRequested()` or `Task.Delay(_, ct)` throws OperationCanceledException. Async streams support cancellation  clean way to stop infinite/long async sequences.",
    whyWrong: ["Token cancelled after 3  stops generation.", "IAsyncEnumerable and [EnumeratorCancellation] are valid C# 8+.", "Throws exception  not silent stop.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "Func<int,int> Memoize(Func<int,int> f) {\n    var cache = new Dictionary<int,int>();\n    return x => {\n        if(!cache.TryGetValue(x, out int result)) {\n            result = f(x);\n            cache[x] = result;\n        }\n        return result;\n    };\n}\nint callCount = 0;\nFunc<int,int> expensiveSquare = null;\nexpensiveSquare = Memoize(x => { callCount++; return x * x; });\nConsole.Write(expensiveSquare(5) + \" \");\nConsole.Write(expensiveSquare(5) + \" \");\nConsole.Write(expensiveSquare(3) + \" \");\nConsole.Write(\"Calls:\" + callCount);",
    options: ["25 25 9 Calls:3", "25 25 9 Calls:2", "Compile Error", "25 25 9 Calls:1"],
    correct: 1,
    explanation: "First expensiveSquare(5): not cached  computes (callCount=1), caches 25. Second expensiveSquare(5): cached  returns 25 (no compute). expensiveSquare(3): not cached  computes (callCount=2), caches 9. Total calls=2.",
    whyWrong: ["Second call to (5) uses cache  no computation.", "Memoize with closure over dictionary is valid.", "3 is computed separately  callCount=2.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "using System.Reflection;\nclass Secret {\n    private string _data = \"hidden\";\n}\nvar obj = new Secret();\nvar field = typeof(Secret).GetField(\"_data\", \n    BindingFlags.NonPublic | BindingFlags.Instance);\nfield.SetValue(obj, \"exposed\");\nConsole.Write(field.GetValue(obj));",
    options: ["hidden", "exposed", "Compile Error", "FieldAccessException"],
    correct: 1,
    explanation: "Reflection bypasses access modifiers. `GetField` with `NonPublic | Instance` flags accesses private fields. `SetValue` modifies the private field. `GetValue` retrieves it. Reflection can access anything  used in serialization, testing, frameworks. Security note: private modifier is a compile-time pr",
    whyWrong: ["Reflection successfully modifies private field.", "Valid reflection code.", "No reflection security exception for same-process access (by default).  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class TypedFactory {\n    private Dictionary<Type, Func<object>> _creators = new();\n    public void Register<T>(Func<T> creator) => _creators[typeof(T)] = () => creator();\n    public T Create<T>() {\n        if(_creators.TryGetValue(typeof(T), out var creator))\n            return (T)creator();\n        throw new InvalidOperationException($\"No creator for {typeof(T).Name}\");\n    }\n}\nvar factory = new TypedFactory();\nfactory.Register(() => new List<int>());\nfactory.Register(() => new Dictionary<string,int>());\n\nvar list = factory.Create<List<int>>();\nlist.Add(42);\nvar list2 = factory.Create<List<int>>();\nConsole.Write(list.Count + \" \" + list2.Count);",
    options: ["1 1", "1 0", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Factory creates NEW instance each call. `Create<List<int>>()` calls `() => new List<int>()` each time. list.Add(42)  list.Count=1. list2 = fresh new List<int>()  Count=0. Factory pattern creates independent instances.",
    whyWrong: ["list2 is a new instance, not same as list.", "Generic factory with typeof(T) is valid.", "No errors  valid factory usage.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int[] arr = {1,2,3,4,5,6,7,8,9,10};\nint BinarySearch(int[] a, int target) {\n    int lo=0, hi=a.Length-1;\n    while(lo <= hi) {\n        int mid = lo + (hi-lo)/2;\n        if(a[mid] == target) return mid;\n        if(a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\nConsole.Write(BinarySearch(arr, 7) + \" \" + BinarySearch(arr, 11));",
    options: ["6 -1", "7 -1", "6 0", "Compile Error"],
    correct: 0,
    explanation: "arr[6]=7 (0-indexed: 1,2,3,4,5,6,7  index 6). BinarySearch(arr,7)=6. BinarySearch(arr,11): not found  -1. Binary search on sorted array: O(log n) search.",
    whyWrong: ["Index of 7 is 6 (0-based), not 7.", "11 not in array  returns -1.", "Valid binary search implementation.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Graph {\n    Dictionary<int,List<int>> adj = new();\n    public void AddEdge(int u, int v) {\n        adj.TryAdd(u, new List<int>()); adj[u].Add(v);\n        adj.TryAdd(v, new List<int>()); adj[v].Add(u);\n    }\n    public List<int> BFS(int start) {\n        var visited = new HashSet<int>();\n        var queue = new Queue<int>();\n        var result = new List<int>();\n        queue.Enqueue(start); visited.Add(start);\n        while(queue.Count > 0) {\n            var node = queue.Dequeue();\n            result.Add(node);\n            foreach(var neighbor in adj.GetValueOrDefault(node, new())) {\n                if(visited.Add(neighbor)) queue.Enqueue(neighbor);\n            }\n        }\n        return result;\n    }\n}\nvar g = new Graph();\ng.AddEdge(1,2); g.AddEdge(1,3); g.AddEdge(2,4); g.AddEdge(3,4);\nConsole.Write(string.Join(\",\", g.BFS(1)));",
    options: ["1,2,3,4", "1,4,3,2", "Compile Error", "Runtime Error"],
    correct: 0,
    explanation: "BFS from 1: visit 1, enqueue neighbors {2,3}. Dequeue 2: visit, enqueue {4}. Dequeue 3: visit, enqueue (4 already visited via 2? No  4 not visited yet). Actually: dequeue 2, visit 2, neighbor 4  add to visited, enqueue. Dequeue 3, visit 3, neighbor 4  already visited. Dequeue 4, visit 4. Result: 1,2",
    whyWrong: ["BFS explores level by level  2 and 3 before 4.", "Valid graph BFS implementation.", "No errors.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class MatrixMultiplier {\n    public static int[,] Multiply(int[,] A, int[,] B) {\n        int rowsA = A.GetLength(0), colsA = A.GetLength(1);\n        int colsB = B.GetLength(1);\n        var C = new int[rowsA, colsB];\n        for(int i=0; i<rowsA; i++)\n            for(int j=0; j<colsB; j++)\n                for(int k=0; k<colsA; k++)\n                    C[i,j] += A[i,k] * B[k,j];\n        return C;\n    }\n}\nint[,] A = {{1,2},{3,4}};\nint[,] B = {{5,6},{7,8}};\nvar C = MatrixMultiplier.Multiply(A, B);\nConsole.Write(C[0,0] + \" \" + C[1,1]);",
    options: ["5 32", "19 50", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "Matrix multiplication: C[0,0] = A[0,0]*B[0,0]+A[0,1]*B[1,0] = 1*5+2*7 = 5+14 = 19. C[1,1] = A[1,0]*B[0,1]+A[1,1]*B[1,1] = 3*6+4*8 = 18+32 = 50.",
    whyWrong: ["Matrix multiplication is not element-wise.", "Valid matrix multiplication.", "Dimensions match  2x2 * 2x2 = 2x2.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "string LongestCommonSubsequence(string a, string b) {\n    int m=a.Length, n=b.Length;\n    int[,] dp = new int[m+1,n+1];\n    for(int i=1; i<=m; i++)\n        for(int j=1; j<=n; j++)\n            dp[i,j] = a[i-1]==b[j-1] ? dp[i-1,j-1]+1 : Math.Max(dp[i-1,j], dp[i,j-1]);\n    return dp[m,n].ToString();\n}\nConsole.Write(LongestCommonSubsequence(\"ABCBDAB\",\"BDCAB\"));",
    options: ["3", "4", "5", "Compile Error"],
    correct: 1,
    explanation: "LCS('ABCBDAB','BDCAB')=4. Common subsequences include 'BCAB'(length 4) and 'BDAB'(length 4). Dynamic programming classic  dp[i,j] = LCS length of first i chars of a and first j chars of b.",
    whyWrong: ["LCS is 4, not 3.", "Maximum LCS is 4 for these strings.", "Valid DP implementation.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Trie {\n    Dictionary<char,Trie> children = new();\n    bool isEnd = false;\n    public void Insert(string word) {\n        var node = this;\n        foreach(var c in word) {\n            node.children.TryAdd(c, new Trie());\n            node = node.children[c];\n        }\n        node.isEnd = true;\n    }\n    public bool Search(string word) {\n        var node = this;\n        foreach(var c in word) {\n            if(!node.children.ContainsKey(c)) return false;\n            node = node.children[c];\n        }\n        return node.isEnd;\n    }\n}\nvar trie = new Trie();\ntrie.Insert(\"hello\"); trie.Insert(\"help\"); trie.Insert(\"world\");\nConsole.Write(trie.Search(\"hello\") + \" \" + trie.Search(\"hell\") + \" \" + trie.Search(\"help\"));",
    options: ["True True True", "True False True", "Compile Error", "False False True"],
    correct: 1,
    explanation: "'hello' inserted  Search finds it  true. 'hell' NOT inserted (even though it's prefix of 'hello')  isEnd at 'l'(hell) node is false  false. 'help' inserted  true.",
    whyWrong: ["'hell' was not inserted  isEnd not set at that node.", "Valid Trie implementation.", "'hello' is inserted  search finds it.  ---  ## SECTION 41: SQL  COMPLEX SCENARIOS"],
    tip: ""
  },
  {
    question: "What does RunningTotal represent?",
    code: "SELECT \n    YEAR(OrderDate) as Year,\n    MONTH(OrderDate) as Month,\n    SUM(Amount) as Revenue,\n    SUM(SUM(Amount)) OVER (PARTITION BY YEAR(OrderDate) ORDER BY MONTH(OrderDate)) as RunningTotal\nFROM Orders\nGROUP BY YEAR(OrderDate), MONTH(OrderDate)\nORDER BY Year, Month;",
    options: ["Total revenue for the year", "Cumulative monthly revenue within each year", "Average monthly revenue", "Syntax Error"],
    correct: 1,
    explanation: "Nested window function: outer `SUM(...) OVER (PARTITION BY year ORDER BY month)` with ORDER BY creates running total that resets each year (PARTITION BY year) and accumulates month by month (ORDER BY month). Classic running total pattern.",
    whyWrong: ["Running total at last month = year total, but intermediate values are cumulative.", "No AVG  it's SUM running total.", "Valid though complex SQL  nested aggregates with window functions.  ---"],
    tip: ""
  },
  {
    question: "Better alternative using window functions:",
    code: "-- Find second highest salary\nSELECT MAX(Salary) FROM Employees\nWHERE Salary < (SELECT MAX(Salary) FROM Employees);",
    options: ["DENSE_RANK is faster", "DENSE_RANK doesn't skip numbers on ties  handles duplicate max salaries correctly", "RANK doesn't work with ORDER BY", "No difference"],
    correct: 1,
    explanation: "If multiple employees have the highest salary, RANK() skips to 3 for second-highest (because ties = rank 1, next = rank 3). DENSE_RANK() gives consecutive numbers (ties = rank 1, next = rank 2 regardless of how many tied). For N-th highest, DENSE_RANK is semantically correct.",
    whyWrong: ["Performance is similar  correctness is the issue.", "RANK works with ORDER BY.", "Behavior differs significantly with ties.  ---"],
    tip: ""
  },
  {
    question: "Second call returns:",
    code: "CREATE PROCEDURE GetTopEmployeesByDept\n    @DeptId INT,\n    @TopN INT = 5\nAS BEGIN\n    SELECT TOP (@TopN) Name, Salary\n    FROM Employees\n    WHERE DeptID = @DeptId\n    ORDER BY Salary DESC;\nEND;\n\nEXEC GetTopEmployeesByDept @DeptId = 2;\nEXEC GetTopEmployeesByDept @DeptId = 3, @TopN = 3;",
    options: ["Top 5 from dept 3", "Top 3 from dept 3", "Error  @TopN not provided for first call", "All employees from dept 3"],
    correct: 1,
    explanation: "Second call provides @TopN=3  overrides default. Returns top 3 by salary in dept 3. First call uses default @TopN=5. Stored procedure parameters with defaults work like C# optional parameters.",
    whyWrong: ["@TopN=3 explicitly provided in second call.", "First call uses default @TopN=5  no error.", "TOP(@TopN) limits results.  ---  ## SECTION 42: FINAL 15 ULTRA-HARD QUESTIONS"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public virtual void M() => Console.Write(GetType().Name);\n}\nclass B : A { }\nclass C : B {\n    public override void M() => base.M();\n}\nA obj = new C();\nobj.M();",
    options: ["A", "B", "C", "Compile Error"],
    correct: 2,
    explanation: "C.M() calls `base.M()` which is B.M() which inherits A.M(). A.M() calls `GetType()` which returns the ACTUAL runtime type  which is C, not A. `GetType()` always returns the most derived type regardless of where code runs.",
    whyWrong: ["GetType() returns runtime type C, not declared type A.", "B doesn't define M  but GetType() is still C.", "Valid polymorphic code.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "Func<int,int> f = null;\nf = x => x <= 1 ? 1 : x * f(x-1);  // recursive lambda\nConsole.Write(f(5));",
    options: ["Compile Error", "120", "StackOverflow", "0"],
    correct: 1,
    explanation: "Recursive lambda using closure. `f` declared before assignment, then lambda captures `f` by reference (closure). When `f(5)` called, lambda recursively calls `f` via closure. Factorial: 5*4*3*2*1=120. Works because closure captures the variable (reference), not the value.",
    whyWrong: ["C# allows recursive lambdas via captured variable.", "f(5) terminates at x<=1.", "Factorial of 5 is 120.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Container {\n    object _value;\n    public Container(object v) { _value = v; }\n    public static implicit operator Container(int i) => new Container(i);\n    public static explicit operator int(Container c) => (int)c._value;\n    public static Container operator+(Container a, Container b) =>\n        new Container((int)a + (int)b);\n}\nContainer c1 = 5;   // implicit conversion\nContainer c2 = 10;  // implicit conversion\nContainer c3 = c1 + c2;\nConsole.Write((int)c3);  // explicit conversion",
    options: ["Compile Error", "15", "Runtime Error", "5"],
    correct: 1,
    explanation: "`Container c1 = 5` uses implicit intContainer. `c1 + c2` uses operator+: `(int)a` explicit cast  5, `(int)b`  10, new Container(15). `(int)c3` explicit Containerint  15. Both implicit and explicit conversion operators defined.",
    whyWrong: ["Implicit and explicit operators are properly defined.", "_value stores int, cast back to int is valid.", "5 + 10 = 15.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class A {\n    public A() { Initialize(); }\n    protected virtual void Initialize() { Console.Write(\"A.Init \"); }\n}\nclass B : A {\n    private int _x = 100;\n    protected override void Initialize() { Console.Write(\"B.Init:\" + _x + \" \"); }\n}\nnew B();",
    options: ["A.Init B.Init:100", "B.Init:0", "B.Init:100", "Compile Error"],
    correct: 1,
    explanation: "When `new B()` called: field initializers for B run FIRST (_x=100), THEN base constructor A() runs, which calls Initialize(). Since B overrides Initialize(), B.Init runs. But wait  in C#, field initializers run before base constructor? Actually: base constructor runs first, then derived field initia",
    whyWrong: ["Base constructor runs before derived field initialization.", "_x is 0 at time of Initialize() call.", "Valid (though dangerous) virtual call in constructor.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "interface I<T> {\n    T Transform(T input);\n}\nclass Doubler : I<int> {\n    public int Transform(int input) => input * 2;\n}\nclass Uppercaser : I<string> {\n    public string Transform(string input) => input.ToUpper();\n}\nT Apply<T>(I<T> transformer, T value) => transformer.Transform(value);\nConsole.Write(Apply(new Doubler(), 5) + \" \" + Apply(new Uppercaser(), \"hello\"));",
    options: ["Compile Error", "10 HELLO", "5 hello", "10 hello"],
    correct: 1,
    explanation: "Generic `Apply<T>` infers T from arguments. `Apply(new Doubler(), 5)`  T=int, calls Transform(5)=10. `Apply(new Uppercaser(), 'hello')`  T=string, calls Transform('hello')='HELLO'. Generic interface with type parameter enables type-safe polymorphism.",
    whyWrong: ["Type inference resolves T correctly.", "Transform applies the conversion.", "Uppercaser returns 'HELLO' not 'hello'.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "var tasks = Enumerable.Range(1,5).Select(async i => {\n    await Task.Delay(i * 10);\n    return i * i;\n});\nint[] results = await Task.WhenAll(tasks);\nConsole.Write(string.Join(\",\", results));",
    options: ["1,4,9,16,25", "Non-deterministic order", "Compile Error", "25,16,9,4,1"],
    correct: 0,
    explanation: "Task.WhenAll preserves INPUT ORDER of tasks, not completion order. Even though task 1 (delay 10ms) finishes first and task 5 (delay 50ms) last, results[i] corresponds to task i. Output: 1,4,9,16,25.",
    whyWrong: ["Task.WhenAll guarantees result order matches task order.", "Select on async lambda + Task.WhenAll is valid.", "Results ordered by task index, not completion order.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class SmartCopy<T> where T : new() {\n    public T DeepCopyViaJson(T obj) {\n        string json = System.Text.Json.JsonSerializer.Serialize(obj);\n        return System.Text.Json.JsonSerializer.Deserialize<T>(json);\n    }\n}\nclass Address { public string City { get; set; } }\nclass Person { public string Name { get; set; } public Address Addr { get; set; } }\n\nvar p1 = new Person { Name=\"Alice\", Addr=new Address{City=\"NYC\"} };\nvar copier = new SmartCopy<Person>();\nvar p2 = copier.DeepCopyViaJson(p1);\np2.Addr.City = \"LA\";\nConsole.Write(p1.Addr.City + \" \" + p2.Addr.City);",
    options: ["LA LA", "NYC LA", "Compile Error", "Runtime Error"],
    correct: 1,
    explanation: "JSON serializationdeserialization creates a true DEEP COPY  all nested objects are new instances. p2.Addr is a different object than p1.Addr. Modifying p2.Addr.City doesn't affect p1. Unlike Clone() (shallow) or simple assignment (reference copy).",
    whyWrong: ["Deep copy via JSON creates independent nested objects.", "Valid generic deep copy with JSON.", "No errors  JSON handles nested objects.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "int count = 0;\nIEnumerable<int> Counter() {\n    while(true) yield return ++count;\n}\nvar seq = Counter();\nint a = seq.Take(3).Sum();\nint b = seq.Take(3).Sum();\nConsole.Write(a + \" \" + b + \" \" + count);",
    options: ["6 6 3", "6 15 6", "6 6 6", "Compile Error"],
    correct: 1,
    explanation: "IMPORTANT: `Counter()` is called ONCE  `seq` is the same IEnumerable. But each `Take(3).Sum()` creates a NEW enumeration. First Sum: count goes 1,2,3  sum=6, count=3. Second Sum: count goes 4,5,6  sum=4+5+6=15, count=6. The generator state (count) persists across enumerations because count is a clos",
    whyWrong: ["Second enumeration continues from count=3, gives 4+5+6=15.", "count reaches 6, not stays at 3.", "Valid iterator with external state.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class Options<T> {\n    private readonly T _value;\n    private readonly bool _hasValue;\n    private Options(T v, bool has) { _value=v; _hasValue=has; }\n    public static Options<T> Some(T v) => new(v, true);\n    public static Options<T> None() => new(default, false);\n    public Options<TOut> Bind<TOut>(Func<T,Options<TOut>> f) =>\n        _hasValue ? f(_value) : Options<TOut>.None();\n    public override string ToString() => _hasValue ? $\"Some({_value})\" : \"None\";\n}\n\nvar result = Options<int>.Some(10)\n    .Bind(x => x > 5 ? Options<int>.Some(x * 2) : Options<int>.None())\n    .Bind(x => x > 100 ? Options<int>.Some(x) : Options<int>.None());\nConsole.Write(result);",
    options: ["Some(20)", "None", "Some(10)", "Compile Error"],
    correct: 1,
    explanation: "Some(10)  Bind: 10>5  Some(20). Some(20)  Bind: 20>100? No  None(). Result: None. This is the Maybe/Option monad  chains operations that might fail/produce nothing.",
    whyWrong: ["Second Bind: 20 is not > 100  returns None.", "First Bind transforms 10 to 20.", "Generic Bind with Func is valid.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class EventStore {\n    List<object> _events = new();\n    Dictionary<Type, List<Action<object>>> _handlers = new();\n    \n    public void Publish<T>(T evt) {\n        _events.Add(evt);\n        if(_handlers.TryGetValue(typeof(T), out var handlers))\n            handlers.ForEach(h => h(evt));\n    }\n    public void Subscribe<T>(Action<T> handler) {\n        _handlers.TryAdd(typeof(T), new List<Action<object>>());\n        _handlers[typeof(T)].Add(e => handler((T)e));\n    }\n}\nrecord OrderCreated(int Id, decimal Amount);\nrecord OrderShipped(int Id);\n\nvar store = new EventStore();\nvar log = new List<string>();\nstore.Subscribe<OrderCreated>(e => log.Add($\"Created:{e.Id}\"));\nstore.Subscribe<OrderCreated>(e => log.Add($\"Amount:{e.Amount}\"));\nstore.Subscribe<OrderShipped>(e => log.Add($\"Shipped:{e.Id}\"));\nstore.Publish(new OrderCreated(1, 99.99m));\nstore.Publish(new OrderShipped(1));\nConsole.Write(log.Count + \" \" + string.Join(\",\", log));",
    options: ["2 Created:1,Shipped:1", "3 Created:1,Amount:99.99,Shipped:1", "Compile Error", "3 Amount:99.99,Created:1,Shipped:1"],
    correct: 1,
    explanation: "OrderCreated has 2 subscribers. OrderShipped has 1. Publish OrderCreated  2 handlers run: 'Created:1', 'Amount:99.99'. Publish OrderShipped  1 handler: 'Shipped:1'. Total 3 log entries.",
    whyWrong: ["OrderCreated has 2 handlers.", "Event store with type-keyed handlers is valid.", "Handlers called in subscription order: Created first, then Amount.  ---"],
    tip: ""
  },
  {
    question: "This pattern signature suggests:",
    code: "static T With<T, TProp>(T obj, Expression<Func<T,TProp>> prop, TProp value) \n    where T : new() { /* reflection/expression magic */ }",
    options: ["Standard property access", "Immutable update via expression tree", "Compile Error  Expression<Func> in method", "Same as records with"],
    correct: 1,
    explanation: "Expression<Func<T,TProp>> captures property selector as expression tree (not just delegate). Combined with `where T : new()` for copying, this implements immutable update  create copy of T with specified property changed. More flexible than record `with`  works with classes.",
    whyWrong: ["Expression tree allows inspection of which property, not just its value.", "Expression<Func<T,TProp>> as parameter is valid.", "Manually implemented for classes  record `with` is built-in for records.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "class WeakEventManager<TArgs> {\n    List<WeakReference<Action<TArgs>>> _listeners = new();\n    public void Subscribe(Action<TArgs> handler) =>\n        _listeners.Add(new WeakReference<Action<TArgs>>(handler));\n    public void Raise(TArgs args) {\n        _listeners.RemoveAll(wr => !wr.TryGetTarget(out _));\n        foreach(var wr in _listeners)\n            if(wr.TryGetTarget(out var h)) h(args);\n    }\n}\nvar mgr = new WeakEventManager<string>();\nAction<string> handler = s => Console.Write(s + \" \");\nmgr.Subscribe(handler);\nmgr.Raise(\"First\");\nhandler = null;\nGC.Collect();\nGC.WaitForPendingFinalizers();\nmgr.Raise(\"Second\");\nConsole.Write(\"Done\");",
    options: ["First Second Done", "First Done", "First First Done", "Compile Error"],
    correct: 1,
    explanation: "WeakReference allows GC to collect referenced object. First Raise: handler alive  'First'. `handler = null` removes only strong reference. GC.Collect collects the Action. Second Raise: WeakReference is dead  no handler called  cleanup. 'Done' prints. Weak events prevent memory leaks from event subsc",
    whyWrong: ["After GC, weak reference is dead  handler not called.", "Only one Raise succeeds.", "WeakReference<T> is valid.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "using System.Runtime.CompilerServices;\nclass Awaitable {\n    bool _done = false;\n    public Awaiter GetAwaiter() => new Awaiter(this);\n    public class Awaiter : INotifyCompletion {\n        Awaitable _a;\n        public Awaiter(Awaitable a) { _a=a; }\n        public bool IsCompleted => _a._done;\n        public void OnCompleted(Action continuation) => continuation();\n        public int GetResult() { _a._done=true; return 42; }\n    }\n}\nasync Task<int> M() {\n    return await new Awaitable();\n}\nConsole.Write(await M());",
    options: ["Compile Error", "42", "0", "Runtime Error"],
    correct: 1,
    explanation: "C# await works on ANY type with `GetAwaiter()` returning an awaiter with `IsCompleted`, `OnCompleted`, and `GetResult()`. This is the awaiter pattern  custom awaitables. `GetResult()` returns 42. Not limited to Task  you can await any properly implemented type.",
    whyWrong: ["Custom awaitables are valid C#  not limited to Task.", "GetResult returns 42.", "Awaiter pattern correctly implemented.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "static class FP {\n    public static Func<B,C> Compose<A,B,C>(Func<A,B> f, Func<B,C> g) => a => g(f(a));\n    public static Func<A,C> AndThen<A,B,C>(this Func<A,B> f, Func<B,C> g) => Compose(f,g);\n}\nFunc<int,int> times2 = x => x * 2;\nFunc<int,string> toStr = x => $\"[{x}]\";\nFunc<string,string> upper = s => s.ToUpper();\n\nvar pipeline = times2.AndThen(toStr).AndThen(upper);\nConsole.Write(pipeline(5));",
    options: ["[5]", "[10]", "[10]", "Compile Error"],
    correct: 2,
    explanation: "times2(5)=10. toStr(10)='[10]'. upper('[10]')='[10]' (brackets and digits unchanged by ToUpper). Functional composition via extension methods  pipeline style.",
    whyWrong: ["times2 applied first  10, not 5.", "upper applied  '[10]' (no change since no letters).", "Generic Compose and AndThen with extension method is valid.  ---"],
    tip: ""
  },
  {
    question: "Output?",
    code: "// This is the last and hardest question\nclass Scheduler {\n    PriorityQueue<Action, int> _queue = new();\n    public void Schedule(Action task, int priority) => _queue.Enqueue(task, priority);\n    public void RunAll() {\n        while(_queue.Count > 0) {\n            var task = _queue.Dequeue();\n            task();\n        }\n    }\n}\nvar sched = new Scheduler();\nsched.Schedule(() => Console.Write(\"Low \"), 10);\nsched.Schedule(() => Console.Write(\"High \"), 1);\nsched.Schedule(() => Console.Write(\"Med \"), 5);\nsched.Schedule(() => Console.Write(\"Critical \"), 0);\nsched.RunAll();",
    options: ["Low High Med Critical", "Critical High Med Low", "High Med Low Critical", "Compile Error"],
    correct: 1,
    explanation: "`PriorityQueue<T,TPriority>` (C# 10+) dequeues element with LOWEST priority value first (min-heap). Priorities: Critical=0, High=1, Med=5, Low=10. Dequeue order: 0Critical, 1High, 5Med, 10Low.",
    whyWrong: ["PriorityQueue is min-heap  lowest value dequeued first.", "Critical (0) comes before High (1).", "PriorityQueue<TElement,TPriority> is valid .NET 6+.  ---"],
    tip: ""
  }
];

const allPatternQuestions = [...patternBatch1, ...patternBatch2, ...patternBatch3, ...patternBatch4, ...patternBatch5, ...patternBatch6, ...patternBatch7, ...patternBatch8, ...patternBatch9, ...patternBatch10];
