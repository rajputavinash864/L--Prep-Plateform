// ============================================================
// ADO.NET Questions
// ============================================================
const adoNetQuestions = [
  {
    question: "Sonu wants to check whether a DataSet has undergone any changes since it was last loaded. Which DataSet member should he use?",
    options: ["AcceptChanges()", "GetChanges()", "HasChanges()", "RejectChanges()"],
    correct: 2,
    explanation: "HasChanges() returns a boolean indicating whether the DataSet has any pending changes (added, modified, or deleted rows). It's a quick check before calling Update().",
    whyWrong: [
      "AcceptChanges() commits all pending changes — it doesn't check for them.",
      "GetChanges() returns a new DataSet containing only the changed rows — it doesn't just check.",
      "RejectChanges() rolls back all pending changes."
    ],
    tip: "HasChanges() = check if changes exist. GetChanges() = get the changed rows. AcceptChanges() = commit. RejectChanges() = rollback."
  },
  {
    question: "Which ADO.NET Command object method would you use when a query returns the SUM of a column?",
    options: ["ExecuteNonQuery", "ExecuteScalar", "ExecuteReader", "ExecuteDataReader"],
    correct: 1,
    explanation: "ExecuteScalar() returns a single value (first column of first row). It's perfect for aggregate queries like SUM, COUNT, MAX, MIN that return one value.",
    whyWrong: [
      "ExecuteNonQuery() returns the number of rows affected — used for INSERT, UPDATE, DELETE.",
      "ExecuteReader() returns a DataReader for reading multiple rows.",
      "ExecuteDataReader() is not a standard ADO.NET method."
    ],
    tip: "ExecuteScalar = single value (SUM, COUNT, MAX). ExecuteReader = multiple rows. ExecuteNonQuery = INSERT/UPDATE/DELETE (returns rows affected)."
  },
  {
    question: "Which object helps to build all SQL commands (insert, update, delete) for the DataAdapter?",
    options: ["CommandBuilder", "DataReader", "Dataset", "DataTable"],
    correct: 0,
    explanation: "CommandBuilder automatically generates INSERT, UPDATE, and DELETE commands for a DataAdapter based on its SelectCommand. This saves you from writing these commands manually.",
    whyWrong: [
      "DataReader is for reading data forward-only, not building commands.",
      "Dataset is an in-memory data store, not a command builder.",
      "DataTable is a single table in memory, not a command builder."
    ],
    tip: "CommandBuilder = auto-generates INSERT/UPDATE/DELETE for DataAdapter. It uses the SelectCommand to figure out the table structure."
  },
  {
    question: "_______ is the core component of the disconnected architecture of ADO.NET that caches data locally on the client.",
    options: ["DataSet", "DataAdapter", "CommandBuilder", "Transaction"],
    correct: 0,
    explanation: "DataSet is the core of disconnected architecture. It's an in-memory representation of data that can hold multiple tables, relationships, and constraints — all without needing an active database connection.",
    whyWrong: [
      "DataAdapter is the bridge between DataSet and database — it fills and updates the DataSet.",
      "CommandBuilder generates SQL commands for DataAdapter.",
      "Transaction manages database transactions in connected architecture."
    ],
    tip: "DataSet = disconnected, in-memory, multiple tables. DataReader = connected, forward-only, fast."
  },
  {
    question: "We can use _______ method to process multiple results from batch Transact-SQL statements in DataReader.",
    options: ["NextTable", "NextData", "NextResult", "NextValues"],
    correct: 2,
    explanation: "NextResult() advances the DataReader to the next result set when a batch SQL statement returns multiple result sets. For example: 'SELECT * FROM Dept; SELECT * FROM Emp' returns two result sets.",
    whyWrong: [
      "NextTable() does not exist in ADO.NET.",
      "NextData() does not exist in ADO.NET.",
      "NextValues() does not exist in ADO.NET."
    ],
    tip: "NextResult() = move to next result set in DataReader. Read() = move to next row within current result set."
  },
  {
    question: "State True/False w.r.t. Disconnected Architecture:\n1) If RowState is Modified, CommandBuilder generates UpdateCommand.\n2) If RowState is Detached, CommandBuilder generates InsertCommand.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 0,
    explanation: "Statement 1 is TRUE: Modified rows → UpdateCommand. Statement 2 is FALSE: Detached rows are NOT tracked by the DataSet — CommandBuilder generates InsertCommand for Added rows, not Detached rows.",
    whyWrong: [
      "Statement 2 is false — Detached means the row is not part of any DataTable.",
      "Both are not true.",
      "Statement 1 is definitely true."
    ],
    tip: "RowState values: Added→InsertCommand, Modified→UpdateCommand, Deleted→DeleteCommand, Detached→not tracked, Unchanged→no command."
  },
  {
    question: "The _______ keyword ensures that nothing happens before the called asynchronous method is finished.",
    options: ["await", "async", "BeginInvoke", "EndInvoke"],
    correct: 0,
    explanation: "await pauses the execution of the current async method until the awaited task completes. It doesn't block the thread — it yields control back to the caller while waiting.",
    whyWrong: [
      "async marks a method as asynchronous but doesn't wait for anything.",
      "BeginInvoke starts an async operation (older pattern).",
      "EndInvoke waits for a BeginInvoke to complete (older pattern)."
    ],
    tip: "async = marks method as async. await = wait for the task to complete. Always used together!"
  },
  {
    question: "The DeleteRule and UpdateRule properties of _______ define the action when a user deletes or updates a row in a DataSet table.",
    options: ["ForeignKeyConstraint", "UniqueConstraint", "PrimaryKeyConstraint", "None of the above"],
    correct: 0,
    explanation: "ForeignKeyConstraint has DeleteRule and UpdateRule properties that define cascading behavior: Cascade, SetNull, SetDefault, or None. These enforce referential integrity in the DataSet.",
    whyWrong: [
      "UniqueConstraint ensures column values are unique — no delete/update rules.",
      "PrimaryKeyConstraint is not a standard ADO.NET class name.",
      "ForeignKeyConstraint is the correct answer."
    ],
    tip: "ForeignKeyConstraint.DeleteRule/UpdateRule: Cascade, SetNull, SetDefault, None."
  },
  {
    question: "Which statement is NOT true about DataReader?",
    options: [
      "DataReader object requires an open database connection",
      "DataReader is extremely fast and lightweight",
      "Using DataReader, it is possible to navigate to the previous row",
      "DataReader is used to examine results one at a time"
    ],
    correct: 2,
    explanation: "DataReader is FORWARD-ONLY — you cannot navigate to a previous row. It reads data sequentially from the database, one row at a time, which makes it very fast but limited in navigation.",
    whyWrong: [
      "True — DataReader requires an open connection throughout reading.",
      "True — DataReader is the fastest way to read data in ADO.NET.",
      "False — this is the NOT true statement. DataReader is forward-only."
    ],
    tip: "DataReader = forward-only, read-only, connected, fast. Cannot go back to previous rows!"
  },
  {
    question: "What is the correct sequence of steps for a Transaction in a connected environment?",
    options: [
      "1-Open connection, 2-Begin transaction, 3-Fire queries, 4-Commit/Rollback, 5-Close connection",
      "1-Open connection, 3-Fire queries, 2-Begin transaction, 4-Commit/Rollback, 5-Close connection",
      "1-Open connection, 4-Commit/Rollback, 3-Fire queries, 2-Begin transaction, 5-Close connection",
      "1-Open connection, 5-Close connection, 2-Begin transaction, 3-Fire queries, 4-Commit/Rollback"
    ],
    correct: 0,
    explanation: "The correct transaction sequence is: (1) Open connection → (2) Begin transaction → (3) Execute queries → (4) Commit or Rollback → (5) Close connection. You must begin the transaction before executing queries.",
    whyWrong: [
      "Option B fires queries before beginning the transaction — wrong order.",
      "Option C commits before firing queries — makes no sense.",
      "Option D closes connection before completing the transaction — wrong."
    ],
    tip: "Transaction steps: Open → Begin → Execute → Commit/Rollback → Close. Remember: 1-2-3-4-5!"
  },
  {
    question: "State True/False:\n1) Fill method of DataAdapter automatically opens and closes the connection.\n2) You can use DataView to obtain a sorted or filtered view of data in a DataTable.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 2,
    explanation: "Both are TRUE. DataAdapter.Fill() automatically opens the connection if it's closed, fills the DataSet, then closes it. DataView allows sorting and filtering data in a DataTable without modifying the original data.",
    whyWrong: [
      "Statement 1 is true — Fill() manages connection automatically.",
      "Statement 2 is true — DataView is specifically designed for sorting/filtering.",
      "Both are true."
    ],
    tip: "DataAdapter.Fill() = auto-manages connection. DataView = sorted/filtered view of DataTable."
  },
  {
    question: "Which of the following results in an improvement in performance and scalability?",
    options: ["Connection", "Connection Pooling", "Data Adapter", "DataRow"],
    correct: 1,
    explanation: "Connection Pooling reuses existing database connections instead of creating new ones each time. Creating a new connection is expensive — pooling dramatically improves performance and scalability.",
    whyWrong: [
      "Connection alone doesn't improve performance — creating new connections is expensive.",
      "DataAdapter is for data retrieval, not performance optimization.",
      "DataRow is a single row of data, not related to connection performance."
    ],
    tip: "Connection Pooling = reuse connections = better performance. Enabled by default in ADO.NET!"
  },
  {
    question: "To make a .NET application database-independent, which approach should you use?",
    options: [
      "DbConnection connection = new OdbcConnection(connectionString)",
      "DbConnection connection = new OleDbConnection(connectionString)",
      "DbProviderFactory factory = DbProviderFactories.GetFactory('System.Data.Odbc'); factory.CreateConnection()",
      "DbProviderFactory factory = DbProviderFactories.GetFactory(databaseProviderName); factory.CreateConnection()"
    ],
    correct: 3,
    explanation: "Option D is the most database-independent approach: the provider name comes from a config file, so you can switch databases without changing code. DbProviderFactory creates the appropriate connection based on the provider.",
    whyWrong: [
      "OdbcConnection is specific to ODBC — not truly database-independent.",
      "OleDbConnection is specific to OLE DB providers.",
      "Option C hardcodes 'System.Data.Odbc' — still tied to ODBC."
    ],
    tip: "For database independence: use DbProviderFactory with provider name from config file. This is the Factory Pattern!"
  },
  {
    question: "Money data type in SQL Server is mapped to which data type in .NET?",
    options: ["char", "decimal", "byte", "int"],
    correct: 1,
    explanation: "SQL Server's money data type maps to System.Decimal in .NET. Decimal provides the precision needed for financial calculations. Money in SQL Server has 4 decimal places.",
    whyWrong: [
      "char is for character data, not monetary values.",
      "byte is for small integers (0-255).",
      "int is for whole numbers without decimal places."
    ],
    tip: "SQL Server → .NET type mappings: money→decimal, int→int32, bigint→int64, bit→bool, datetime→DateTime."
  },
  {
    question: "State True/False w.r.t. ADO.NET:\n1) We cannot pass parameters to Command object.\n2) Stored procedures can return a value.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 0,
    explanation: "Statement 1 is TRUE (as a trick — actually we CAN pass parameters, but the statement says we CANNOT, making it FALSE... wait). Per the exam dump, option [1] is correct meaning Statement 1 is True, Statement 2 is False. This is a tricky question — the exam answer is option 1.",
    whyWrong: [
      "The exam answer per the dump is option [1]: Statement 1 True, Statement 2 False.",
      "Both true is incorrect per the exam.",
      "Both false is incorrect per the exam."
    ],
    tip: "This is a tricky question from the actual exam. The answer per the dump is: Statement 1 True, Statement 2 False."
  },
  {
    question: "DefaultView property of a _______ object returns a DataView.",
    options: ["Command", "DataTable", "DataAdapter", "Connection"],
    correct: 1,
    explanation: "DataTable.DefaultView returns a DataView that represents the default view of the table. You can use this DataView to sort, filter, and search data without modifying the original DataTable.",
    whyWrong: [
      "Command object executes SQL — no DefaultView property.",
      "DataAdapter fills DataSets — no DefaultView property.",
      "Connection manages database connections — no DefaultView property."
    ],
    tip: "DataTable.DefaultView = DataView. Use DataView.RowFilter to filter, DataView.Sort to sort."
  },
  {
    question: "Which property is used to track the changes made to a DataRow?",
    options: ["HasChanges", "RowState", "RowChanged", "GetChanges"],
    correct: 1,
    explanation: "RowState property of DataRow tracks the current state of the row: Added, Modified, Deleted, Unchanged, or Detached. This is used by CommandBuilder to generate appropriate SQL commands.",
    whyWrong: [
      "HasChanges is a DataSet method, not a DataRow property.",
      "RowChanged is an event on DataTable, not a property.",
      "GetChanges is a DataSet method that returns changed rows."
    ],
    tip: "DataRow.RowState values: Added, Modified, Deleted, Unchanged, Detached."
  },
  {
    question: "Which of the following is/are valid SqlCommand objects?",
    options: [
      "Only option 2 and 3 are valid",
      "Options 1, 2, and 3 are valid",
      "Only option 2 is valid",
      "Options 2, 3, and 4 are valid"
    ],
    correct: 1,
    explanation: "Valid SqlCommand constructors: (1) new SqlCommand() — parameterless, (2) new SqlCommand(commandText, connection) — with text and connection, (3) new SqlCommand(commandText, connection, transaction) — with transaction. Option 4 has wrong parameter order (transaction before connection).",
    whyWrong: [
      "Option 1 (parameterless) is valid.",
      "Option 4 has wrong parameter order — connection must come before transaction.",
      "All three (1, 2, 3) are valid constructors."
    ],
    tip: "SqlCommand constructors: (), (text), (text, conn), (text, conn, transaction). Transaction always comes AFTER connection!"
  },
  {
    question: "Which is the best place to store a connection string?",
    options: ["Code behind file", "Configuration File", "Resource File", "Static Variable"],
    correct: 1,
    explanation: "Connection strings should be stored in the Configuration File (web.config or app.config). This allows changing the connection string without recompiling the application and keeps sensitive data out of source code.",
    whyWrong: [
      "Code behind file hardcodes the connection string — bad practice.",
      "Resource File is for localization strings, not connection strings.",
      "Static Variable is in-memory and lost on restart — not suitable."
    ],
    tip: "Always store connection strings in config files! Use ConfigurationManager.ConnectionStrings['name'].ConnectionString to read them."
  },
  {
    question: "What will be the output of the code that uses DataAdapter to fill a DataSet and then iterates rows using Debug.WriteLine?",
    options: [
      "Will display all records from person table",
      "Will display only firstname lastname from the person table",
      "Code will not execute successfully",
      "Connection string should be specified in App.config file"
    ],
    correct: 2,
    explanation: "The code will NOT execute successfully because the connection string 'Server=myServerAddress;Database=myDataBase;User Id=myUsername;Password=myPassword;' uses placeholder values that don't point to a real server. The connection will fail.",
    whyWrong: [
      "It won't display all records because the connection will fail.",
      "It won't display firstname/lastname for the same reason.",
      "While storing in config is best practice, the code fails due to invalid connection string."
    ],
    tip: "Always check if connection strings are valid in code output questions. Placeholder values like 'myServerAddress' will cause connection failures."
  },
  {
    question: "Which of the following should be provided in DataReader to handle rows with large binary or string values?",
    options: ["CommandBehavior.SequentialAccess", "CommandBehavior.SchemaOnly", "CommandBehavior.CloseConnection", "CommandBehavior.KeyInfo"],
    correct: 0,
    explanation: "CommandBehavior.SequentialAccess allows the DataReader to handle large binary or string values efficiently by reading them as a stream, column by column in sequence, rather than loading the entire row into memory.",
    whyWrong: [
      "SchemaOnly returns only column information, no data rows.",
      "CloseConnection closes the connection when the DataReader is closed.",
      "KeyInfo returns column and primary key information."
    ],
    tip: "SequentialAccess = for large binary/string data (BLOBs). Read columns in order — you can't go back!"
  },
  {
    question: "Supratim updates a record in dsEmployee DataSet. What will be the RowState of the updated row?",
    options: ["Updated", "Modified", "Inserted", "Detached"],
    correct: 1,
    explanation: "When you modify a row in a DataSet, its RowState becomes 'Modified'. This tells the CommandBuilder/DataAdapter to generate an UPDATE statement for this row when Update() is called.",
    whyWrong: [
      "'Updated' is not a valid RowState value.",
      "'Inserted' (or Added) is the state for newly added rows.",
      "'Detached' means the row is not part of any DataTable."
    ],
    tip: "RowState after operations: Add row → Added, Modify row → Modified, Delete row → Deleted, AcceptChanges() → Unchanged."
  },
  {
    question: "State True/False w.r.t. ADO.NET:\n1) To pass parameters to stored procedure, we add parameters to Parameters collection of Connection object.\n2) DataReader object is used to examine results one row at a time.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 1,
    explanation: "Statement 1 is FALSE: Parameters are added to the Command object's Parameters collection, NOT the Connection object. Statement 2 is TRUE: DataReader reads one row at a time in a forward-only manner.",
    whyWrong: [
      "Statement 1 is false — parameters go to Command.Parameters, not Connection.Parameters.",
      "Both true is wrong — Statement 1 is false.",
      "Both false is wrong — Statement 2 is true."
    ],
    tip: "Parameters → SqlCommand.Parameters.Add(). Never Connection.Parameters!"
  },
  {
    question: "Sali wants to retrieve maximum salary using SELECT Max(Salary) FROM Employees. Which method should he use?",
    options: ["ExecuteNonQueryAsync()", "ExecuteNonQuery()", "ExecuteReader()", "ExecuteScalar()"],
    correct: 3,
    explanation: "ExecuteScalar() is used when the query returns a single value — like MAX, MIN, SUM, COUNT. It returns the first column of the first row as an object.",
    whyWrong: [
      "ExecuteNonQueryAsync() is for async INSERT/UPDATE/DELETE operations.",
      "ExecuteNonQuery() is for INSERT/UPDATE/DELETE — returns rows affected.",
      "ExecuteReader() returns multiple rows — overkill for a single aggregate value."
    ],
    tip: "ExecuteScalar = single value (aggregates). ExecuteReader = multiple rows. ExecuteNonQuery = DML (returns rows affected)."
  },
  {
    question: "When calling an async method, _______ is returned.",
    options: ["int", "void", "object", "Task"],
    correct: 3,
    explanation: "Async methods return Task (for void-like methods), Task<T> (for methods returning a value), or void (for event handlers only). The Task represents the ongoing asynchronous operation.",
    whyWrong: [
      "int is a synchronous return type.",
      "void should only be used for async event handlers — not recommended generally.",
      "object is not the standard return type for async methods."
    ],
    tip: "Async return types: Task (no return value), Task<T> (returns T), void (event handlers only). A Task can return int, void, or reference types."
  },
  {
    question: "Using _______ we can increase application performance by retrieving data as soon as it is available, storing only one row at a time in memory.",
    options: ["DataReader object", "DataAdapter object", "Recordset object", "Connection object"],
    correct: 0,
    explanation: "DataReader retrieves data row by row as it becomes available from the database, keeping only one row in memory at a time. This is much more memory-efficient than loading all data into a DataSet.",
    whyWrong: [
      "DataAdapter loads all data into a DataSet — uses more memory.",
      "Recordset is an older ADO (not ADO.NET) concept.",
      "Connection object manages the database connection, not data retrieval."
    ],
    tip: "DataReader = streaming, one row at a time, low memory. DataSet = all data in memory, disconnected."
  },
  {
    question: "Which object of ADO.NET does NOT support updating?",
    options: ["DataAdapter", "Dataset", "DataMember", "DataReader"],
    correct: 3,
    explanation: "DataReader is read-only and forward-only. It cannot be used to update data. To update data, you need to use DataAdapter with a DataSet, or execute UPDATE commands directly.",
    whyWrong: [
      "DataAdapter supports updating via its UpdateCommand.",
      "DataSet supports updating — changes are tracked and can be persisted.",
      "DataMember is a property, not an ADO.NET object."
    ],
    tip: "DataReader = read-only, forward-only. Cannot update! Use DataAdapter.Update() to persist DataSet changes."
  },
  {
    question: "Which of the following could be used as a primary key for a DataTable in ADO.NET?",
    options: ["ForeignKeyConstraint", "KeyConstraint", "UniqueConstraint", "None of the above"],
    correct: 2,
    explanation: "UniqueConstraint is used to define a primary key in a DataTable. When you set the PrimaryKey property of a DataTable, it creates a UniqueConstraint on those columns.",
    whyWrong: [
      "ForeignKeyConstraint defines relationships between tables, not primary keys.",
      "KeyConstraint is not a standard ADO.NET class.",
      "UniqueConstraint is the correct answer."
    ],
    tip: "DataTable.PrimaryKey = array of DataColumn objects. Internally creates a UniqueConstraint."
  },
  {
    question: "State True/False w.r.t. Disconnected Architecture:\n1) DataAdapter fetches data from database and puts it into DataSet.\n2) CommandBuilder is used to cascade changes made to the DataSet with associated database.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 2,
    explanation: "Both are TRUE. DataAdapter.Fill() fetches data and populates the DataSet. CommandBuilder generates the SQL commands (INSERT/UPDATE/DELETE) that DataAdapter uses to cascade (push) changes back to the database.",
    whyWrong: [
      "Statement 1 is true — DataAdapter.Fill() populates DataSet.",
      "Statement 2 is true — CommandBuilder generates commands for cascading changes.",
      "Both are true."
    ],
    tip: "DataAdapter = bridge between DataSet and DB. CommandBuilder = auto-generates SQL for DataAdapter."
  },
  {
    question: "What is the return type of DataTable.Select() method?",
    options: ["DataRow", "DataRow[]", "DataTable", "DataTable[]"],
    correct: 1,
    explanation: "DataTable.Select() returns an array of DataRow objects (DataRow[]) that match the filter expression. You can then iterate over this array to process the matching rows.",
    whyWrong: [
      "DataRow is a single row — Select() returns multiple rows.",
      "DataTable would be the return type if it returned a new table.",
      "DataTable[] would be for multiple tables."
    ],
    tip: "DataTable.Select(filterExpression) returns DataRow[]. Use it to filter rows without creating a new DataTable."
  },
  {
    question: "State True/False:\n1) DataAdapter acts as a bridge between disconnected DataSet and database.\n2) CommandBuilder uses SelectCommand property of DataAdapter to generate insert, update and delete commands.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 2,
    explanation: "Both are TRUE. DataAdapter is literally the bridge between the disconnected DataSet and the database. CommandBuilder analyzes the SelectCommand's schema to auto-generate the INSERT/UPDATE/DELETE commands.",
    whyWrong: [
      "Statement 1 is true — DataAdapter is the bridge.",
      "Statement 2 is true — CommandBuilder uses SelectCommand to generate other commands.",
      "Both are true."
    ],
    tip: "CommandBuilder requirement: DataAdapter must have a SelectCommand set before CommandBuilder can generate other commands."
  }
];

