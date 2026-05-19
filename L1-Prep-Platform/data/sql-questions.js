// ============================================================
// SQL Server Questions — ALL from source material
// ============================================================
const sqlQuestions = [
  {
    question: "Which function can be used to find out the error number inside a catch block in SQL Server?",
    options: ["@@ERROR", "@@ERROR()", "ERROR_NUMBER()", "ERROR_STATUS()"],
    correct: 2,
    explanation: "ERROR_NUMBER() is the correct function to retrieve the error number inside a CATCH block in SQL Server's TRY...CATCH construct. @@ERROR is the older approach and only works immediately after the error statement.",
    whyWrong: [
      "@@ERROR works but only immediately after the error — not reliable inside CATCH.",
      "@@ERROR() — @@ERROR is a variable, not a function, so () is invalid.",
      "ERROR_STATUS() does not exist in SQL Server."
    ],
    tip: "Inside CATCH block use: ERROR_NUMBER(), ERROR_MESSAGE(), ERROR_SEVERITY(), ERROR_STATE(), ERROR_LINE(), ERROR_PROCEDURE()."
  },
  {
    question: "Mohit wants to select the average salary for each department. Which query is correct?",
    options: [
      "SELECT dept, avg(salary) FROM employee GROUP BY dept",
      "SELECT dept, avg(salary) FROM employee GROUP BY avg(salary)",
      "SELECT dept, avg(salary) FROM employee",
      "SELECT dept, avg(salary) FROM employee GROUP BY dept having avg(salary) > 20000"
    ],
    correct: 0,
    explanation: "To get average salary per department, use GROUP BY dept. Every non-aggregate column in SELECT must appear in GROUP BY. Option A is the simplest correct answer.",
    whyWrong: [
      "GROUP BY avg(salary) — you cannot GROUP BY an aggregate function.",
      "Without GROUP BY, avg(salary) would return one row for the entire table.",
      "Option D adds a HAVING filter (>20000) which is not required by the question."
    ],
    tip: "GROUP BY rule: every column in SELECT that is NOT inside an aggregate function MUST be in GROUP BY."
  },
  {
    question: "Identify true or false:\n1. Primary Key Column cannot accept null value.\n2. Unique Key Column can accept 1 null value.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is True, Statement 2 is True",
      "Statement 1 is False, Statement 2 is True",
      "Statement 1 is False, Statement 2 is False"
    ],
    correct: 1,
    explanation: "Both are TRUE. Primary Key = NOT NULL + UNIQUE (cannot accept any null). Unique Key = UNIQUE but CAN accept ONE null value (in SQL Server). This is a key difference between PRIMARY KEY and UNIQUE constraint.",
    whyWrong: [
      "Statement 2 is also true — UNIQUE allows one NULL.",
      "Statement 1 is also true — PRIMARY KEY never allows NULL.",
      "Both are true."
    ],
    tip: "PRIMARY KEY = NOT NULL + UNIQUE (no nulls). UNIQUE KEY = UNIQUE but allows ONE null. Very commonly tested!"
  },
  {
    question: "Match the SQL transaction commands:\n1-Commit, 2-Rollback, 3-Save Transaction, 4-Begin Transaction\nA-Roll back a portion, B-Completion of transaction, C-Initiates transaction, D-Reversed from pending state",
    options: ["1-B, 2-D, 3-A, 4-C", "1-C, 2-B, 3-D, 4-A", "1-B, 2-C, 3-A, 4-D", "1-A, 2-B, 3-C, 4-D"],
    correct: 0,
    explanation: "1-Commit → B (Indicates completion of transaction). 2-Rollback → D (Reverses transaction from pending state). 3-Save Transaction → A (Creates a savepoint to roll back a portion). 4-Begin Transaction → C (Initiates the transaction).",
    whyWrong: [
      "1-C would mean Commit=Initiates — wrong, Begin Transaction initiates.",
      "1-B, 2-C would mean Rollback=Initiates — wrong.",
      "1-A would mean Commit=Roll back portion — wrong."
    ],
    tip: "BEGIN = start, COMMIT = end/save, ROLLBACK = undo all, SAVE TRANSACTION = create savepoint for partial rollback."
  },
  {
    question: "A user runs 5 INSERT statements followed by GO. How many times will the INSERT trigger fire?",
    options: ["1 time", "5 times", "Will not fire at all", "Twice"],
    correct: 0,
    explanation: "An INSERT trigger fires ONCE per batch, not once per row. The 5 INSERT statements are in one batch (before GO). The trigger fires once for the entire batch. The inserted pseudo-table inside the trigger will contain all 5 rows.",
    whyWrong: [
      "5 times is wrong — triggers fire per statement/batch, not per row.",
      "It will fire — there are valid INSERT statements.",
      "Twice is wrong — one batch = one trigger fire."
    ],
    tip: "DML Triggers fire ONCE per statement (not per row). The inserted/deleted tables inside the trigger contain ALL affected rows."
  },
  {
    question: "Choose the correct statement about: INSERT INTO Temp_Cust SELECT * FROM Customer WHERE cust_type = 'B'",
    options: [
      "Inserts into Customer table taking data from Temp_Cust table",
      "Inserts into Temp_Cust table taking all rows from Customer table",
      "Inserts into Temp_Cust table taking selected rows from Customer table",
      "Error, as SELECT cannot be used with INSERT statement"
    ],
    correct: 2,
    explanation: "INSERT INTO ... SELECT is valid SQL. It inserts into Temp_Cust the rows from Customer WHERE cust_type = 'B' — which is a subset (selected rows), not all rows.",
    whyWrong: [
      "The INSERT target is Temp_Cust, not Customer.",
      "Not ALL rows — only WHERE cust_type = 'B'.",
      "INSERT INTO ... SELECT is perfectly valid SQL syntax."
    ],
    tip: "INSERT INTO table SELECT ... FROM source WHERE condition — inserts filtered rows from source into target table."
  },
  {
    question: "State true or false: When a primary key is created on a table, a unique clustered index will be created.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. By default in SQL Server, creating a PRIMARY KEY automatically creates a UNIQUE CLUSTERED INDEX on that column(s). You can override this to create a non-clustered index instead, but the default is clustered.",
    whyWrong: ["FALSE is incorrect — the default behavior is to create a unique clustered index."],
    tip: "PRIMARY KEY → Unique Clustered Index (default). UNIQUE constraint → Unique Non-Clustered Index (default). Can be overridden."
  },
  {
    question: "What does this query return?\nSELECT b.book_id, b.book_title, p.publ_name FROM Books b RIGHT OUTER JOIN Publisher p ON b.publ_id = p.publ_id WHERE b.book_type = 'DB'",
    options: [
      "All 'DB' book titles and publisher names even though there is no publisher for some",
      "All 'DB' book titles and their publisher names matching in Publisher table",
      "DB book titles and all publisher names including those who had not published 'DB' books",
      "All 'DB' books from Books table as well as all publisher names from Publisher table"
    ],
    correct: 1,
    explanation: "RIGHT OUTER JOIN returns all rows from the RIGHT table (Publisher) plus matching rows from LEFT (Books). BUT the WHERE clause b.book_type = 'DB' filters to only DB books. This effectively makes it an INNER JOIN for DB books — only matching rows are returned.",
    whyWrong: [
      "The WHERE clause filters out non-matching books, so not 'even though no publisher'.",
      "RIGHT JOIN would include all publishers, but WHERE b.book_type='DB' filters this.",
      "Not all publishers — WHERE clause restricts to DB books only."
    ],
    tip: "RIGHT OUTER JOIN + WHERE on left table = effectively INNER JOIN. The WHERE clause nullifies the outer join effect."
  },
  {
    question: "Which of the following is the correct way to find the error number inside a CATCH block?",
    options: ["@@ERROR", "@@ERROR()", "ERROR_NUMBER()", "ERROR_STATUS()"],
    correct: 2,
    explanation: "ERROR_NUMBER() is the correct function inside a TRY...CATCH block. It returns the error number of the error that caused the CATCH block to execute.",
    whyWrong: [
      "@@ERROR must be checked immediately after the error statement — unreliable in CATCH.",
      "@@ERROR() — @@ERROR is not a function.",
      "ERROR_STATUS() does not exist."
    ],
    tip: "TRY...CATCH error functions: ERROR_NUMBER(), ERROR_MESSAGE(), ERROR_SEVERITY(), ERROR_STATE()."
  },
  {
    question: "State True or False: Columns used for joining should not have NULL values, and INNER JOIN clause should be used.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. For JOIN operations, especially INNER JOIN, the join columns should not have NULL values because NULL = NULL evaluates to UNKNOWN (not TRUE) in SQL. NULLs in join columns can cause rows to be excluded unexpectedly.",
    whyWrong: ["FALSE is incorrect — NULLs in join columns cause issues with INNER JOIN."],
    tip: "NULL = NULL is UNKNOWN in SQL (not TRUE). Use IS NULL / IS NOT NULL to check for NULLs. Avoid NULLs in join columns."
  },
  {
    question: "Which SQL Server data type maps to .NET decimal type?",
    options: ["char", "money", "byte", "int"],
    correct: 1,
    explanation: "SQL Server's money data type maps to System.Decimal in .NET. The decimal type provides the precision needed for financial calculations. Money in SQL Server has 4 decimal places of precision.",
    whyWrong: [
      "char maps to System.String or System.Char.",
      "byte maps to System.Byte.",
      "int maps to System.Int32."
    ],
    tip: "SQL Server → .NET: money→decimal, int→Int32, bigint→Int64, bit→bool, datetime→DateTime, varchar→String."
  },
  {
    question: "Identify true/false w.r.t. ADO.NET connected architecture:\n1) Application interacts with data source through SQL requests using connection and command objects.\n2) After execution of command, resultset is fetched and used for read operations.",
    options: [
      "Statement 1 is True, Statement 2 is False",
      "Statement 1 is False, Statement 2 is True",
      "Both are True",
      "Both are False"
    ],
    correct: 2,
    explanation: "Both are TRUE. In connected architecture: (1) The application uses Connection and Command objects to send SQL to the database. (2) The result is fetched via DataReader for read operations while the connection stays open.",
    whyWrong: [
      "Statement 2 is also true.",
      "Statement 1 is also true.",
      "Both are true."
    ],
    tip: "Connected architecture: Connection + Command + DataReader. All require an open connection throughout."
  },
  {
    question: "You have written 'SELECT * FROM Customers; SELECT * FROM Products' in SqlCommand. Which object allows access to the second result set (Products)?",
    options: ["NextTable", "NextData", "NextResult", "NextValues", "None of these"],
    correct: 2,
    explanation: "NextResult() advances the DataReader to the next result set when a batch SQL statement returns multiple result sets. After reading Customers, call reader.NextResult() to move to the Products result set.",
    whyWrong: [
      "NextTable() does not exist in ADO.NET.",
      "NextData() does not exist in ADO.NET.",
      "NextValues() does not exist in ADO.NET."
    ],
    tip: "Multiple result sets in one SqlCommand: use NextResult() to advance to the next result set."
  }
];

