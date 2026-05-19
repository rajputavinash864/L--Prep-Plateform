// C# / .NET Fundamentals Questions - Part 1
const csharpQuestions = [
  {
    question: "What is a 'using' directive used for in C#?",
    options: ["Creating an object", "Referencing namespaces", "Organizing a collection of classes", "All of the above"],
    correct: 1,
    explanation: "The 'using' directive is used to reference namespaces so you don't have to write the fully qualified name every time. For example: 'using System;' lets you write Console.WriteLine() instead of System.Console.WriteLine().",
    whyWrong: ["using does not create objects — 'new' keyword creates objects.", "using does not organize classes — namespaces do that.", "Only option B is correct."],
    tip: "using directive = import namespace. using statement (with braces) = resource management (IDisposable)."
  },
  {
    question: "Which operator or keyword is used to implement an interface in a class?",
    options: ["Colon (:) Symbol", "Implements Keyword", "Extends Keyword", "Inherit Keyword"],
    correct: 0,
    explanation: "In C#, the colon (:) is used to implement an interface or inherit from a base class. Example: class MyClass : IMyInterface { }. Unlike Java which uses 'implements' and 'extends', C# uses only ':'.",
    whyWrong: ["'implements' is Java syntax, not C#.", "'extends' is Java syntax for inheritance, not C#.", "'inherit' is not a C# keyword."],
    tip: "C# uses ':' for BOTH inheritance and interface implementation. Java uses 'extends' and 'implements' separately."
  },
  {
    question: "What is the function of CLR? (Select the best option)",
    options: ["Compilation of MSIL code into native executable code", "Playing a central role in making C# robust", "Defining the .NET platform", "None of the above"],
    correct: 0,
    explanation: "CLR (Common Language Runtime) is the execution engine of .NET. Its primary function is to compile MSIL (Microsoft Intermediate Language) / IL code into native machine code using the JIT (Just-In-Time) compiler at runtime.",
    whyWrong: ["Option B is vague — CLR does more than just make C# robust.", "Option C — CLR runs on the .NET platform, it doesn't define it.", "Option A is the most accurate and specific answer."],
    tip: "CLR = runtime engine. JIT = part of CLR that compiles IL to native code. MSIL/IL = intermediate language produced by C# compiler."
  },
  {
    question: "Which of the following provides Automatic Memory Management and resolves Memory Leaks?",
    options: ["Security engine", "Garbage collector", "JIT compiler", "Debugger"],
    correct: 1,
    explanation: "The Garbage Collector (GC) in .NET automatically manages memory by tracking object references and freeing memory for objects that are no longer reachable. This eliminates memory leaks and dangling pointer issues.",
    whyWrong: ["Security engine handles code access security, not memory.", "JIT compiler converts IL to native code, not memory management.", "Debugger is for finding bugs, not memory management."],
    tip: "GC = automatic memory management. Call GC.Collect() to force collection. Use Dispose() for unmanaged resources."
  },
  {
    question: "Which of the following statements is correct about namespaces in C#.NET?",
    options: ["Only A and B", "Only A", "Only C", "C, D, & E", "Only D & E"],
    correct: 2,
    explanation: "Only statement C is correct: 'There is no limit on the number of levels while nesting namespaces.' A is wrong (no level limit), B is wrong (namespaces CAN be nested), D is wrong (using is not necessary for inner namespaces), E is wrong (inner namespaces can be in different files).",
    whyWrong: ["A is false — there is no nesting level limit.", "B is false — namespaces can be nested.", "D is false — using statement is not mandatory for nested namespaces.", "E is false — inner namespaces can be in different files."],
    tip: "Namespaces can be nested to any level. No restriction on nesting depth in C#."
  },
  {
    question: "Which feature is automatically handled in managed code but must be explicitly handled in unmanaged code?",
    options: ["Namespaces", "Code signing", "Memory disposal", "Exception handling"],
    correct: 2,
    explanation: "Memory disposal (memory management) is automatically handled by the Garbage Collector in managed code (.NET). In unmanaged code (C/C++), you must explicitly allocate and free memory using malloc/free or new/delete.",
    whyWrong: ["Namespaces are a code organization feature, not runtime management.", "Code signing is a security feature, not automatic in managed code.", "Exception handling exists in both managed and unmanaged code."],
    tip: "Managed code = .NET code with GC. Unmanaged code = native C/C++ where you manage memory manually."
  },
  {
    question: "Which of the following statements are TRUE about the .NET CLR? (1-language neutral, 2-memory protection, 3-managed apps, 4-GC, 5-unmanaged apps)",
    options: ["Only 1 and 2", "Only 1, 2 and 4", "1, 2, 3, 4", "Only 4 and 5", "Only 3 and 4"],
    correct: 2,
    explanation: "Statements 1, 2, 3, and 4 are all TRUE about CLR: (1) Language-neutral — supports C#, VB.NET, F# etc. (2) Memory protection — prevents unauthorized memory access. (3) Runs managed applications. (4) Resources are garbage collected. Statement 5 is FALSE — CLR runs managed apps, not unmanaged apps.",
    whyWrong: ["Only 1 and 2 misses statements 3 and 4.", "Only 1, 2, 4 misses statement 3.", "Statement 5 is false — CLR does NOT run unmanaged apps.", "Only 3 and 4 misses statements 1 and 2."],
    tip: "CLR does NOT run unmanaged applications. Unmanaged code runs directly on the OS without CLR."
  },
  {
    question: "Which namespace provides classes that allow you to debug your application step by step?",
    options: ["System", "System.Debug", "System.Object", "System.Diagnostics", "System.Security"],
    correct: 3,
    explanation: "System.Diagnostics namespace contains classes for debugging and tracing: Debug, Trace, Debugger, Process, EventLog, PerformanceCounter, etc. Use Debug.WriteLine() for debug output.",
    whyWrong: ["System is the root namespace with basic types.", "System.Debug does not exist as a namespace.", "System.Object is the base class, not a namespace for debugging.", "System.Security is for security features."],
    tip: "System.Diagnostics = debugging and tracing. Contains Debug, Trace, Process, EventLog classes."
  },
  {
    question: "Which of the following correctly declares and initializes an array in C#?",
    options: ["char myList[] = ['a', 'b', 'c']", "char[] myList = {'a', 'b', 'c'}", "char myList[] = {a; b; c}", "char myList[] = {'a', 'b', 'c'}"],
    correct: 1,
    explanation: "In C#, the correct syntax is: type[] name = {values}. The brackets [] go after the type, not after the variable name. Initialization uses curly braces {}, not square brackets [].",
    whyWrong: ["Square brackets after variable name is C/C++ style, not C#.", "Semicolons inside braces is invalid syntax.", "Option D has brackets after variable name — invalid in C#."],
    tip: "C# array syntax: type[] name = {val1, val2}; OR type[] name = new type[size]; Brackets ALWAYS after type!"
  },
  {
    question: "What is the size of the 'long' data type in C#?",
    options: ["16 bits", "32 bits", "64 bits", "128 bits", "256 bits"],
    correct: 2,
    explanation: "In C#, 'long' (System.Int64) is a 64-bit signed integer. Range: -9,223,372,036,854,775,808 to 9,223,372,036,854,775,807. 'int' is 32-bit, 'short' is 16-bit, 'byte' is 8-bit.",
    whyWrong: ["16 bits = short", "32 bits = int", "128 bits = decimal (96-bit mantissa)", "256 bits — no standard C# type"],
    tip: "C# sizes: byte=8, short=16, int=32, long=64, float=32, double=64, decimal=128."
  }
];