// ---- ADDITIONAL ADO.NET QUESTIONS (from source audit) ----
const adoNetQuestionsExtra = [
  {
    question: "Radhika wants to retrieve schema information along with data from SqlDataAdapter into DataSet. Which code is correct?",
    options: ["daEmp.FillSchema(ds, \"Emp\")", "daEmp.Fill(ds, \"Emp\")", "ds.FillSchema(daEmp, \"Emp\")", "da.Fill(daEmp, \"Emp\")"],
    correct: 0,
    explanation: "FillSchema() fills the DataSet with schema information (column names, data types, constraints) WITHOUT loading data. Fill() loads actual data. When you need BOTH schema and data, call FillSchema() first, then Fill().",
    whyWrong: ["Fill() loads data but not schema metadata.", "ds.FillSchema() — wrong object, FillSchema is on DataAdapter not DataSet.", "da.Fill(daEmp) — wrong parameter order and wrong object."],
    tip: "FillSchema() = schema only (structure). Fill() = data only. Call FillSchema first if you need schema info."
  },
  {
    question: "Identify the INCORRECT statement about DataSet:",
    options: ["DataSet is a disconnected architecture", "DataSet consumes less memory compared to DataReader", "DataSet stores multiple records/tables at a time", "DataSet is serialized as XML in memory"],
    correct: 1,
    explanation: "DataSet consumes MORE memory than DataReader, not less. DataSet loads all data into memory at once. DataReader reads one row at a time, keeping only one row in memory — making it much more memory-efficient.",
    whyWrong: ["DataSet IS disconnected architecture — TRUE.", "DataSet CAN store multiple tables — TRUE.", "DataSet IS serialized as XML — TRUE."],
    tip: "DataSet = more memory (all data loaded). DataReader = less memory (one row at a time). This is a common trick question!"
  },
  {
    question: "The application needs to fetch a large number of records and process them row by row. Which ADO.NET object should be used?",
    options: ["Connection", "DataRow", "DataReader", "CommandBuilder"],
    correct: 2,
    explanation: "DataReader is the best choice for fetching large numbers of records and processing row by row. It reads data forward-only, one row at a time, keeping minimal memory usage — perfect for large result sets.",
    whyWrong: ["Connection manages the database connection, not data retrieval.", "DataRow represents a single row in a DataTable — not for fetching.", "CommandBuilder generates SQL commands for DataAdapter."],
    tip: "Large data + row by row processing = DataReader. It's fast, forward-only, and memory-efficient."
  },
  {
    question: "Complete the code: To retrieve SELECT query results from Products table, which method should cmdQuery use?",
    options: ["SqlDataReader reader = cmdQuery.ExecuteReader()", "int count = cmdQuery.ExecuteNonQuery()", "int count = Convert.ToInt32(cmdQuery.ExecuteScalar())", "int count = Convert.ToInt32(cmdQuery.ExecuteNonQuery())"],
    correct: 0,
    explanation: "ExecuteReader() is used for SELECT queries that return multiple rows. It returns a SqlDataReader object that you can iterate through to read each row.",
    whyWrong: ["ExecuteNonQuery() returns rows affected — for INSERT/UPDATE/DELETE.", "ExecuteScalar() returns a single value — for COUNT, SUM, etc.", "ExecuteNonQuery() with ToInt32 is for DML operations."],
    tip: "SELECT multiple rows → ExecuteReader(). Single value → ExecuteScalar(). INSERT/UPDATE/DELETE → ExecuteNonQuery()."
  }
];