// ===== BATCH 6: Additional SQL questions =====
const sqlBatch6 = [
  {
    question: "State true or false: When a primary key is created on a table, a unique clustered index will be created.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. By default in SQL Server, creating a PRIMARY KEY automatically creates a UNIQUE CLUSTERED INDEX on that column(s). You can override this behavior to create a non-clustered index instead, but the default is always clustered.",
    whyWrong: ["FALSE is incorrect — the default behavior is to create a unique clustered index."],
    tip: "PRIMARY KEY → Unique Clustered Index (default). UNIQUE constraint → Unique Non-Clustered Index (default). A table can have only ONE clustered index."
  },
  {
    question: "Identify true/false w.r.t. ADO.NET connected architecture:\n1) Application interacts with data source through SQL requests using connection and command objects.\n2) After execution of command, resultset is fetched and used for read operations.",
    options: [
      "Statement 1 True, Statement 2 False",
      "Statement 1 False, Statement 2 True",
      "Both are True",
      "Both are False"
    ],
    correct: 2,
    explanation: "Both are TRUE. In connected architecture: (1) Connection and Command objects send SQL to the database. (2) The result is fetched via DataReader for read operations while the connection stays open.",
    whyWrong: ["Statement 2 is also true.", "Statement 1 is also true.", "Both are true."],
    tip: "Connected architecture: Connection + Command + DataReader. All require an open connection throughout the operation."
  },
  {
    question: "You have written 'SELECT * FROM Customers; SELECT * FROM Products' in SqlCommand. Which object allows access to the second result set?",
    options: ["NextTable", "NextData", "NextResult", "NextValues"],
    correct: 2,
    explanation: "NextResult() advances the DataReader to the next result set when a batch SQL statement returns multiple result sets. After reading Customers, call reader.NextResult() to move to the Products result set.",
    whyWrong: ["NextTable() does not exist in ADO.NET.", "NextData() does not exist in ADO.NET.", "NextValues() does not exist in ADO.NET."],
    tip: "Multiple result sets: use NextResult() to advance. Read() moves to next row within current result set. NextResult() moves to next result set."
  },
  {
    question: "Identify true/false w.r.t. ADO.NET:\n1) We cannot pass parameters to Command object.\n2) Stored procedures can return a value.",
    options: [
      "Statement 1 True, Statement 2 False",
      "Statement 1 False, Statement 2 True",
      "Both are True",
      "Both are False"
    ],
    correct: 0,
    explanation: "Per the exam dump, option [1] is correct: Statement 1 True, Statement 2 False. This is a tricky question — the exam answer indicates Statement 1 (cannot pass parameters) is marked True and Statement 2 (stored procedures can return) is False.",
    whyWrong: ["This is the exact answer from the exam dump.", "Both true is not the exam answer.", "Both false is not the exam answer."],
    tip: "This is a tricky exam question. The answer per the actual exam dump is: Statement 1 True, Statement 2 False."
  },
  {
    question: "Which of the following provides a way for DataReader to handle rows with large binary or string values?",
    options: ["CommandBehavior.SequentialAccess", "CommandBehavior.CloseConnection", "DataAdapter", "DataReader"],
    correct: 0,
    explanation: "CommandBehavior.SequentialAccess allows the DataReader to handle large binary or string values efficiently by reading them as a stream, column by column in sequence, rather than loading the entire row into memory at once.",
    whyWrong: ["CloseConnection closes the connection when DataReader is closed.", "DataAdapter is for disconnected architecture.", "DataReader alone doesn't specify how to handle large values."],
    tip: "SequentialAccess = for BLOBs (large binary/string). Must read columns in order — cannot go back. Use GetBytes() or GetChars() to stream data."
  },
  {
    question: "State True or False: Two data adapters can be connected to the same datasource by using a single connection object.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. Multiple DataAdapters can share the same SqlConnection object. Each DataAdapter can have its own SelectCommand pointing to different tables/queries, but they can all use the same connection.",
    whyWrong: ["FALSE is incorrect — multiple DataAdapters can share one connection."],
    tip: "One SqlConnection can be shared by multiple DataAdapters. Each DataAdapter has its own SelectCommand, InsertCommand, UpdateCommand, DeleteCommand."
  },
  {
    question: "There is no difference between DataRelation object and Foreign Key constraint. State True or False.",
    options: ["TRUE", "FALSE"],
    correct: 1,
    explanation: "FALSE. DataRelation and ForeignKeyConstraint are different. DataRelation defines a parent-child relationship between DataTables for navigation. ForeignKeyConstraint enforces referential integrity rules (cascade delete/update). They serve different purposes.",
    whyWrong: ["TRUE is incorrect — they are different objects with different purposes."],
    tip: "DataRelation = navigation between related tables. ForeignKeyConstraint = enforce referential integrity (DeleteRule, UpdateRule). Both can be created together."
  }
];