// Part 2 - appended
const csharpQuestions2 = [
  {
    question: "Which of the following CANNOT be used as an underlying data type for an enum in C#.NET?",
    options: ["byte", "short", "int", "float"],
    correct: 3,
    explanation: "Enums in C# can only use integral types as their underlying type: byte, sbyte, short, ushort, int, uint, long, ulong. Float and double are NOT allowed because enums represent named integer constants.",
    whyWrong: ["byte is valid for enum: enum Color : byte { Red, Green }", "short is valid for enum.", "int is the default underlying type for enum."],
    tip: "Enum underlying types: byte, sbyte, short, ushort, int (default), uint, long, ulong. NO float, double, decimal, char!"
  },
  {
    question: "Which of the following statements is correct about constructors in C#.NET?",
    options: ["A constructor cannot be declared as private", "A constructor cannot be overloaded", "A constructor can be a static constructor", "A constructor cannot access static data"],
    correct: 2,
    explanation: "A constructor CAN be static. A static constructor initializes static members of a class and is called automatically before the first instance is created or any static member is accessed. It has no parameters and no access modifier.",
    whyWrong: ["Constructors CAN be private — used in Singleton pattern.", "Constructors CAN be overloaded — multiple constructors with different parameters.", "Constructors CAN access static data."],
    tip: "Static constructor: no access modifier, no parameters, called once automatically. Used to initialize static fields."
  },
  {
    question: "Predict the output:\nclass BaseClass { public BaseClass() { Console.WriteLine(\"BaseClass constructor called\"); } }\nclass DerivedClass:BaseClass { public DerivedClass() { Console.WriteLine(\"DerivedClass constructor called\"); } }\nDerivedClass ObjectB = new DerivedClass();",
    options: ["BaseClass constructor called\nDerivedClass constructor called", "DerivedClass constructor called\nBaseClass constructor called", "BaseClass constructor called", "DerivedClass constructor called"],
    correct: 0,
    explanation: "When a derived class object is created, the BASE class constructor is called FIRST, then the derived class constructor. This is because the base class must be fully initialized before the derived class can use it.",
    whyWrong: ["Derived constructor does NOT run first — base always runs first.", "Only base constructor output is incomplete.", "Only derived constructor output is incomplete."],
    tip: "Constructor call order: Base class first → Derived class second. Always! This is a very common exam question."
  },
  {
    question: "Given ClassA and ClassB (ClassB inherits ClassA), what is the output of: ClassA objB = new ClassB();",
    options: ["ClassA ClassB", "ClassB ClassA", "ClassA", "Compilation error"],
    correct: 0,
    explanation: "Output is 'ClassA ClassB'. When new ClassB() is called, ClassA's constructor runs first (prints 'ClassA '), then ClassB's constructor runs (prints 'ClassB'). The reference type (ClassA) doesn't affect which constructors run.",
    whyWrong: ["ClassB does not run before ClassA — base always first.", "Only ClassA would be incomplete.", "No compilation error — ClassA reference can hold ClassB object (polymorphism)."],
    tip: "ClassA ref = new ClassB() is valid polymorphism. Constructor order is still Base→Derived."
  },
  {
    question: "To get output '9 13' from the Derived class (where Derived.i=9, BaseClass.i=13), which statement should be added to fun()?",
    options: ["Console.WriteLine(i + \" \" + this.i)", "Console.WriteLine(base.i + \" \" + i)", "Console.WriteLine(i + \" \" + base.i)", "Console.WriteLine(mybase.i + \" \" + i)"],
    correct: 2,
    explanation: "To print '9 13': first print the derived class i (=9), then the base class i (=13). 'i' refers to the derived class field (9), 'base.i' refers to the base class field (13). So: Console.WriteLine(i + \" \" + base.i) prints '9 13'.",
    whyWrong: ["this.i is same as i — both refer to derived class field (9), would print '9 9'.", "base.i + \" \" + i would print '13 9', not '9 13'.", "'mybase' is not a valid C# keyword — 'base' is correct."],
    tip: "'base' keyword accesses base class members. 'this' accesses current class members. 'mybase' does NOT exist in C#."
  },
  {
    question: "Which of the following statements is correct about virtual methods?",
    options: ["Static methods can be virtual", "Abstract methods can be virtual", "It is necessary to override a virtual method", "Names and signatures of override method must match the virtual method"],
    correct: 3,
    explanation: "When overriding a virtual method, the override method MUST have the same name, return type, and parameter signature as the virtual method. This is the fundamental rule of method overriding.",
    whyWrong: ["Static methods CANNOT be virtual — virtual requires instance dispatch.", "Abstract methods are implicitly virtual but they are abstract, not just virtual.", "It is NOT necessary to override a virtual method — it's optional."],
    tip: "virtual = can be overridden (optional). abstract = MUST be overridden. static = cannot be virtual."
  },
  {
    question: "What is the default access specifier for a top-level class (not nested) in C#?",
    options: ["Public", "Private", "Protected", "Internal", "Default"],
    correct: 3,
    explanation: "The default access modifier for a top-level class in C# is 'internal'. This means the class is accessible only within the same assembly. If you don't specify an access modifier, it defaults to internal.",
    whyWrong: ["Public must be explicitly specified.", "Private is not valid for top-level classes.", "Protected is not valid for top-level classes.", "'Default' is not an access modifier name in C#."],
    tip: "Default access: top-level class = internal, class members = private, interface members = public."
  },
  {
    question: "Which collection enforces type safety?",
    options: ["Queue", "Hashtable", "ArrayList", "List<T>"],
    correct: 3,
    explanation: "List<T> is a generic collection that enforces type safety at compile time. You can only add objects of type T. Non-generic collections like ArrayList, Queue, Hashtable store objects as 'object' type — no type safety.",
    whyWrong: ["Queue is non-generic — stores objects, no type safety.", "Hashtable is non-generic — stores key-value pairs as objects.", "ArrayList is non-generic — stores objects, requires casting."],
    tip: "Generic collections (List<T>, Dictionary<K,V>, Queue<T>) = type safe. Non-generic (ArrayList, Hashtable) = not type safe."
  },
  {
    question: "For a collection that uses strongly typed members and processes Order objects in FIFO order, which should you use?",
    options: ["Queue<T>", "SortedList", "LinkedList<T>", "HashTable", "Array<T>"],
    correct: 0,
    explanation: "Queue<T> is a generic (type-safe) FIFO (First-In-First-Out) collection. It's perfect for processing items in the order they were added. Enqueue() adds to back, Dequeue() removes from front.",
    whyWrong: ["SortedList sorts by key — not FIFO.", "LinkedList<T> is a doubly-linked list — not specifically FIFO.", "HashTable is non-generic and not FIFO.", "Array<T> does not exist in C#."],
    tip: "FIFO = Queue<T>. LIFO = Stack<T>. Key-value = Dictionary<K,V>. Sorted = SortedList<K,V>."
  },
  {
    question: "PayrollProcessor needs to support iteration AND release database connections. Which two interfaces should you implement?",
    options: ["IEquatable", "IEnumerable", "IDisposable", "IComparable"],
    correct: [1, 2],
    explanation: "IEnumerable enables iteration (foreach support) over the collection. IDisposable enables releasing unmanaged resources (like database connections) via the Dispose() method and the 'using' statement.",
    whyWrong: ["IEquatable is for equality comparison, not iteration or resource release.", "IComparable is for sorting/comparison, not iteration or resource release."],
    tip: "IEnumerable = foreach support. IDisposable = release resources (DB connections, file handles). Both needed here!"
  },
  {
    question: "Under what permissions do delegates run?",
    options: ["Caller's permission", "Declarer's permission", "Most strict permission available", "Least strict permission available", "No permission required"],
    correct: 0,
    explanation: "Delegates run under the permissions of the CALLER, not the declarer. This means the security context of the code that invokes the delegate determines what operations are permitted.",
    whyWrong: ["Declarer's permission is incorrect — it's the caller's permission.", "Most strict permission is incorrect.", "Least strict permission is incorrect.", "Delegates do require permissions — they run under caller's permissions."],
    tip: "Delegates run under CALLER's permission. This is a security concept — the invoker's context applies."
  },
  {
    question: "The class that encapsulates event information should be derived from:",
    options: ["System.EventHandler", "System.Delegate", "System.EventArgs", "System.ComponentModel.EventDescriptor", "None of the above"],
    correct: 2,
    explanation: "Custom event argument classes should inherit from System.EventArgs. This is the standard .NET convention. Example: public class MyEventArgs : EventArgs { public string Message { get; set; } }",
    whyWrong: ["System.EventHandler is the delegate type for events, not the args class.", "System.Delegate is the base for all delegates.", "System.ComponentModel.EventDescriptor is for component model metadata."],
    tip: "Event pattern: EventArgs subclass for data, EventHandler<T> delegate, event keyword to declare."
  },
  {
    question: "Analyze: delegate int Example(int j); Example Multiply = x => x * x; Console.WriteLine(Multiply(4));",
    options: ["2", "4", "8", "16"],
    correct: 3,
    explanation: "The lambda x => x * x squares the input. Multiply(4) = 4 * 4 = 16. The delegate takes an int and returns an int (x * x).",
    whyWrong: ["2 is not 4*4.", "4 is the input, not the output.", "8 would be 4*2, not 4*4."],
    tip: "x => x * x means: take x, return x squared. Multiply(4) = 4² = 16."
  },
  {
    question: "Predict output:\nDelegateDemo fun1 = new DelegateDemo(Method1);\nfun1 += new DelegateDemo(Method2);\nfun1(1,2);",
    options: ["Method 1\nMethod 2", "Method 2\nMethod 1", "Method 1", "Method 2"],
    correct: 0,
    explanation: "Multicast delegates invoke all methods in the invocation list in the ORDER they were added. Method1 was added first, Method2 second. So output is: Method 1 (newline) Method 2.",
    whyWrong: ["Method 2 first is wrong — delegates invoke in order of addition.", "Only Method 1 is wrong — both are invoked.", "Only Method 2 is wrong — both are invoked."],
    tip: "Multicast delegate: += adds to invocation list. Methods called in ORDER of addition. -= removes a method."
  },
  {
    question: "You need a delegate for a method that accepts an integer parameter and returns an integer. Which type should you use?",
    options: ["Action<int>", "Action<int,int>", "Func<int,int>", "Func<int>"],
    correct: 2,
    explanation: "Func<int,int> represents a method that takes one int parameter and returns an int. Func's last type parameter is always the return type. Action delegates return void.",
    whyWrong: ["Action<int> takes int but returns void — no return value.", "Action<int,int> takes two ints but returns void.", "Func<int> takes no parameters and returns int."],
    tip: "Func<T,TResult>: last type = return type. Action<T>: always returns void. Func<int,int> = takes int, returns int."
  },
  {
    question: "Which element is NOT required if you need a custom class to raise an event?",
    options: ["A delegate for the event", "A Handler for Event", "A method to add an event handler", "A class raising the event"],
    correct: 1,
    explanation: "A 'Handler for Event' (event handler method in the subscribing class) is NOT required in the class that RAISES the event. The raising class needs: a delegate, an event declaration, and a method to raise it. The handler is in the subscribing class.",
    whyWrong: ["A delegate IS required — it defines the event signature.", "A method to add event handler IS required (the event keyword provides this).", "A class raising the event IS required — that's the class we're building."],
    tip: "Event raising class needs: delegate + event declaration + raise method. Handler is in the SUBSCRIBER class."
  },
  {
    question: "Your application requests FileIOPermission but it is denied. Which exception is thrown?",
    options: ["IOException", "SecurityException", "ArgumentException", "VerificationException"],
    correct: 1,
    explanation: "When a code access security permission (like FileIOPermission) is denied, a SecurityException is thrown. This is different from IOException which is thrown for I/O errors like file not found.",
    whyWrong: ["IOException is for I/O errors (file not found, disk full), not permission denial.", "ArgumentException is for invalid method arguments.", "VerificationException is for type safety verification failures."],
    tip: "Permission denied = SecurityException. File not found = FileNotFoundException (IOException). Invalid arg = ArgumentException."
  },
  {
    question: "You want to modify a file while allowing other users to view it. Which permission should you use?",
    options: ["FileAccess.Read", "FileAccess.Write", "FileShare.Read", "FileShare.Inheritable", "FileShare.None"],
    correct: 2,
    explanation: "FileShare.Read allows other processes to open the file for reading while you have it open for writing. FileShare controls what OTHER processes can do with the file. FileAccess controls what YOU can do.",
    whyWrong: ["FileAccess.Read is for your own access mode, not sharing.", "FileAccess.Write is your own write access, not sharing.", "FileShare.Inheritable allows child processes to inherit the handle.", "FileShare.None prevents all other access."],
    tip: "FileAccess = your own access (Read/Write/ReadWrite). FileShare = what others can do (Read/Write/None)."
  },
  {
    question: "Which of the following is the correct syntax for a Generic class with a constraint?",
    options: ["Class GenericClass<T> where T : constraint { }", "Class GenericClass<T> T : constraint { }", "Class GenericClass<T> constraint T : { }", "Class GenericClass<T> where constraint T : { }"],
    correct: 0,
    explanation: "The correct syntax for a generic class with a constraint is: class ClassName<T> where T : constraint { }. The 'where' keyword introduces the constraint clause.",
    whyWrong: ["Missing 'where' keyword — constraint won't be recognized.", "Wrong order — 'constraint' before 'T' is invalid.", "Wrong order — 'where constraint T' is invalid syntax."],
    tip: "Generic constraint syntax: class MyClass<T> where T : SomeClass { } OR where T : new() OR where T : struct"
  },
  {
    question: "For Generic<T> with T i = Field + 1, what happens when Generic<int> is used?",
    options: ["Addition will produce result 1", "Result is system-dependent", "Program will generate run-time exception", "Compiler will report an error: Operator '+' is not defined for types T and int", "None of the above"],
    correct: 3,
    explanation: "The compiler reports an error because T is a generic type parameter and the '+' operator is not defined for all possible types T. Even though we use Generic<int>, the compiler checks the generic class definition where T is unconstrained.",
    whyWrong: ["Addition won't produce 1 — compiler error prevents compilation.", "Not system-dependent — it's a compile-time error.", "Not a runtime exception — it fails at compile time."],
    tip: "Generic type T cannot use arithmetic operators unless constrained. Use where T : struct or custom interface."
  },
  {
    question: "For MyContainer<T> where T: IComparable, which statements are valid? (1-type must implement IComparable, 2-type must be IComparable, 4-requirement is called constraint)",
    options: ["1 and 2 Only", "1, 2 and 3 Only", "1 and 4 Only", "All of the above", "None of the above"],
    correct: 2,
    explanation: "Statements 1 and 4 are valid. (1) The type argument must implement IComparable — TRUE. (4) This requirement is called a 'constraint' — TRUE. Statement 2 is slightly different (must BE IComparable vs implement it). Statement 3 is false — no compiler error.",
    whyWrong: ["Statement 2 is slightly imprecise — the type implements IComparable, it doesn't have to BE IComparable.", "Statement 3 is false — this is valid code, no compiler error.", "Not all statements are valid."],
    tip: "Generic constraint = 'where T : SomeType'. The requirement on T is called a CONSTRAINT."
  },
  {
    question: "Which of the following are reference types in C#?",
    options: ["String only", "DateTime only", "String and Object", "int only"],
    correct: 2,
    explanation: "String and Object are reference types in C#. Reference types are stored on the heap. Value types (int, DateTime, bool, struct, enum) are stored on the stack. String is special — it's immutable but is a reference type.",
    whyWrong: ["DateTime is a struct — it's a value type.", "int is a value type (System.Int32 is a struct).", "Only String and Object from the options are reference types."],
    tip: "Reference types: class, string, object, interface, delegate, array. Value types: int, float, bool, char, struct, enum."
  },
  {
    question: "Which method is automatically called by the Garbage Collection mechanism when an object goes out of scope?",
    options: ["Finalize()", "Dispose()", "Erase()", "Nullify()"],
    correct: 0,
    explanation: "Finalize() (the destructor ~ClassName()) is automatically called by the GC before an object is collected. Dispose() must be called explicitly (or via 'using' statement). Erase() and Nullify() don't exist.",
    whyWrong: ["Dispose() must be called explicitly — it's not automatic.", "Erase() does not exist in C#.", "Nullify() does not exist in C#."],
    tip: "Finalize() = called by GC automatically. Dispose() = called explicitly for unmanaged resources. Use 'using' statement to auto-call Dispose()."
  },
  {
    question: "By which of the following ways can parameters be passed to a method in C#?",
    options: ["By Value only", "By Value and By Ref", "By Value, By Ref, and By Out", "By Value, By Ref, By Out, and By Pointer"],
    correct: 2,
    explanation: "C# supports three standard parameter passing modes: By Value (default — copy of value), By Ref (ref keyword — reference to original), By Out (out keyword — must be assigned in method). Pointers exist in unsafe code but are not standard.",
    whyWrong: ["By Value alone is incomplete.", "By Value and Ref misses 'out'.", "By Pointer is only in unsafe context — not a standard parameter passing mode."],
    tip: "Parameter modes: value (default), ref (must be initialized before), out (must be assigned inside method), params (variable args)."
  },
  {
    question: "State True or False: Hashing is the process of mapping binary data of variable length to fixed size binary data.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. Hashing converts input data of any size into a fixed-size output (hash/digest). For example, SHA256 always produces a 256-bit hash regardless of input size. This is used for data integrity verification and password storage.",
    whyWrong: ["FALSE is incorrect — the definition is accurate."],
    tip: "Hashing: variable input → fixed output. One-way (cannot reverse). Used for passwords, data integrity. SHA256, MD5 are hash algorithms."
  },
  {
    question: "Consider two ways to implement Serialization: 1) [Serializable] attribute, 2) Implementing ISerializable interface. Which statements are true?",
    options: ["Statement 1 True, Statement 2 False", "Statement 1 True, Statement 2 True", "Statement 1 False, Statement 2 True", "Statement 1 False, Statement 2 False"],
    correct: 1,
    explanation: "Both are TRUE. [Serializable] attribute marks a class for automatic serialization. ISerializable interface gives you full control over the serialization/deserialization process by implementing GetObjectData() and a special constructor.",
    whyWrong: ["Statement 2 is also true — ISerializable gives custom control.", "Statement 1 is also true — [Serializable] is a valid way.", "Both are valid serialization approaches."],
    tip: "[Serializable] = automatic. ISerializable = custom control. Both are valid. BinaryFormatter, XmlSerializer, JsonSerializer are serializers."
  },
  {
    question: "State True or False: Parameter type should be provided in Anonymous method and it should have a block of code.",
    options: ["TRUE", "FALSE"],
    correct: 1,
    explanation: "FALSE. In anonymous methods, parameter types are OPTIONAL — you can omit them if the delegate signature is clear. Also, anonymous methods don't require a block of code in all cases. Lambda expressions are the modern replacement.",
    whyWrong: ["TRUE is incorrect — parameter types are optional in anonymous methods."],
    tip: "Anonymous method: delegate(int x) { return x*2; }. Lambda: x => x*2. Parameter types optional in anonymous methods."
  },
  {
    question: "Which is the correct representation of an expression-bodied destructor?",
    options: ["~Product() => Console.WriteLine(\"Expression bodied destructor\")", "~Product() = Console.WriteLine(\"Expression bodied destructor\")", "~Product() -> Console.WriteLine(\"Expression bodied destructor\")", "~Product() = {Console.WriteLine(\"Expression bodied destructor\");}"],
    correct: 0,
    explanation: "Expression-bodied members use the => (fat arrow) syntax. The destructor ~Product() => Console.WriteLine(...) is the correct expression-bodied form. This is C# 7+ syntax.",
    whyWrong: ["Single = is assignment, not expression body.", "-> is C/C++ pointer member access, not C# expression body.", "= with braces is not valid C# syntax."],
    tip: "Expression-bodied syntax uses =>. Works for methods, properties, constructors, destructors in C# 6/7+."
  },
  {
    question: "Predict the output:\nArrayList data = new ArrayList() { 5, 10, 15, 20 };\nint sum = 0;\nforeach(var d in data) sum += d;\nConsole.WriteLine(sum);",
    options: ["50", "30", "45", "Compilation Error"],
    correct: 0,
    explanation: "5 + 10 + 15 + 20 = 50. The ArrayList stores integers (boxed as objects). The foreach iterates all 4 elements and adds them. sum = 0+5+10+15+20 = 50.",
    whyWrong: ["30 = 5+10+15 (missing 20).", "45 = 1+2+...+9 (wrong values).", "No compilation error — ArrayList supports object iteration."],
    tip: "ArrayList stores objects (boxing). foreach with var works. 5+10+15+20 = 50."
  },
  {
    question: "State True or False: Try block should be followed by at least one catch block or finally block.",
    options: ["TRUE", "FALSE", "Can't Say", "May be"],
    correct: 0,
    explanation: "TRUE. In C#, a try block MUST be followed by at least one catch block OR a finally block (or both). A try block alone without catch or finally is a compile error.",
    whyWrong: ["FALSE is incorrect — try alone is a compile error.", "Can't Say is incorrect — this is a definitive rule.", "May be is incorrect — it's always required."],
    tip: "try must have: catch, finally, or both. try alone = compile error. finally always executes (even if exception thrown)."
  },
  {
    question: "Which variable declarations will produce a COMPILATION ERROR?\nCircle obj1 = new Square();\nIShape obj2 = new Square();\nSquare obj3 = new Square();\nIShape obj4 = new IShape();",
    options: ["obj1 only", "obj1 and obj2", "obj1 and obj4", "obj4 only"],
    correct: 2,
    explanation: "obj1 fails: Circle and Square both implement IShape but are unrelated — you can't assign Square to Circle reference. obj4 fails: you cannot instantiate an interface (new IShape() is invalid). obj2 and obj3 are valid.",
    whyWrong: ["Only obj1 misses obj4.", "obj2 is valid — IShape ref = new Square() is correct polymorphism.", "obj4 alone misses obj1."],
    tip: "Cannot instantiate interfaces (new IInterface() = error). Cannot assign unrelated class objects even if they share an interface."
  },
  {
    question: "Consider: interface IA{} interface IB{} class C: IA, IB {}. Which statement is correct?",
    options: ["Yes, a class can implement two interfaces", "No, class cannot have two base interfaces", "No, Multiple inheritance is not allowed in C#", "No, private class cannot implement two interfaces"],
    correct: 0,
    explanation: "YES, a class CAN implement multiple interfaces in C#. C# doesn't support multiple class inheritance, but multiple interface implementation is fully supported. class C : IA, IB is perfectly valid.",
    whyWrong: ["A class CAN have multiple base interfaces.", "Multiple interface implementation IS allowed — only multiple class inheritance is not.", "The class is not private — it's internal (default)."],
    tip: "C# allows: multiple interface implementation. C# does NOT allow: multiple class inheritance. Interfaces = multiple OK!"
  },
  {
    question: "Which statement about abstract classes in C# is INCORRECT?",
    options: ["An abstract class can contain non-abstract methods", "An abstract class can contain all abstract methods", "An abstract class can contain properties", "We can instantiate an abstract class", "An abstract class can be used as base class"],
    correct: 3,
    explanation: "We CANNOT instantiate an abstract class. Abstract classes are incomplete by design — they may have abstract methods without implementation. You must create a concrete subclass to instantiate.",
    whyWrong: ["Abstract classes CAN have non-abstract (concrete) methods.", "Abstract classes CAN have all abstract methods.", "Abstract classes CAN have properties.", "Abstract classes CAN be used as base classes — that's their purpose."],
    tip: "Abstract class: cannot instantiate, can have abstract + concrete members, must be inherited. Abstract method: no body, must be overridden."
  }
];