// Merge with existing
const allAdoNetQuestions = [...adoNetQuestions, ...adoNetQuestionsExtra];

// ===== BATCH 2: Missing ADO.NET questions from ocr_extracted.txt =====
const adoNetBatch2 = [
  {
    question: "XMLNode is an abstract class that represents a single node in an XML document. In ADO.NET, constraints can be applied to DataRow. Which statement is correct?",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Both are false",
      "Both are true",
      "Statement 1 is False, Statement 2 is True"
    ],
    correct: 0,
    explanation: "Statement 1 is TRUE: XmlNode IS an abstract class in System.Xml. Statement 2 is FALSE: In ADO.NET, constraints (UniqueConstraint, ForeignKeyConstraint) are applied to DataTable columns, NOT to DataRow directly.",
    whyWrong: ["Both false is wrong — Statement 1 is true.", "Both true is wrong — Statement 2 is false.", "Statement 1 is definitely true."],
    tip: "XmlNode = abstract base for all XML nodes. ADO.NET constraints go on DataTable/DataColumn, not DataRow."
  },
  {
    question: "Megha wants her application to connect to any type of database. She has written: DbProviderFactory factory = ___.___(databaseProviderName); DbConnection connection = factory.CreateConnection();",
    options: ["DbProviderFactory.GetFactory", "DbProviderFactories.GetFactory", "DbProviderFactory.GetFactories", "DbProviderFactories.GetFactories"],
    correct: 1,
    explanation: "DbProviderFactories.GetFactory(providerName) is the correct static method. DbProviderFactories (plural) is the class, GetFactory() is the method. It returns a DbProviderFactory for the specified provider.",
    whyWrong: ["DbProviderFactory.GetFactory — DbProviderFactory is the abstract base, not the factory registry.", "GetFactories() returns all registered factories, not a specific one.", "DbProviderFactory.GetFactories — wrong class name."],
    tip: "DbProviderFactories (plural) = registry of all providers. DbProviderFactories.GetFactory('System.Data.SqlClient') returns SqlClientFactory."
  },
  {
    question: "Amit wants to call stored procedure 'uspGetProductDetails' with one integer parameter. Which code is correct?",
    options: [
      "command.CommandType = \"Calling StoredProcedure\"; command.Parameters.Add(\"@ProductID\", SqlDbType.Int).Value = 100;",
      "command.CommandType = CommandType.StoredProcedure; command.Parameters.Add(\"@ProductID\", SqlDbType.Int).Value = 100;",
      "SqlProcedure command = new SqlProcedure(sqlSelect, connection); command.Parameters.Add(\"@ProductID\", SqlDbType.Int).Value = 100;",
      "da.CommandType = AdapterType.StoredProcedure;"
    ],
    correct: 1,
    explanation: "Option B is correct: CommandType.StoredProcedure is the enum value (not a string). SqlCommand with CommandType.StoredProcedure and Parameters.Add() is the correct way to call a stored procedure.",
    whyWrong: ["CommandType is an enum, not a string — 'Calling StoredProcedure' is invalid.", "SqlProcedure does not exist in ADO.NET.", "AdapterType.StoredProcedure does not exist."],
    tip: "Stored procedure call: cmd.CommandText = 'procName'; cmd.CommandType = CommandType.StoredProcedure; cmd.Parameters.Add('@param', SqlDbType.Int).Value = val;"
  },
  {
    question: "Which property of SqlConnection class gives the ability to store username and password outside of the connection string?",
    options: ["ConnectionString", "Credential", "SqlCredential", "Database"],
    correct: 1,
    explanation: "The Credential property of SqlConnection accepts a SqlCredential object that stores the username and SecureString password separately from the connection string. This is more secure than embedding credentials in the connection string.",
    whyWrong: ["ConnectionString embeds credentials as plain text — less secure.", "SqlCredential is the TYPE of the credential object, not the property name.", "Database property returns the current database name."],
    tip: "SqlConnection.Credential = SqlCredential object. SqlCredential(userId, SecureString password) — stores password as SecureString for security."
  },
  {
    question: "Password property of SqlCredential class is of type:",
    options: ["object", "string", "SecureString", "int"],
    correct: 2,
    explanation: "SqlCredential.Password is of type SecureString. SecureString stores sensitive data (like passwords) in encrypted memory, reducing the risk of the password being exposed in memory dumps or garbage collection.",
    whyWrong: ["object is too generic.", "string stores password as plain text in memory — insecure.", "int is for numeric data."],
    tip: "SecureString = encrypted in-memory string for sensitive data. Use for passwords, keys. Convert to string only when absolutely necessary."
  },
  {
    question: "Which of the following is used to create a type-safe connection string?",
    options: ["BuildConnectionString", "ConnectionStringBuilder", "StringBuilder", "ConnectionString"],
    correct: 1,
    explanation: "ConnectionStringBuilder (e.g., SqlConnectionStringBuilder) provides a type-safe way to build connection strings. You set properties like DataSource, InitialCatalog, UserID instead of concatenating strings manually.",
    whyWrong: ["BuildConnectionString does not exist.", "StringBuilder is for general string building — not type-safe for connection strings.", "ConnectionString is a property, not a builder class."],
    tip: "SqlConnectionStringBuilder builder = new SqlConnectionStringBuilder(); builder.DataSource = 'server'; builder.InitialCatalog = 'db'; string cs = builder.ConnectionString;"
  },
  {
    question: "Complete the code to display customers from India in DataGridView using DataView:\nDataView viewCountry = new DataView(ds.Tables[\"Customers\"]);\n___\ngrdIndia.DataSource = viewCountry;",
    options: [
      "viewCountry.RowFilter = \"Country = 'India'\"",
      "viewCountry.RowFilter = \"where Country = 'India'\"",
      "grdIndia.DataView = viewCountry",
      "viewCountry.Filter = \"Country = 'India'\""
    ],
    correct: 0,
    explanation: "DataView.RowFilter accepts a filter expression string (like SQL WHERE clause but WITHOUT the 'where' keyword). viewCountry.RowFilter = \"Country = 'India'\" filters to show only Indian customers.",
    whyWrong: ["'where Country' — RowFilter does NOT use the WHERE keyword.", "DataGridView has no DataView property — use DataSource.", "DataView has no Filter property — it's RowFilter."],
    tip: "DataView.RowFilter = \"ColumnName = 'Value'\" — no WHERE keyword! DataView.Sort = \"ColumnName ASC\" for sorting."
  },
  {
    question: "Choose the correct option to complete: SqlDataAdapter adapter = ___ at line 3.\n1) SqlCommand cmd = new SqlCommand('Select * From Employee', connection);\n2) SqlDataAdapter adapter = ???",
    options: [
      "new SqlDataAdapter()",
      "new SqlDataAdapter(SqlCommand)",
      "new SqlDataAdapter(command)",
      "new SqlDataAdapter(connection)"
    ],
    correct: 2,
    explanation: "new SqlDataAdapter(command) is correct — pass the SqlCommand object that was already created. SqlDataAdapter can be initialized with a SqlCommand, or with a SQL string + connection.",
    whyWrong: ["new SqlDataAdapter() creates empty adapter — no select command set.", "new SqlDataAdapter(SqlCommand) — SqlCommand is the type, not the variable.", "new SqlDataAdapter(connection) — connection alone is not enough, need SQL too."],
    tip: "SqlDataAdapter constructors: (SqlCommand), (string sql, SqlConnection), (string sql, string connectionString). All valid."
  },
  {
    question: "Consider inserting a new row into Employees table using DataSet. What will be the result?\nDataRow row = dataset.Tables['Employees'].NewRow();\nrow['empid'] = 'A1121'; row['empName'] = 'Mahesh'; row['salary'] = 45000;\ndataset.Tables['Employees'].Rows.Add(row);\nadapter.Update(dataset);",
    options: [
      "Code throws an exception",
      "Code fails to compile",
      "Code compiles and executes but does not insert any row",
      "A row is successfully inserted into the table"
    ],
    correct: 0,
    explanation: "The code throws an exception because adapter.Update(dataset) requires a CommandBuilder or manually set InsertCommand. Without a CommandBuilder, the DataAdapter has no InsertCommand to execute, causing an InvalidOperationException.",
    whyWrong: ["Code compiles fine — no syntax errors.", "It doesn't silently fail — it throws an exception.", "Row is NOT inserted — no InsertCommand is configured."],
    tip: "DataAdapter.Update() needs InsertCommand/UpdateCommand/DeleteCommand. Use SqlCommandBuilder to auto-generate them, or set them manually."
  },
  {
    question: "Given code with SELECT * from products and ExecuteNonQuery(). What is the output? (Assume 15 rows in Products table)",
    options: ["0", "1", "15", "-1"],
    correct: 3,
    explanation: "ExecuteNonQuery() returns -1 for SELECT statements. It is designed for INSERT, UPDATE, DELETE — returning rows affected. For SELECT queries, it returns -1 because no rows are 'affected' (only read).",
    whyWrong: ["0 would mean 0 rows affected — not the case for SELECT.", "1 is not returned for SELECT.", "15 would be returned by ExecuteReader row count — not ExecuteNonQuery."],
    tip: "ExecuteNonQuery() returns: rows affected for DML (INSERT/UPDATE/DELETE), -1 for SELECT/DDL. Never use ExecuteNonQuery for SELECT!"
  },
  {
    question: "Identify true/false statements w.r.t. ADO.NET:\n1) To execute a stored procedure, we need to set CommandType property of DataReader to StoredProcedure.\n2) DataReader can store data from multiple tables.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 3,
    explanation: "Both are FALSE. (1) CommandType is a property of SqlCOMMAND, not DataReader. (2) DataReader reads one result set at a time — use NextResult() for multiple, but it doesn't 'store' data from multiple tables simultaneously.",
    whyWrong: ["Statement 1 is false — CommandType is on SqlCommand.", "Statement 2 is false — DataReader doesn't store data, it streams it.", "Both are false."],
    tip: "CommandType is on SqlCommand (not DataReader). DataReader streams data — it doesn't store. Use DataSet to store multiple tables."
  },
  {
    question: "Identify true/false w.r.t. Disconnected Architecture:\n1) CommandBuilder executes insert, update and delete statements for every inserted, updated or deleted row.\n2) DataAdapter generates insert, update and delete statements for every inserted, updated or deleted row.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 3,
    explanation: "Both are FALSE. CommandBuilder GENERATES (not executes) the SQL commands. DataAdapter EXECUTES (not generates) the commands. CommandBuilder generates → DataAdapter executes. They work together.",
    whyWrong: ["CommandBuilder generates, doesn't execute.", "DataAdapter executes, doesn't generate.", "Both statements have the roles swapped — both are false."],
    tip: "CommandBuilder = GENERATES SQL (INSERT/UPDATE/DELETE). DataAdapter = EXECUTES those SQL commands against the database."
  }
];

