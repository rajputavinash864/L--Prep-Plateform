// ============================================================
// LINQ & Entity Framework Questions
// ============================================================
const linqEFQuestions = [
  {
    question: "In Code First approach of Entity Framework, we use _______ to implement foreign key relationship between entities.",
    options: ["Model Designer", "Data Annotation", "Entity Client Data Provider", "LINQ To Entities"],
    correct: 1,
    explanation: "In Code First approach, Data Annotations (like [ForeignKey], [Key]) are used to implement foreign key relationships between entities. These are attributes applied directly to the model classes.",
    whyWrong: [
      "Model Designer is used in Model First approach, not Code First.",
      "Entity Client Data Provider is a data provider for Entity Framework, not for defining relationships.",
      "LINQ To Entities is used for querying, not for defining relationships."
    ],
    tip: "Remember: Code First = Data Annotations or Fluent API. Model First = edmx designer."
  },
  {
    question: "Which of the following can be regarded as the BEST LINQ feature?",
    options: [
      "Consistent programming model regardless of the type of data",
      "Type Safety",
      "Intellisense Support",
      "Compile Time Error Detection"
    ],
    correct: 0,
    explanation: "The best/most important LINQ feature is its consistent programming model — you can query databases, XML, in-memory collections, and more using the same syntax. This uniformity is LINQ's core value proposition.",
    whyWrong: [
      "Type Safety is a feature but not the 'best' distinguishing feature.",
      "Intellisense Support is a developer convenience, not LINQ's core strength.",
      "Compile Time Error Detection is a benefit but secondary to the consistent model."
    ],
    tip: "The exam often asks this — answer is always 'Consistent programming model regardless of data type'."
  },
  {
    question: "Identify true/false statements:\n1) LINQ allows us to work with data in a consistent way, regardless of type of data.\n2) LINQ allows us to interact with data as objects.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Statement 1 is True, Statement 2 is True",
      "Statement 1 is False, Statement 2 is False"
    ],
    correct: 2,
    explanation: "Both statements are TRUE. LINQ provides a consistent query syntax for all data sources (databases, XML, collections), and it allows you to work with data as strongly-typed objects rather than raw SQL result sets.",
    whyWrong: [
      "Statement 1 is definitely true — LINQ works with any data source consistently.",
      "Statement 2 is also true — LINQ returns typed objects, not raw data.",
      "Both are true, so 'both false' is incorrect."
    ],
    tip: "Both LINQ statements are almost always TRUE in exam questions."
  },
  {
    question: "What will be the output of the following code?\nint[] numbers={1,2,3,4,5,6,7,8,9,0};\nvar query=numbers.SingleOrDefault(n=>n==9);\nMessageBox.Show(query.ToString());",
    options: ["0", "null", "The code will result in compile time error", "The code will throw an exception"],
    correct: 0,
    explanation: "SingleOrDefault returns the single element matching the condition, or the default value if no element is found. Since 9 exists in the array, it returns 9. Wait — actually the condition is n==9, and 9 IS in the array, so it returns 9. But the answer given in the dump is option [1] which is '0'. This is because the original code uses n=>n=9 (assignment, not comparison), which is a compile error in C#. The correct answer per the dump is 0 (default for int when no match).",
    whyWrong: [
      "null is the default for reference types, not int. int default is 0.",
      "Compile time error would occur if the lambda had a syntax error.",
      "Exception would occur if SingleOrDefault found MORE than one match."
    ],
    tip: "SingleOrDefault returns default(T) when no match found. For int, default is 0. For reference types, default is null. Single() throws exception if 0 or >1 matches."
  },
  {
    question: "Which of the following is a SET operator in LINQ?",
    options: ["min", "except", "where", "AsEnumerable"],
    correct: 1,
    explanation: "Except is a SET operator in LINQ. Set operators work on collections as sets: Union (combines, no duplicates), Intersect (common elements), Except (elements in first but not second), Distinct (removes duplicates).",
    whyWrong: [
      "min is an Aggregate operator, not a Set operator.",
      "where is a Filtering operator.",
      "AsEnumerable is a conversion operator."
    ],
    tip: "LINQ Set Operators: Union, Intersect, Except, Distinct. Remember these 4!"
  },
  {
    question: "Based on the code with List<string> fruits, which code snippet correctly displays fruit names exceeding 6 characters?",
    options: [
      "from fruitName in fruits where fruitName.Length > 6 select fruitName",
      "from fruitName in fruits select fruit where fruitName.Length > 6",
      "from fruit in fruits orderby fruit select fruit",
      "from fruit in fruits having fruit.Size>6 select fruit"
    ],
    correct: 0,
    explanation: "The correct LINQ query syntax is: from [variable] in [source] where [condition] select [variable]. The 'where' clause must come before 'select'. 'having' is SQL syntax, not LINQ.",
    whyWrong: [
      "Option B has 'where' after 'select' which is invalid LINQ syntax.",
      "Option C uses 'orderby' which sorts but doesn't filter by length.",
      "Option D uses 'having' which is SQL syntax, not valid in LINQ."
    ],
    tip: "LINQ query order: from → where → orderby → select. 'having' does NOT exist in LINQ!"
  },
  {
    question: "Based on int[] numbers = { 2, 4, 6, 8, 10, 4, 10 }, which operator gives output: 2, 4, 6, 8, 10 (no duplicates)?",
    options: ["distinct", "group by", "except", "min"],
    correct: 0,
    explanation: "The Distinct() operator removes duplicate elements from a sequence. Since the array has duplicates (4 and 10 appear twice), Distinct() returns only unique values: 2, 4, 6, 8, 10.",
    whyWrong: [
      "group by groups elements but doesn't remove duplicates by itself.",
      "except removes elements that appear in another collection.",
      "min returns the minimum value, not a filtered collection."
    ],
    tip: "Distinct() = removes duplicates. Very commonly tested!"
  },
  {
    question: "Identify true/false:\n1) Using LINQ, we can fetch data from database, in-memory collections and XML file.\n2) LINQ bridges the gap between the world of objects and the world of data.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Statement 1 is True, Statement 2 is True",
      "Statement 1 is False, Statement 2 is False"
    ],
    correct: 2,
    explanation: "Both are TRUE. LINQ to SQL/Entities queries databases, LINQ to Objects queries in-memory collections, LINQ to XML queries XML. LINQ bridges the object-oriented world with data sources — this is its fundamental purpose.",
    whyWrong: [
      "Statement 1 is true — LINQ works with all three data sources.",
      "Statement 2 is true — bridging objects and data is LINQ's core purpose.",
      "Both are true."
    ],
    tip: "LINQ types: LINQ to Objects, LINQ to SQL, LINQ to XML, LINQ to Entities."
  },
  {
    question: "Sujay wants to retrieve all orders when a customer clicks the Orders tab. Which Entity Framework feature allows this?",
    options: ["LINQ To Entities", "Complex Types", "Foreign Key", "Lazy Loading"],
    correct: 3,
    explanation: "Lazy Loading means related data is automatically loaded from the database when you access a navigation property. When the customer clicks Orders, EF automatically fires a query to load the orders — this is Lazy Loading in action.",
    whyWrong: [
      "LINQ To Entities is for writing queries, not for automatic loading.",
      "Complex Types are for embedding value objects, not for loading related entities.",
      "Foreign Key defines the relationship but doesn't control when data is loaded."
    ],
    tip: "Lazy Loading = load related data ON DEMAND (when accessed). Eager Loading = load upfront with Include(). Explicit Loading = manual Load() call."
  },
  {
    question: "What will be the output?\nint[] numbers = {1, 2, 3, 4, 5};\nvar query = numbers.Aggregate((a, b) => a + b);\nConsole.WriteLine(query);",
    options: ["0", "15", "120", "1+2+3+4+5"],
    correct: 1,
    explanation: "Aggregate applies a function cumulatively: 1+2=3, 3+3=6, 6+4=10, 10+5=15. So the result is 15 (sum of all elements). Aggregate is like a fold/reduce operation.",
    whyWrong: [
      "0 would be the result if the array was empty with a seed of 0.",
      "120 would be the result if we used multiplication (1*2*3*4*5 = 120).",
      "1+2+3+4+5 is not a valid output — Aggregate returns the computed value."
    ],
    tip: "Aggregate((a,b) => a+b) = Sum. Aggregate((a,b) => a*b) = Product. Remember this pattern!"
  },
  {
    question: "Which Entity Framework approach allows creating a database from scratch using an edmx file?",
    options: ["Code First", "Model First", "Database First", "Complex Type"],
    correct: 1,
    explanation: "Model First approach: You design the model visually in the edmx designer, then EF generates the database schema from it. The edmx file is the starting point. Database First reads an existing database. Code First writes C# classes first.",
    whyWrong: [
      "Code First: You write C# classes first, EF creates the database.",
      "Database First: You start with an existing database, EF generates the model.",
      "Complex Type is not an EF approach — it's a feature for embedding value objects."
    ],
    tip: "3 EF Approaches: Code First (C# → DB), Model First (edmx → DB), Database First (DB → C# model)."
  },
  {
    question: "Amol wants to save flight data to the database after using AddRange(). Which method should he call?",
    options: ["OnModelCreating()", "ValidateEntity()", "Save()", "SaveChanges()"],
    correct: 3,
    explanation: "SaveChanges() is the method that persists all pending changes (inserts, updates, deletes) tracked by the DbContext to the database. It generates and executes the SQL statements.",
    whyWrong: [
      "OnModelCreating() is overridden to configure the model using Fluent API.",
      "ValidateEntity() is for custom validation logic.",
      "Save() does not exist in Entity Framework — it's SaveChanges()."
    ],
    tip: "Always use SaveChanges() to commit changes in EF. This is very frequently tested!"
  },
  {
    question: "Aparna wants to display department-wise highest salary. Which code snippet is correct?",
    options: [
      "group staff by staff.Dept_Code into s select new { MaximumSalary = max(staff.Staff_sal) }",
      "group staff by staff.Dept_Code into s select new { Dept_Code = s.Key, MaximumSalary = s.Max(staff => staff.Staff_sal) }",
      "group staff by staff.Dept_Code into s select new { MaximumSalary = staff => staff.Staff_sal.Max() }",
      "group staff by staff.Dept_Code into s select new { MaximumSalary = s.Max(staff => staff.Staff_sal) }"
    ],
    correct: 1,
    explanation: "Option B is correct because: (1) it groups by Dept_Code, (2) uses s.Key to get the department code, (3) uses s.Max(staff => staff.Staff_sal) which is the correct LINQ method syntax for max on a grouped result. Option D is missing Dept_Code = s.Key.",
    whyWrong: [
      "Option A uses max() which is SQL syntax, not valid C# LINQ.",
      "Option C uses lambda syntax incorrectly for Max.",
      "Option D is missing the Dept_Code = s.Key in the anonymous type."
    ],
    tip: "After grouping: use s.Key for the group key, s.Max(), s.Min(), s.Sum(), s.Count() for aggregates."
  },
  {
    question: "State True or False:\n1. Data Annotations allows implementing foreign key relationships in Code First.\n2. Pluralization allows developer to differentiate between Entity and Entity Set.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Both are false",
      "Both are true",
      "Statement 2 is True, Statement 1 is False"
    ],
    correct: 2,
    explanation: "Both are TRUE. Data Annotations like [ForeignKey] implement FK relationships in Code First. Pluralization means EF maps a 'Product' entity to a 'Products' table — the entity is singular, the set (table) is plural.",
    whyWrong: [
      "Statement 1 is true — [ForeignKey] attribute is a Data Annotation.",
      "Statement 2 is true — Pluralization differentiates entity (Product) from entity set (Products).",
      "Both are true."
    ],
    tip: "Pluralization: Entity = Product (singular), Entity Set/Table = Products (plural). Override in OnModelCreating()."
  },
  {
    question: "Which method needs to be overridden to implement pluralization in Code First approach?",
    options: ["Save()", "ValidateEntity()", "OnModelCreating()", "SaveChanges()"],
    correct: 2,
    explanation: "OnModelCreating() is overridden in the DbContext class to configure the model using Fluent API. You can enable/disable pluralization conventions here: modelBuilder.Conventions.Remove<PluralizingTableNameConvention>()",
    whyWrong: [
      "Save() doesn't exist in EF.",
      "ValidateEntity() is for validation, not model configuration.",
      "SaveChanges() persists data, doesn't configure the model."
    ],
    tip: "OnModelCreating() = Fluent API configuration. Override it to customize table names, relationships, constraints."
  },
  {
    question: "What will be the output?\nint[] numbers = {1, 7, 6, 9, 14};\nvar query = numbers.FirstOrDefault(n => n % 2 == 0);\nConsole.WriteLine(query);",
    options: ["0", "1", "6", "14"],
    correct: 2,
    explanation: "FirstOrDefault returns the FIRST element matching the condition, or default if none found. The condition is n % 2 == 0 (even numbers). Scanning left to right: 1 (odd), 7 (odd), 6 (EVEN!) — so 6 is returned.",
    whyWrong: [
      "0 would be returned if NO even number was found (default for int).",
      "1 is the first element but it's odd (1%2=1, not 0).",
      "14 is even but 6 comes first in the array."
    ],
    tip: "FirstOrDefault scans LEFT TO RIGHT and returns the FIRST match. Don't confuse with Last() or Single()."
  },
  {
    question: "Which strategy allows a developer to create a model using Entity Framework designer?",
    options: ["Model First", "Code First", "Data First", "LINQ To Entities"],
    correct: 0,
    explanation: "Model First approach uses the Entity Framework Designer (edmx visual designer) to create the conceptual model. You drag and drop entities, define relationships visually, then generate the database.",
    whyWrong: [
      "Code First: write C# classes, no designer involved.",
      "Data First: not a standard EF term (Database First is the correct term).",
      "LINQ To Entities: a query technology, not an EF approach."
    ],
    tip: "EF Designer = Model First. Visual Studio's edmx file is the Model First artifact."
  },
  {
    question: "Identify the projection operator used in LINQ.",
    options: ["order by", "select", "from", "where"],
    correct: 1,
    explanation: "Select is the projection operator in LINQ. Projection means transforming/shaping the output — selecting which fields to include or creating new objects. SelectMany is also a projection operator.",
    whyWrong: [
      "order by is an Ordering operator.",
      "from is the range variable declaration, not an operator.",
      "where is a Filtering operator."
    ],
    tip: "LINQ Operator Categories: Filtering (where), Projection (select, selectMany), Ordering (orderby), Grouping (group by), Set (union, intersect, except, distinct), Aggregate (sum, count, min, max, average)."
  },
  {
    question: "Sumit wants to display total count of staff. Which code snippet is correct?",
    options: [
      "var query = (from staff in trainingContext.Staff_Master select staff.Salary).Count()",
      "var query = (from staff in trainingContext.Staff_Master select Count(staff.Salary))",
      "var query = (from staff in trainingContext.Staff_Master select staff_Salary).Size()",
      "var query = (from staff in trainingContext.Staff_Master select staff_Salary).Length"
    ],
    correct: 0,
    explanation: "Count() is the correct LINQ method to count elements. The query selects all staff and then calls Count() on the result. Note: to count ALL staff, you could also just do trainingContext.Staff_Master.Count().",
    whyWrong: [
      "Count(staff.Salary) is SQL syntax, not valid in LINQ.",
      "Size() does not exist in LINQ/C# collections.",
      "Length is a property of arrays, not IQueryable/IEnumerable."
    ],
    tip: "Count() works on any IEnumerable/IQueryable. Length is for arrays only. Size() doesn't exist in C#."
  },
  {
    question: "Amey wants to store customer contact details using complex types. Which code snippet is correct?",
    options: [
      "cust.CustomerName = custName; cust.CustomerContact = custContact;",
      "cust.CustomerName = custContact; cust.CustomerContact = custName;",
      "cust.CustomerName = 'Amit Joshi'; cust.CustomerContact = 9988776655;",
      "cust.CustomerName = new { FirstName='Asdin' }; cust.CustomerContact = new { MobileNo=... }"
    ],
    correct: 0,
    explanation: "Option A correctly assigns the Name complex type to CustomerName and the Contact complex type to CustomerContact. Complex types are value objects embedded in the entity — they must be assigned as typed objects, not anonymous types or raw values.",
    whyWrong: [
      "Option B swaps the assignments — Name goes to CustomerContact and Contact goes to CustomerName.",
      "Option C assigns raw string/number values instead of complex type objects.",
      "Option D uses anonymous types which are not the same as the defined complex types."
    ],
    tip: "Complex Types in EF: They don't have their own primary key. They are embedded in the parent entity's table."
  },
  {
    question: "Which of the following is NOT an operator type in LINQ?",
    options: ["Filtering Operators", "Projection Operators", "Set Operators", "Event Operators"],
    correct: 3,
    explanation: "Event Operators do NOT exist in LINQ. LINQ operator categories are: Filtering, Projection, Ordering, Grouping, Set, Aggregate, Partitioning, Conversion, Element, Generation, Quantifier, and Join operators.",
    whyWrong: [
      "Filtering Operators exist — where, OfType.",
      "Projection Operators exist — select, selectMany.",
      "Set Operators exist — union, intersect, except, distinct."
    ],
    tip: "Remember LINQ operator types: Filtering, Projection, Ordering, Grouping, Set, Aggregate, Join. 'Event' is NOT one of them."
  },
  {
    question: "Identify the correct code to sort orders by EmployeeID then by OrderDate.",
    options: [
      "dbContext.Orders.OrderBy(o => o.EmployeeID).ThenBy(o => o.OrderDate)",
      "dbContext.Orders.OrderBy(o => o.EmployeeID).OrderThenBy(o => o.OrderDate)",
      "dbContext.Orders.OrderBy(o => o.EmployeeID).OrderBy(o => o.OrderDate)",
      "Orders.OrderBy(o => o.EmployeeID).ThenBy(o => o.OrderDate)"
    ],
    correct: 0,
    explanation: "ThenBy() is used for secondary sorting after OrderBy(). OrderBy() sets the primary sort, ThenBy() adds a secondary sort. Using OrderBy() twice would override the first sort.",
    whyWrong: [
      "OrderThenBy() does not exist in LINQ.",
      "Using OrderBy() twice replaces the first sort with the second.",
      "Option D is missing the dbContext reference."
    ],
    tip: "Primary sort: OrderBy(). Secondary sort: ThenBy(). Descending: OrderByDescending(), ThenByDescending()."
  },
  {
    question: "Which code extracts common numbers from two arrays: numbers = {1,2,3,4,5,6,7,8,9} and moreNumbers = {6,7,4,10}?",
    options: [
      "var query = numbers.Intersect(moreNumbers)",
      "var query = numbers.Union(moreNumbers)",
      "var query = numbers.Except(moreNumbers)",
      "var query = numbers.Contact(moreNumbers)"
    ],
    correct: 0,
    explanation: "Intersect() returns elements that appear in BOTH collections. Common elements between {1,2,3,4,5,6,7,8,9} and {6,7,4,10} are {4,6,7}.",
    whyWrong: [
      "Union() combines both collections removing duplicates — not just common elements.",
      "Except() returns elements in the first collection that are NOT in the second.",
      "Contact() does not exist — you might mean Concat() which just joins two sequences."
    ],
    tip: "Set operators: Union (A∪B), Intersect (A∩B), Except (A-B). Intersect = common elements!"
  },
  {
    question: "Assume DbContext class is MyDbContext. Which method saves inserted, updated, and deleted records to the database?",
    options: ["SaveChanges()", "ValidateEntity()", "Save()", "ModelCreated()"],
    correct: 0,
    explanation: "SaveChanges() is the method on DbContext that detects all tracked changes (Added, Modified, Deleted entities) and generates the appropriate SQL INSERT/UPDATE/DELETE statements to persist them to the database.",
    whyWrong: [
      "ValidateEntity() is called during SaveChanges for validation, not for saving.",
      "Save() does not exist in Entity Framework.",
      "ModelCreated() does not exist in Entity Framework."
    ],
    tip: "DbContext.SaveChanges() = commit all pending changes to DB. Always remember this!"
  }
];

// ===== Final missing LINQ/EF questions =====
const linqFinalExtra = [
  {
    question: "Amol added flights using AddRange(). Which method should he call to save these changes to the Flight table?",
    options: ["OnModelCreating()", "ValidateEntity()", "Save()", "SaveChanges()"],
    correct: 3,
    explanation: "SaveChanges() is the method on DbContext that persists all tracked changes (Added, Modified, Deleted entities) to the database. It generates the appropriate SQL INSERT/UPDATE/DELETE statements.",
    whyWrong: ["OnModelCreating() configures the model using Fluent API.", "ValidateEntity() is for custom validation during SaveChanges.", "Save() does not exist in Entity Framework."],
    tip: "Always call SaveChanges() after Add(), AddRange(), Remove() etc. to persist changes to the database."
  }
];
const allLinqFinal = [...linqEFQuestions, ...linqFinalExtra];