// Merge all questions
const allCsharpQuestions = [...csharpQuestions, ...csharpQuestions2];


// ---- ADDITIONAL C# QUESTIONS (from source audit) ----
const csharpQuestionsExtra = [
  {
    question: "Identify the INCORRECT statement about Attributes in C#:",
    options: [
      "Attributes are used to mark or store metadata about the code in assembly",
      "We can apply only one attribute to a target",
      "In .NET an Attribute is a sub class of System.Attribute",
      "Attributes can be applied to various code parts in .NET and are called Targets"
    ],
    correct: 1,
    explanation: "The INCORRECT statement is: 'We can apply only one attribute to a target.' In C#, you CAN apply MULTIPLE attributes to a single target. Example: [Serializable][Obsolete] class MyClass {}. Multiple attributes are fully supported.",
    whyWrong: [
      "TRUE — Attributes do store metadata in the assembly.",
      "TRUE — All .NET attributes inherit from System.Attribute.",
      "TRUE — Attributes can be applied to classes, methods, properties, fields (called targets)."
    ],
    tip: "Multiple attributes CAN be applied to one target. [Attr1][Attr2] or [Attr1, Attr2]. This is a common trick question!"
  },
  {
    question: "Identify true/false w.r.t. TraceSource: 1) TraceSource class is identified by the name of a source. 2) TraceSource defines tracing methods but does not actually provide any specific mechanism for generating and storing tracing data.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is True, Statement 2 is True",
      "Statement 1 is False, Statement 2 is True",
      "Statement 1 is False, Statement 2 is False"
    ],
    correct: 1,
    explanation: "Both are TRUE. TraceSource is identified by a name string passed to its constructor. TraceSource defines the tracing API but the actual output mechanism is provided by TraceListeners (TextWriterTraceListener, EventLogTraceListener, etc.).",
    whyWrong: [
      "Statement 2 is also true — TraceSource delegates actual output to TraceListeners.",
      "Statement 1 is also true — TraceSource is named.",
      "Both are true."
    ],
    tip: "TraceSource = named tracing source. TraceListener = actual output mechanism (file, event log, console)."
  },
  {
    question: "Aarti wants a WPF layout panel that arranges controls to the top, left, bottom, right and remaining space. Which layout should she use?",
    options: ["StackPanel", "Grid", "DockPanel", "WrapPanel"],
    correct: 2,
    explanation: "DockPanel arranges child controls by docking them to the edges (Top, Left, Bottom, Right) and the last child fills the remaining space. This is exactly what Aarti needs.",
    whyWrong: [
      "StackPanel stacks controls horizontally or vertically in a single line.",
      "Grid arranges controls in rows and columns like a table.",
      "WrapPanel arranges controls in a line and wraps to the next line when space runs out."
    ],
    tip: "WPF Layouts: DockPanel=dock to edges, StackPanel=single line stack, Grid=rows+columns, WrapPanel=wrap to next line."
  },
  {
    question: "Which of the following are reference types in C#? (Select all that apply)",
    options: ["String", "DateTime", "Object", "int"],
    correct: [0, 2],
    explanation: "String and Object are reference types stored on the heap. DateTime is a struct (value type). int is System.Int32 which is a struct (value type). String is special — it looks like a value type but is actually a reference type (immutable class).",
    whyWrong: [
      "DateTime is a struct — value type.",
      "int (System.Int32) is a struct — value type."
    ],
    tip: "Reference types: class, string, object, interface, delegate, array. Value types: struct, enum, int, float, bool, char, DateTime."
  },
  {
    question: "Which of the following is the correct way to find the index of the second 's' in the string 'She sells sea shells on the sea-shore'?",
    options: [
      "i = str.SecondIndexOf(\"s\"); j = str.IndexOf(\"s\", i);",
      "i = str.IndexOf(\"s\"); j = str.IndexOf(\"s\", i + 1);",
      "i = str.LastIndexOf(\"s\"); j = str.IndexOf(\"s\", i - 1);",
      "i = str.FirstIndexOf(\"s\"); j = str.IndexOf(\"s\", i + 1);"
    ],
    correct: 1,
    explanation: "To find the second occurrence: first find the first 's' using IndexOf(\"s\"), then find the next 's' starting from i+1 using IndexOf(\"s\", i+1). The overload IndexOf(string, startIndex) searches from startIndex onwards.",
    whyWrong: [
      "SecondIndexOf() does not exist in C#.",
      "LastIndexOf() finds the LAST occurrence, not the second.",
      "FirstIndexOf() does not exist in C#."
    ],
    tip: "IndexOf(str) = first occurrence. IndexOf(str, startIndex) = first occurrence from startIndex. Use i+1 to find next occurrence."
  },
  {
    question: "Which of the following is correct about constructors in C#? (Select best option)",
    options: [
      "A constructor is invoked automatically when a new instance of a class is created",
      "Constructors do not initialize the variables of the newly created object",
      "Constructors are used to remove objects from memory",
      "The constructor method should have a different name than the class name"
    ],
    correct: 0,
    explanation: "A constructor is automatically invoked when you create a new instance using 'new'. Its purpose is to initialize the object's state. It has the same name as the class and no return type.",
    whyWrong: [
      "Constructors DO initialize variables — that's their primary purpose.",
      "Constructors create objects, not remove them. Destructors/Finalize() handle cleanup.",
      "Constructor name MUST match the class name — that's how C# identifies it."
    ],
    tip: "Constructor: same name as class, no return type, called automatically on 'new', used to initialize state."
  },
  {
    question: "Which of the following is a true statement about class relationships?",
    options: [
      "The relationship between a class and its base class is an example of a 'has-a' relationship",
      "The relationship between a class and its base class is an example of an 'is-a' relationship",
      "The relationship between a class and an object referenced by a field is an example of a 'is-a' relationship",
      "None of the above"
    ],
    correct: 1,
    explanation: "Inheritance (base class relationship) is an 'is-a' relationship. Example: Dog IS-A Animal. Composition (a field referencing another object) is a 'has-a' relationship. Example: Car HAS-A Engine.",
    whyWrong: [
      "Inheritance is 'is-a', not 'has-a'. 'has-a' is composition.",
      "A field reference is 'has-a' (composition), not 'is-a'.",
      "Option B is correct."
    ],
    tip: "is-a = inheritance (extends). has-a = composition (contains a field of another type)."
  },
  {
    question: "Predict the output:\nint[] Array1 = new int[2];\nArray1[0] = 23; Array1[1] = 32; Array1[2] = 42;\nforeach (int i in Array1) Console.WriteLine(i);",
    options: ["23\n32\n42", "23\n32", "Throws IndexOutOfRangeException", "No error in the program"],
    correct: 2,
    explanation: "Array1 is declared with size 2 (indices 0 and 1). Trying to assign Array1[2] = 42 throws an IndexOutOfRangeException at runtime because index 2 is out of bounds for an array of size 2.",
    whyWrong: [
      "42 is never printed — exception occurs before foreach.",
      "23 and 32 are never printed — exception occurs at Array1[2] = 42.",
      "There IS an error — IndexOutOfRangeException."
    ],
    tip: "Array of size n has valid indices 0 to n-1. new int[2] has indices 0 and 1 only. Index 2 = IndexOutOfRangeException!"
  },
  {
    question: "Which of the following is true about handling exceptions in C#?",
    options: [
      "The procedure involves try, catch(), and finally statements",
      "In C# it is not possible to throw exceptions programmatically using the 'throws' keyword",
      "If an exception is handled in a catch block, the finally block will be executed",
      "All of the above"
    ],
    correct: 3,
    explanation: "All three are true: (1) try/catch/finally is the exception handling structure. (2) C# uses 'throw' not 'throws' (Java uses 'throws'). (3) finally ALWAYS executes, even after a catch block handles the exception.",
    whyWrong: [
      "Option A alone is incomplete — all three are correct.",
      "Option B alone is incomplete.",
      "Option C alone is incomplete."
    ],
    tip: "C# uses 'throw' (not 'throws'). finally ALWAYS runs. Multiple catch blocks are allowed. All of the above is correct here."
  },
  {
    question: "To ensure the garbage collector does not release an object's resources during a long-running process, which GC method should you use?",
    options: ["WaitForFullGCComplete()", "WaitForFullGCApproach()", "KeepAlive()", "WaitForPendingFinalizers()"],
    correct: 2,
    explanation: "GC.KeepAlive(object) prevents the garbage collector from collecting the specified object until the point where KeepAlive is called. It keeps the object alive (referenced) for the duration of the process.",
    whyWrong: [
      "WaitForFullGCComplete() waits for a full GC to complete — not for keeping objects alive.",
      "WaitForFullGCApproach() notifies when a full GC is approaching.",
      "WaitForPendingFinalizers() waits for finalizers to run — doesn't prevent collection."
    ],
    tip: "GC.KeepAlive(obj) = prevent GC from collecting obj. Used for long-running processes with unmanaged resources."
  },
  {
    question: "Which of the following types CANNOT be used to create generic types?",
    options: ["Interfaces", "Classes", "Methods", "Events", "Delegates"],
    correct: 3,
    explanation: "Events CANNOT be used to create generic types. You can create generic interfaces, classes, methods, and delegates. Generic events are not supported in C#.",
    whyWrong: [
      "Generic interfaces ARE supported: interface IRepo<T> {}",
      "Generic classes ARE supported: class List<T> {}",
      "Generic methods ARE supported: void Swap<T>(ref T a, ref T b) {}",
      "Generic delegates ARE supported: delegate T Func<T>(T arg);"
    ],
    tip: "Generic types: Interfaces ✅, Classes ✅, Methods ✅, Delegates ✅, Events ❌"
  },
  {
    question: "You need a Save<T> method that only allows types inherited from Product AND uses a parameterless constructor. Which signature is correct?",
    options: [
      "public static void Save(Product prodObj) { }",
      "public static void Save<T>(T target) where T:Product { }",
      "public static void Save<T>(T target) where T:new() { }",
      "public static void Save<T>(T target) where T:Product,new() { }"
    ],
    correct: 3,
    explanation: "Two constraints are needed: 'where T:Product' ensures T inherits from Product, and 'where T:new()' ensures T has a parameterless constructor. Both constraints are combined with a comma: where T:Product,new()",
    whyWrong: [
      "Non-generic Save(Product) doesn't allow subclasses with type safety.",
      "where T:Product alone doesn't enforce parameterless constructor.",
      "where T:new() alone doesn't enforce Product inheritance."
    ],
    tip: "Multiple generic constraints: where T : BaseClass, IInterface, new(). new() must always be LAST in the constraint list."
  },
  {
    question: "To make CreateObject<T>() compile where it does 'T obj = new T()', what should you add?",
    options: [
      "Replace line 01 with: public void CreateObject<T>()",
      "Insert at line 02: where T : new()",
      "Replace line 01 with: public Object CreateObject<T>()",
      "Insert at line 02: where T : Object"
    ],
    correct: 1,
    explanation: "To use 'new T()' in a generic method, you must add the constraint 'where T : new()'. This tells the compiler that T is guaranteed to have a parameterless constructor, making 'new T()' valid.",
    whyWrong: [
      "Changing return type to void doesn't fix the new T() issue.",
      "where T : Object doesn't guarantee a parameterless constructor.",
      "Changing return type to Object doesn't fix the new T() issue."
    ],
    tip: "new T() in generic code requires 'where T : new()' constraint. Without it, compiler error: 'T' must be a non-abstract type with a public parameterless constructor."
  }
];