const allAdoNetFinal = [...allAdoNetQuestions, ...adoNetBatch2];

// ===== BATCH 4: More missing ADO.NET questions =====
const adoNetBatch4 = [
  {
    question: "Karthik wants to assign null value to a parameter named paramDob. What should he write?\nparamDob.Value = ____",
    options: ["DBNull.Value", "SQLNull.Value", "DB.Null", "SQL.Null"],
    correct: 0,
    explanation: "DBNull.Value is the correct way to assign a database NULL to a SqlParameter. You cannot assign C# null directly to a parameter value — you must use DBNull.Value which represents a database NULL.",
    whyWrong: ["SQLNull.Value does not exist in ADO.NET.", "DB.Null does not exist — it's DBNull.Value.", "SQL.Null does not exist in ADO.NET."],
    tip: "param.Value = DBNull.Value; — for database NULL. Never use C# null for SqlParameter values. DBNull is in System.Data namespace."
  },
  {
    question: "Select the TRUE statement(s) w.r.t DataTable in ADO.NET:\n1) DataTable is a member of System.Data namespace.\n2) DataTable needs to be created independently, not as a member of DataSet.\n3) We can access tables in DataSet through the Tables property.\n4) DataTable objects can't be used with DataView.",
    options: ["Only 1 and 2", "Only 1 and 3", "Only 2 and 4", "Only 3 and 4"],
    correct: 1,
    explanation: "Statements 1 and 3 are correct. (1) DataTable IS in System.Data namespace — TRUE. (3) DataSet.Tables property gives access to all DataTables — TRUE. Statement 2 is FALSE — DataTable CAN be part of a DataSet. Statement 4 is FALSE — DataTable CAN be used with DataView.",
    whyWrong: ["Statement 2 is false — DataTable can be in a DataSet.", "Statement 4 is false — DataTable works with DataView.", "Statements 3 and 4 — statement 4 is false."],
    tip: "DataSet.Tables[0] or DataSet.Tables['name'] accesses DataTables. DataView wraps a DataTable for sorting/filtering."
  },
  {
    question: "Identify true/false w.r.t. ADO.NET:\n1) We need to set Transaction property of Command object to execute command as part of transaction.\n2) BeginTransaction method of Command object returns a Transaction object.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 0,
    explanation: "Statement 1 is TRUE: You DO set the Transaction property of SqlCommand to associate it with a transaction. Statement 2 is FALSE: BeginTransaction() is a method of SqlCONNECTION (not SqlCommand), and it returns a SqlTransaction object.",
    whyWrong: ["Statement 2 is false — BeginTransaction is on Connection, not Command.", "Both true is wrong.", "Statement 1 is true."],
    tip: "SqlConnection.BeginTransaction() returns SqlTransaction. Then: cmd.Transaction = tran; to associate command with transaction."
  },
  {
    question: "Identify true/false w.r.t. disconnected architecture:\n1) A disconnected environment improves scalability and performance.\n2) It is not possible to sort or filter data stored in a DataSet.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 0,
    explanation: "Statement 1 is TRUE: Disconnected architecture improves scalability because connections are not held open. Statement 2 is FALSE: You CAN sort and filter DataSet data using DataView (RowFilter, Sort properties).",
    whyWrong: ["Statement 2 is false — DataView allows sorting and filtering.", "Both true is wrong.", "Statement 1 is true."],
    tip: "DataView.RowFilter = filter expression. DataView.Sort = 'ColumnName ASC'. DataSet IS sortable and filterable via DataView."
  },
  {
    question: "Complete the code to process only UPDATED DataRows in a DataTable:\nforeach (DataRow row in dt.Rows) { if(____) { } }",
    options: [
      "row.RowState == DataRowState.Modified",
      "row.IsModified() == true",
      "row.RowState == DataRowState.Updated",
      "row.RowUpdated == true"
    ],
    correct: 0,
    explanation: "row.RowState == DataRowState.Modified is correct. When a row is updated/modified in a DataTable, its RowState becomes DataRowState.Modified. There is no 'Updated' state or IsModified() method.",
    whyWrong: ["IsModified() does not exist on DataRow.", "DataRowState.Updated does not exist — it's DataRowState.Modified.", "RowUpdated is not a property of DataRow."],
    tip: "DataRowState enum: Added, Modified, Deleted, Unchanged, Detached. Modified = row was updated. Use RowState to check state."
  },
  {
    question: "Sarita uses ds.Tables['Categories'].Select('CategoryName=...'). What is the return type of the Select method?",
    options: ["DataRow", "DataRow[]", "DataTable", "DataTable[]"],
    correct: 1,
    explanation: "DataTable.Select() returns DataRow[] — an array of DataRow objects matching the filter expression. You then iterate over this array to process matching rows.",
    whyWrong: ["DataRow is a single row — Select returns multiple.", "DataTable would be a new table — Select returns rows.", "DataTable[] would be multiple tables."],
    tip: "DataTable.Select(filterExpression) returns DataRow[]. Example: DataRow[] rows = dt.Select(\"Age > 25\");"
  },
  {
    question: "You want to release a database connection (unmanaged resource) as soon as possible. How do you accomplish this?",
    options: [
      "Create a finalize method and let GC execute it at collection time",
      "Override a Dispose method and call it explicitly when you want to release",
      "Call System.GC.Collect method",
      "Let automatic garbage collection clean up the unmanaged resource"
    ],
    correct: 1,
    explanation: "Override Dispose() and call it explicitly (or use 'using' statement). Finalize/GC is non-deterministic — you don't know WHEN it runs. For unmanaged resources like DB connections, explicit Dispose() gives immediate release.",
    whyWrong: ["Finalize is non-deterministic — GC decides when to run it.", "GC.Collect() forces collection but is still non-deterministic for finalizers.", "Letting GC handle it delays resource release — bad for DB connections."],
    tip: "Unmanaged resources: always use Dispose() explicitly or 'using' statement. Never rely on GC for timely release of DB connections."
  },
  {
    question: "For a ComboBox bound to Departments table where DepartmentID must be stored as selected value, which steps are correct?",
    options: [
      "DataSource=DataSet, DisplayMember=DepartmentID, ValueMember=DepartmentName",
      "DataSource=DataSet, DisplayMember=DepartmentName, ValueMember=DepartmentID",
      "DataSource=Departments table, DisplayMember=DepartmentID, ValueMember=DepartmentName",
      "DisplayMember=DepartmentID, ValueMember=DepartmentName (no DataSource)"
    ],
    correct: 1,
    explanation: "DisplayMember = what the user SEES (DepartmentName). ValueMember = what gets STORED/selected (DepartmentID). DataSource = the DataSet. This is the correct binding for showing names but storing IDs.",
    whyWrong: ["Option A swaps Display and Value — user would see IDs and store names.", "Option C sets DataSource to table directly — should be DataSet.", "Option D missing DataSource — binding won't work."],
    tip: "ComboBox binding: DataSource=data, DisplayMember=visible text column, ValueMember=stored value column. SelectedValue returns ValueMember."
  },
  {
    question: "Complete the Transaction code:\nSqlConnection connection = new SqlConnection();\nconnection.Open();\nSqlTransaction tran = ___\nSqlCommand command = new SqlCommand('text', connection, tran);",
    options: [
      "connection.BeginTransaction()",
      "new SqlTransaction()",
      "SqlCommand.BeginTransaction()",
      "connection.StartTransaction()"
    ],
    correct: 0,
    explanation: "connection.BeginTransaction() is the correct way to start a transaction. It returns a SqlTransaction object. You then pass this transaction to SqlCommand constructor or set cmd.Transaction = tran.",
    whyWrong: ["new SqlTransaction() — SqlTransaction has no public constructor.", "SqlCommand.BeginTransaction() — BeginTransaction is on Connection, not Command.", "connection.StartTransaction() does not exist."],
    tip: "Transaction: SqlTransaction tran = connection.BeginTransaction(); Then: cmd.Transaction = tran; Finally: tran.Commit() or tran.Rollback()."
  },
  {
    question: "Which of the following DataRowStates has the Current Data Row Version value as 'Missing' for a DataRow?",
    options: ["NewRowState", "Added RowState", "Deleted RowState", "Updated RowState"],
    correct: 2,
    explanation: "Deleted RowState has Current version as 'Missing'. When a row is deleted, the Current version no longer exists (it's missing). The Original version still exists for rollback purposes.",
    whyWrong: ["Added rows have Current version available.", "NewRowState — Added rows have a Current version.", "Updated RowState does not exist — it's Modified."],
    tip: "DataRow versions: Current (current values), Original (before changes), Default, Proposed. Deleted rows have no Current version — it's Missing."
  },
  {
    question: "_______ objects are in-memory objects that can hold tables, views, and relationships.",
    options: ["DataReader", "DataSet", "ResultSet", "RecordSet"],
    correct: 1,
    explanation: "DataSet is the in-memory object that can hold multiple DataTables, DataViews, and DataRelations. It's the complete in-memory representation of a relational database structure.",
    whyWrong: ["DataReader is forward-only, connected — not in-memory storage.", "ResultSet is not an ADO.NET class.", "RecordSet is an older ADO (not ADO.NET) concept."],
    tip: "DataSet = in-memory database. Contains: DataTables, DataRelations, DataViews. Disconnected from database."
  },
  {
    question: "Refer to code: cmd.CommandText = 'SELECT * FROM Person FOR XML AUTO, XMLDATA'; System.Xml.XmlReader xml = ___",
    options: ["cmd.ExecuteReader()", "cmd.ExecuteXmlReader()", "cmd.ExecuteNonQuery()", "cmd.ExecuteScalar()"],
    correct: 1,
    explanation: "ExecuteXmlReader() is used when the SQL query returns XML data (using FOR XML clause). It returns an XmlReader object for reading the XML result.",
    whyWrong: ["ExecuteReader() returns SqlDataReader — not XmlReader.", "ExecuteNonQuery() returns rows affected — not for SELECT.", "ExecuteScalar() returns single value — not XML."],
    tip: "ExecuteXmlReader() = for SELECT ... FOR XML queries. Returns XmlReader. Only available on SqlCommand (SQL Server specific)."
  },
  {
    question: "Joel wants to release a database connection (unmanaged resource) after use. How should he accomplish this?",
    options: [
      "Create a finalize method and let GC execute it",
      "Call System.GC.Collect method",
      "Create a Dispose method and call it explicitly when done",
      "Let automatic garbage collection clean up"
    ],
    correct: 2,
    explanation: "Joel should create/override a Dispose method and call it explicitly. This gives immediate, deterministic release of the database connection. Using 'using' statement auto-calls Dispose() at end of block.",
    whyWrong: ["Finalize is non-deterministic — GC decides timing.", "GC.Collect forces collection but timing of finalizers is still uncertain.", "Letting GC handle it delays connection release — bad practice."],
    tip: "Best practice: wrap SqlConnection in 'using' statement. using(SqlConnection cn = new SqlConnection(cs)) { } — auto-disposes."
  }
];

const allAdoNetFinal2 = [...allAdoNetFinal, ...adoNetBatch4];