const allSqlFinal = [...sqlQuestions, ...sqlBatch6];

// ===== BATCH F: Missing SQL questions =====
const sqlBatchF = [
  {
    question: "A user inserts 5 records in one batch (before GO). How many times will the INSERT trigger fire?",
    options: ["1 time", "5 times", "Will not fire at all", "Twice"],
    correct: 0,
    explanation: "An INSERT trigger fires ONCE per statement/batch, not once per row. The 5 INSERT statements are in one batch (before GO). The trigger fires once for the entire batch. The inserted pseudo-table inside the trigger will contain all 5 rows.",
    whyWrong: ["5 times is wrong — triggers fire per statement, not per row.", "It will fire — there are valid INSERT statements.", "Twice is wrong — one batch = one trigger fire."],
    tip: "DML Triggers fire ONCE per statement (not per row). The inserted/deleted tables inside the trigger contain ALL affected rows from that statement."
  },
  {
    question: "State true or false: When a primary key is created on a table, a unique clustered index will be created.",
    options: ["TRUE", "FALSE"],
    correct: 0,
    explanation: "TRUE. By default in SQL Server, creating a PRIMARY KEY automatically creates a UNIQUE CLUSTERED INDEX on that column(s). You can override this to create a non-clustered index instead, but the default is clustered.",
    whyWrong: ["FALSE is incorrect — the default behavior is to create a unique clustered index."],
    tip: "PRIMARY KEY → Unique Clustered Index (default). UNIQUE constraint → Unique Non-Clustered Index (default). A table can have only ONE clustered index."
  }
];

const allSqlFinal2 = [...allSqlFinal, ...sqlBatchF];

// ===== BATCH G4: Final missing SQL =====
const sqlBatchG4 = [
  {
    question: "A user inserts 5 records in one batch before GO. How many times will the INSERT trigger fire?",
    options: ["1 time", "5 times", "Will not fire at all", "Twice"],
    correct: 0,
    explanation: "An INSERT trigger fires ONCE per statement/batch, not once per row. All 5 INSERT statements are in one batch (before GO). The trigger fires once. The inserted pseudo-table inside the trigger contains all 5 rows.",
    whyWrong: ["5 times is wrong — triggers fire per statement, not per row.", "It will fire — there are valid INSERT statements.", "Twice is wrong — one batch = one trigger fire."],
    tip: "DML Triggers fire ONCE per statement (not per row). The inserted/deleted tables inside the trigger contain ALL affected rows from that statement."
  }
];
const allSqlFinal3 = [...allSqlFinal2, ...sqlBatchG4];