const allCsharpQuestionsComplete = [...allCsharpQuestions, ...csharpQuestions2, ...csharpQuestionsExtra];

// ===== BATCH 1: Missing C# questions from Module1MCQ.pdf =====
const csharpBatch1 = [
  {
    question: "Which of the following can be picked as a feature of assemblies?",
    options: ["No Impact on installation", "Dependent on Version", "Version Independent", "Domain based Application"],
    correct: 2,
    explanation: "Version Independent is a feature of assemblies. Assemblies in .NET support side-by-side versioning — multiple versions of the same assembly can coexist on the same machine without conflict. This eliminates 'DLL Hell'.",
    whyWrong: ["Assemblies DO impact installation — they are the unit of deployment.", "Assemblies are NOT dependent on version — they support version independence.", "Domain based Application is not a feature of assemblies."],
    tip: "Assembly features: self-describing (manifest), versioned, side-by-side execution, security boundary, deployment unit."
  },
  {
    question: "Which of the following is a legal array declaration in C#? (Select best option)",
    options: ["double[] myVariable", "string[] names", "float[] myNumb", "Int[] myScores", "All of the above"],
    correct: 4,
    explanation: "All of the above are legal array declarations in C#. The syntax type[] variableName is valid for any type. double[], string[], float[], and int[] are all valid array declarations.",
    whyWrong: ["double[] is valid.", "string[] is valid.", "float[] is valid.", "int[] is valid — all are correct."],
    tip: "C# array declaration: type[] name; — brackets after type, not after variable name. All primitive and reference types can be arrays."
  },
  {
    question: "Which statement is correct about this code?\npublic int func() { return 1; }\npublic float func() { return 2.4f; }",
    options: [
      "func() is a valid overloaded function",
      "Overloading works only for subroutines not functions",
      "Return value cannot be used to distinguish overloaded functions",
      "The call to i = s1.func() will assign 1 to i"
    ],
    correct: 2,
    explanation: "Return value CANNOT be used to distinguish overloaded methods in C#. Method overloading is based on parameter count, types, or order — NOT return type. Two methods with same name and parameters but different return types cause a compile error.",
    whyWrong: ["func() is NOT valid overloaded — same parameters, different return type is not allowed.", "Overloading works for both methods and functions.", "The call is ambiguous — compiler cannot determine which to call."],
    tip: "Method overloading: must differ in parameter count, type, or order. Return type ALONE cannot distinguish overloads. Compile error if only return type differs."
  },
  {
    question: "Which statement is correct about this class?\nclass Sample { private int i; public Single j;\nprivate void DisplayData() { Console.WriteLine(i + j); }\npublic void ShowData() { Console.WriteLine(i + j); } }",
    options: [
      "DisplayData() cannot be declared as private",
      "DisplayData() cannot access j",
      "ShowData() cannot access i",
      "There is no error in this class"
    ],
    correct: 3,
    explanation: "There is NO error in this class. Private methods CAN access both private and public members of the same class. DisplayData() can access private int i and public Single j. ShowData() can also access private int i.",
    whyWrong: ["Methods CAN be declared private — private limits external access, not internal.", "DisplayData() CAN access j — it's in the same class.", "ShowData() CAN access i — private members are accessible within the same class."],
    tip: "Access modifiers control access FROM OUTSIDE the class. Within the same class, all members (private, public, protected) are accessible."
  },
  {
    question: "Which statement is correct about this code?\nint i; int j = new int(); i = 10; j = 20;\nString str; str = i.ToString(); str = j.ToString();",
    options: [
      "This is a perfectly workable code snippet",
      "Since int is a primitive, we cannot call ToString() using it",
      "i will get created on stack, j will get created on heap",
      "Both i and j will get created on heap",
      "Since int is a primitive, we cannot use new with it"
    ],
    correct: 0,
    explanation: "This is a perfectly workable code snippet. In C#, int is a value type (struct) but you CAN use 'new int()' — it initializes to 0. You CAN call ToString() on value types because they inherit from System.Object. Both i and j are on the stack.",
    whyWrong: ["You CAN call ToString() on int — value types have object methods.", "Both i and j are on the STACK (value types), not heap.", "You CAN use new with int in C# — new int() = 0."],
    tip: "In C#, new int() is valid and initializes to 0. Value types support all object methods (ToString, GetHashCode, Equals) via boxing."
  },
  {
    question: "Which are the correct ways to call method Issue() defined in namespace College.Lib.Book?",
    options: [
      "College.Lib.Book b = new College.Lib.Book(); b.Issue();",
      "using College.Lib; Book b = new Book(); b.Issue();",
      "using College; Book b = new Book(); b.Issue();",
      "using College.Lib.Book; Book b = new Book(); b.Issue();"
    ],
    correct: [0, 1],
    explanation: "Option A uses fully qualified name — always valid. Option B uses 'using College.Lib' which imports the Lib namespace, making Book directly accessible. Option C only imports College namespace — Book is still in College.Lib. Option D — you cannot 'using' a class, only a namespace.",
    whyWrong: ["Option C: 'using College' doesn't import College.Lib — need the full namespace.", "Option D: 'using' is for namespaces, not classes."],
    tip: "using directive imports a NAMESPACE, not a class. 'using College.Lib' makes all types in College.Lib directly accessible."
  },
  {
    question: "Which statement is correct about this code?\nint a=10; int b=20; int c=30;\nenum color:byte { red=a, green=b, blue=c }",
    options: [
      "Variables cannot be assigned to enum elements",
      "Variables can be assigned to any one of the enum elements",
      "Variables can be assigned only to the first enum element",
      "Values assigned to enum elements must always begin with 0",
      "Values assigned to enum elements must always be successive"
    ],
    correct: 0,
    explanation: "Variables CANNOT be assigned to enum elements. Enum values must be compile-time constants (literals or constant expressions). Variables (a, b, c) are not compile-time constants, so this code causes a compile error.",
    whyWrong: ["Variables are NOT allowed — only constants/literals.", "Only the first element restriction is wrong — no elements can use variables.", "Enum values don't have to start at 0 — you can assign any constant.", "Enum values don't have to be successive — you can assign any constant values."],
    tip: "Enum values must be compile-time constants. enum Color { Red=1, Green=5, Blue=10 } is valid. enum Color { Red=a } where a is a variable is NOT valid."
  },
  {
    question: "If you want to store more information about an exception, it can be stored in the _______ property.",
    options: ["HResult", "Source", "Data", "Target"],
    correct: 2,
    explanation: "The Data property of Exception is an IDictionary that allows you to store additional key-value pairs of information about the exception. Example: ex.Data['UserId'] = 123; This is the correct property for extra exception info.",
    whyWrong: ["HResult is a numeric error code (COM interop).", "Source is the name of the application/object that caused the error.", "Target is not a standard Exception property (TargetSite is the method that threw)."],
    tip: "Exception.Data = IDictionary for extra info. Exception.Message = error message. Exception.Source = app name. Exception.StackTrace = call stack."
  },
  {
    question: "You need to read data from a text file and display contents. Which code correctly reads the file?",
    options: [
      "using(StreamReader rdr = new StreamReader(\"data.txt\")) { while((str1=rdr.ReadLine())!=null) { } }",
      "StreamReader rdr = rdr = new StreamReader(\"data.txt\"); while((str1=rdr.ReadLine())!=null) { }",
      "using(rdr = new StreamReader(\"data.txt\")); while((str1=rdr.ReadLine())!=null) { }",
      "StreamReader rdr=null; try { rdr=new StreamReader(\"data.txt\"); while((str1=rdr.ReadLine())!=null) { } }"
    ],
    correct: 0,
    explanation: "Option A is correct: using statement ensures StreamReader is properly disposed after use. ReadLine() returns null at end of file, so the while loop correctly reads all lines.",
    whyWrong: ["Option B: rdr=rdr= is invalid syntax.", "Option C: semicolon after using() makes the using block empty — file not read inside it.", "Option D: try without finally for disposal is not best practice — using is better."],
    tip: "Always use 'using' statement with StreamReader/StreamWriter — it auto-calls Dispose() even if exception occurs."
  },
  {
    question: "Which code fragment will set the value of EmployeeId attribute to 'A23' in an XML document?",
    options: [
      "Doc1.CreateAttribute(\"EmployeeId\", \"A23\")",
      "Doc1.DocumentElement.SetAttribute(\"EmployeeId\", \"A23\")",
      "Doc1.CreateNode(\"EmployeeId\", \"A23\", \"\")",
      "Doc1.CreateElement(\"EmployeeId\", \"A23\")"
    ],
    correct: 1,
    explanation: "DocumentElement.SetAttribute(name, value) sets the value of an existing attribute on the root element. This is the correct way to set an attribute value on an XML element.",
    whyWrong: ["CreateAttribute() creates a new attribute node but doesn't set it on an element.", "CreateNode() creates a new XML node — not for setting attribute values.", "CreateElement() creates a new element — not for setting attribute values."],
    tip: "XmlElement.SetAttribute(name, value) = set attribute. XmlElement.GetAttribute(name) = get attribute. XmlDocument.DocumentElement = root element."
  },
  {
    question: "Which method of XmlDocument class is used to load the XmlDocument from a specified URL?",
    options: ["Load", "LoadFromFile", "LoadFromUrl", "Save"],
    correct: 0,
    explanation: "XmlDocument.Load() can load XML from a file path, URL, Stream, or TextReader. It's the universal load method. There is no separate LoadFromFile() or LoadFromUrl() method.",
    whyWrong: ["LoadFromFile() does not exist — Load() handles files.", "LoadFromUrl() does not exist — Load() handles URLs too.", "Save() writes XML to a file — it's for saving, not loading."],
    tip: "XmlDocument.Load(path/url/stream) = load XML. XmlDocument.LoadXml(string) = load from XML string. XmlDocument.Save(path) = save XML."
  }
];

const allCsharpFinal = [...allCsharpQuestionsComplete, ...csharpBatch1];

// ===== BATCH B: Missing C# questions =====
const csharpBatchB = [
  {
    question: "What is a 'using' directive used for in C#?",
    options: ["Creating an object", "Referencing namespaces", "Organizing a collection of classes", "All of the above"],
    correct: 1,
    explanation: "The 'using' directive references namespaces so you don't need to write fully qualified names. Example: 'using System;' lets you write Console.WriteLine() instead of System.Console.WriteLine().",
    whyWrong: ["using does not create objects — 'new' keyword creates objects.", "using does not organize classes — namespaces do that.", "Only option B is correct."],
    tip: "using directive = import namespace. using statement (with braces) = resource management (IDisposable). Two different uses of 'using'!"
  },
  {
    question: "Which of the following CANNOT be used as an underlying data type for an enum in C#.NET?",
    options: ["byte", "short", "int", "float"],
    correct: 3,
    explanation: "Enums in C# can only use integral types: byte, sbyte, short, ushort, int, uint, long, ulong. Float and double are NOT allowed because enums represent named integer constants, not floating-point values.",
    whyWrong: ["byte is valid: enum Color : byte { Red, Green }", "short is valid for enum.", "int is the default underlying type for enum."],
    tip: "Enum underlying types: byte, sbyte, short, ushort, int (default), uint, long, ulong. NO float, double, decimal, char, string!"
  }
];

const allCsharpFinal2 = [...allCsharpFinal, ...csharpBatchB];

// ===== Final missing C# questions =====
const csharpFinalExtra = [
  {
    question: "Which of the following will legally declare and initialize an array in C#? (Select best option)",
    options: [
      "char myList[] = ['a', 'b', 'c']",
      "char[] myList = {'a', 'b', 'c'}",
      "char myList[] = {a; b; c}",
      "char myList[] = {'a', 'b', 'c'}"
    ],
    correct: 1,
    explanation: "In C#, the correct syntax is: type[] variableName = {values}. The brackets [] go AFTER the type, not after the variable name. Initialization uses curly braces {}, not square brackets [].",
    whyWrong: ["Square brackets after variable name is C/C++ style, not C#.", "Semicolons inside braces is invalid syntax.", "Option D has brackets after variable name — invalid in C#."],
    tip: "C# array syntax: type[] name = {val1, val2}; OR type[] name = new type[size]; Brackets ALWAYS after the type!"
  },
  {
    question: "Which namespace contains classes that can be used to define culture-related information?",
    options: ["System.Globalization", "System.Localization", "System.UI.Culture", "System.UICulture"],
    correct: 0,
    explanation: "System.Globalization namespace contains classes for culture-related information: CultureInfo, RegionInfo, Calendar, DateTimeFormatInfo, NumberFormatInfo. Used for internationalization (i18n) and localization (l10n).",
    whyWrong: ["System.Localization does not exist.", "System.UI.Culture does not exist.", "System.UICulture does not exist."],
    tip: "System.Globalization = culture/locale info. CultureInfo.CurrentCulture = current thread culture. Used for date/number formatting per locale."
  },
  {
    question: "Which statement is correct about this code?\nint a=10; int b=20; int c=30;\nenum color:byte { red=a, green=b, blue=c }",
    options: [
      "Variables cannot be assigned to enum elements",
      "Variables can be assigned to any one of the enum elements",
      "Variables can be assigned only to the first enum element",
      "Values assigned to enum elements must always begin with 0"
    ],
    correct: 0,
    explanation: "Variables CANNOT be assigned to enum elements. Enum values must be compile-time constants (literals or constant expressions). Variables (a, b, c) are not compile-time constants, so this code causes a compile error.",
    whyWrong: ["Variables are NOT allowed — only constants/literals.", "Only the first element restriction is wrong — no elements can use variables.", "Enum values don't have to start at 0 — you can assign any constant."],
    tip: "Enum values must be compile-time constants. enum Color { Red=1, Green=5, Blue=10 } is valid. enum Color { Red=a } where a is a variable is NOT valid."
  }
];
const allCsharpFinal3 = [...allCsharpFinal2, ...csharpFinalExtra];

// ===== FINAL MISSING BATCH — All verified missing questions =====
const csharpFinalMissing = [
  {
    question: "Which of the following will legally declare and initialize a char array in C#?",
    options: ["char myList[] = ['a','b','c']", "char[] myList = {'a','b','c'}", "char myList[] = {a;b;c}", "char myList[] = {'a','b','c'}"],
    correct: 1,
    explanation: "In C#, the correct syntax is: type[] variableName = {values}. Brackets [] go AFTER the type, not after the variable name. Initialization uses curly braces {}, not square brackets [].",
    whyWrong: ["Square brackets after variable name is C/C++ style.", "Semicolons inside braces is invalid.", "Option D has brackets after variable name — invalid in C#."],
    tip: "C# array: type[] name = {val1, val2}; Brackets ALWAYS after the type!"
  },
  {
    question: "What is the size of the 'long' data type in C#?",
    options: ["16 bits", "32 bits", "64 bits", "128 bits"],
    correct: 2,
    explanation: "In C#, 'long' (System.Int64) is a 64-bit signed integer. Range: -9,223,372,036,854,775,808 to 9,223,372,036,854,775,807. 'int' is 32-bit, 'short' is 16-bit.",
    whyWrong: ["16 bits = short", "32 bits = int", "128 bits = decimal"],
    tip: "C# sizes: byte=8, short=16, int=32, long=64, float=32, double=64, decimal=128."
  },
  {
    question: "Which statement is correct about: int i; int j = new int(); i=10; j=20; str=i.ToString(); str=j.ToString();",
    options: ["This is a perfectly workable code snippet", "Since int is primitive, cannot call ToString()", "i on stack, j on heap", "Both i and j on heap", "Cannot use new with int"],
    correct: 0,
    explanation: "This is perfectly workable. In C#, new int() initializes to 0. You CAN call ToString() on value types — they inherit from System.Object. Both i and j are on the stack (value types).",
    whyWrong: ["You CAN call ToString() on int.", "Both are on STACK (value types).", "You CAN use new with int in C# — new int() = 0."],
    tip: "In C#, new int() is valid and initializes to 0. Value types support all object methods via boxing."
  },
  {
    question: "PayrollProcessor needs to support iteration AND release database connections. Which two interfaces should you implement?",
    options: ["IEquatable and IEnumerable", "IEnumerable and IDisposable", "IDisposable and IComparable", "IEquatable and IComparable"],
    correct: 1,
    explanation: "IEnumerable enables iteration (foreach support). IDisposable enables releasing unmanaged resources (like database connections) via Dispose() and 'using' statement.",
    whyWrong: ["IEquatable is for equality comparison.", "IComparable is for sorting.", "IEquatable is for equality, not iteration."],
    tip: "IEnumerable = foreach support. IDisposable = release resources (DB connections, file handles)."
  },
  {
    question: "The class that encapsulates event information should be derived from:",
    options: ["System.EventHandler", "System.Delegate", "System.EventArgs", "System.ComponentModel.EventDescriptor", "None of the above"],
    correct: 2,
    explanation: "Custom event argument classes should inherit from System.EventArgs. This is the standard .NET convention. Example: public class MyEventArgs : EventArgs { public string Message { get; set; } }",
    whyWrong: ["System.EventHandler is the delegate type for events.", "System.Delegate is the base for all delegates.", "EventDescriptor is for component model metadata."],
    tip: "Event pattern: EventArgs subclass for data, EventHandler<T> delegate, event keyword to declare."
  },
  {
    question: "You want to modify a file while allowing other users to view it. Which permission should you use?",
    options: ["FileAccess.Read", "FileAccess.Write", "FileShare.Read", "FileShare.Inheritable", "FileShare.None"],
    correct: 2,
    explanation: "FileShare.Read allows other processes to open the file for reading while you have it open for writing. FileShare controls what OTHER processes can do. FileAccess controls what YOU can do.",
    whyWrong: ["FileAccess.Read is your own access mode.", "FileAccess.Write is your own write access.", "FileShare.Inheritable allows child processes to inherit.", "FileShare.None prevents all other access."],
    tip: "FileAccess = your own access (Read/Write). FileShare = what others can do (Read/Write/None)."
  },
  {
    question: "Which is the correct syntax for a Generic class with a constraint?",
    options: ["Class GenericClass<T> where T : constraint { }", "Class GenericClass<T> T : constraint { }", "Class GenericClass<T> constraint T : { }", "Class GenericClass<T> where constraint T : { }"],
    correct: 0,
    explanation: "The correct syntax is: class ClassName<T> where T : constraint { }. The 'where' keyword introduces the constraint clause.",
    whyWrong: ["Missing 'where' keyword.", "Wrong order — 'constraint' before 'T' is invalid.", "'where constraint T' is invalid syntax."],
    tip: "Generic constraint: class MyClass<T> where T : SomeClass { } OR where T : new() OR where T : struct"
  },
  {
    question: "For MyContainer<T> where T: IComparable, which statements are valid? (1-type must implement IComparable, 4-requirement is called constraint)",
    options: ["1 and 2 Only", "1, 2 and 3 Only", "1 and 4 Only", "All of the above", "None of the above"],
    correct: 2,
    explanation: "Statements 1 and 4 are valid. (1) Type argument must implement IComparable — TRUE. (4) This requirement is called a 'constraint' — TRUE. Statement 3 is false — no compiler error for valid constraint.",
    whyWrong: ["Statement 2 is slightly imprecise.", "Statement 3 is false — valid code.", "Not all statements are valid."],
    tip: "Generic constraint = 'where T : SomeType'. The requirement on T is called a CONSTRAINT."
  },
  {
    question: "Which variable declarations produce COMPILATION ERROR?\nCircle obj1 = new Square();\nIShape obj2 = new Square();\nSquare obj3 = new Square();\nIShape obj4 = new IShape();",
    options: ["obj1 only", "obj1 and obj2", "obj1 and obj4", "obj4 only"],
    correct: 2,
    explanation: "obj1 fails: Circle and Square are unrelated — cannot assign Square to Circle reference. obj4 fails: cannot instantiate an interface (new IShape() is invalid). obj2 and obj3 are valid.",
    whyWrong: ["Only obj1 misses obj4.", "obj2 is valid — IShape ref = new Square() is correct polymorphism.", "obj4 alone misses obj1."],
    tip: "Cannot instantiate interfaces (new IInterface() = error). Cannot assign unrelated class objects."
  },
  {
    question: "You need a Save<T> method that only allows types inherited from Product AND uses a parameterless constructor. Which signature is correct?",
    options: ["public static void Save(Product prodObj) { }", "public static void Save<T>(T target) where T:Product { }", "public static void Save<T>(T target) where T:new() { }", "public static void Save<T>(T target) where T:Product,new() { }"],
    correct: 3,
    explanation: "Two constraints needed: 'where T:Product' ensures T inherits from Product, 'where T:new()' ensures T has a parameterless constructor. Both combined with comma: where T:Product,new()",
    whyWrong: ["Non-generic doesn't allow subclasses with type safety.", "where T:Product alone doesn't enforce parameterless constructor.", "where T:new() alone doesn't enforce Product inheritance."],
    tip: "Multiple generic constraints: where T : BaseClass, IInterface, new(). new() must always be LAST."
  },
  {
    question: "You need to read data from a text file. Which code correctly reads the file?",
    options: [
      "using(StreamReader rdr = new StreamReader(\"data.txt\")) { while((str1=rdr.ReadLine())!=null) { } }",
      "StreamReader rdr = rdr = new StreamReader(\"data.txt\"); while((str1=rdr.ReadLine())!=null) { }",
      "using(rdr = new StreamReader(\"data.txt\")); while((str1=rdr.ReadLine())!=null) { }",
      "StreamReader rdr=null; try { rdr=new StreamReader(\"data.txt\"); }"
    ],
    correct: 0,
    explanation: "Option A is correct: using statement ensures StreamReader is properly disposed. ReadLine() returns null at end of file, so the while loop correctly reads all lines.",
    whyWrong: ["rdr=rdr= is invalid syntax.", "Semicolon after using() makes the block empty.", "try without finally for disposal is not best practice."],
    tip: "Always use 'using' statement with StreamReader — it auto-calls Dispose() even if exception occurs."
  },
  {
    question: "Which statement is correct about this code?\nint a=10; int b=20; int c=30;\nenum color:byte { red=a, green=b, blue=c }",
    options: ["Variables cannot be assigned to enum elements", "Variables can be assigned to any enum element", "Variables can be assigned only to first element", "Values must always begin with 0"],
    correct: 0,
    explanation: "Variables CANNOT be assigned to enum elements. Enum values must be compile-time constants. Variables (a, b, c) are not compile-time constants — this causes a compile error.",
    whyWrong: ["Variables are NOT allowed — only constants/literals.", "Only the first element restriction is wrong.", "Enum values don't have to start at 0."],
    tip: "Enum values must be compile-time constants. enum Color { Red=1, Green=5 } valid. enum Color { Red=a } where a is variable = NOT valid."
  }
];

const allCsharpFinal4 = [...allCsharpFinal3, ...csharpFinalMissing];
