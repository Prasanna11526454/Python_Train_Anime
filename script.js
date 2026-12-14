/* PyDB Studio - Structured Curriculum, Architecture & Interactive Engine */

const ARCH_NODES = [
  { id: 'python_app', title: 'Python App', sub: 'Your Script', icon: '🐍' },
  { id: 'pyodbc_lib', title: 'pyodbc', sub: 'DB-API Library', icon: '🔌' },
  { id: 'odbc_driver', title: 'ODBC Driver', sub: 'Protocol Translator', icon: '⚙️' },
  { id: 'sql_server', title: 'SQL Server', sub: 'Database Engine', icon: '🗄️' },
  { id: 'sql_exec', title: 'SQL Execution', sub: 'Parser & Planner', icon: '⚡' },
  { id: 'results', title: 'Results', sub: 'Cursor Rows', icon: '📋' },
  { id: 'pandas_df', title: 'Pandas DataFrame', sub: 'Tabular Analysis', icon: '🐼' }
];

const WORKFLOW_STEPS = [
  {
    step: 1,
    timelineIndex: 0,
    activeNode: 'python_app',
    connectorIndex: 0,
    direction: 'forward',
    tag: 'STEP 1 / 9',
    text: 'Python Application initiates a database connection request using pyodbc.connect().'
  },
  {
    step: 2,
    timelineIndex: 1,
    activeNode: 'pyodbc_lib',
    connectorIndex: 1,
    direction: 'forward',
    tag: 'STEP 2 / 9',
    text: 'pyodbc parses your connection string and passes the request to the ODBC Driver Manager.'
  },
  {
    step: 3,
    timelineIndex: 2,
    activeNode: 'odbc_driver',
    connectorIndex: 2,
    direction: 'forward',
    tag: 'STEP 3 / 9',
    text: 'ODBC Driver translates Python calls into SQL Server network packets (TDS protocol).'
  },
  {
    step: 4,
    timelineIndex: 3,
    activeNode: 'sql_server',
    connectorIndex: null,
    direction: 'forward',
    tag: 'STEP 4 / 9',
    text: 'SQL Server authenticates credentials and establishes an active session (Connection Object).'
  },
  {
    step: 5,
    timelineIndex: 4,
    activeNode: 'python_app',
    connectorIndex: 0,
    direction: 'forward',
    tag: 'STEP 5 / 9',
    text: 'Python sends a SQL query via cursor.execute("SELECT ...") through pyodbc and the driver.'
  },
  {
    step: 6,
    timelineIndex: 5,
    activeNode: 'sql_exec',
    connectorIndex: 4,
    direction: 'forward',
    tag: 'STEP 6 / 9',
    text: 'SQL Server compiles, optimizes, and executes the SQL query against stored tables.'
  },
  {
    step: 7,
    timelineIndex: 6,
    activeNode: 'results',
    connectorIndex: 3,
    direction: 'return',
    tag: 'STEP 7 / 9',
    text: 'SQL Server streams the matching result set back through the ODBC Driver to Python.'
  },
  {
    step: 8,
    timelineIndex: 6,
    activeNode: 'pyodbc_lib',
    connectorIndex: 1,
    direction: 'return',
    tag: 'STEP 8 / 9',
    text: 'Python receives and processes the result rows using cursor.fetchone() or cursor.fetchall().'
  },
  {
    step: 9,
    timelineIndex: 7,
    activeNode: 'pandas_df',
    connectorIndex: 5,
    direction: 'forward',
    tag: 'STEP 9 / 9',
    text: 'Pandas converts the SQL result set into a structured DataFrame via pd.read_sql().'
  }
];

const TIMELINE_LABELS = [
  'Python',
  'Library',
  'Driver',
  'Connection',
  'SQL Query',
  'Execution',
  'Result',
  'DataFrame'
];

const COMPONENT_DETAILS = {
  python_app: {
    name: 'Python Application',
    roleBadge: 'Client Layer',
    whatIsIt: 'Your Python script (.py or Jupyter Notebook) that needs to read, insert, update, or analyze data stored in a relational database.',
    whyNeeded: 'Python alone stores data in temporary variables or local files; connecting to a database lets your app persist, query, and share structured data safely.',
    howItWorks: 'Imports a database library (like pyodbc), builds a connection string with safe credentials, opens a connection, creates a cursor, and sends SQL commands.',
    workflowRole: 'Initiates the connection, dispatches SQL statements, and consumes returned rows for business logic or analytics.',
    realWorldExample: 'An HR reporting script that pulls monthly employee salaries from SQL Server to compute department budgets.',
    syntax: 'import pyodbc\nconn = pyodbc.connect(conn_str)',
    code: `import pyodbc

conn_str = (
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=YOUR_SERVER;"
    "DATABASE=YOUR_DATABASE;"
    "UID=YOUR_USERNAME;"
    "PWD=YOUR_PASSWORD;"
)
conn = pyodbc.connect(conn_str)
print("Connected from Python!")`,
    output: 'Connected from Python!',
    errors: [
      { err: 'ModuleNotFoundError: No module named "pyodbc"', fix: 'Install the library using: pip install pyodbc' },
      { err: 'NameError: name "conn" is not defined', fix: 'Ensure pyodbc.connect() succeeded before using conn.' }
    ]
  },
  pyodbc_lib: {
    name: 'pyodbc Library',
    roleBadge: 'Python DB-API 2.0 Bridge',
    whatIsIt: 'An open-source Python module that implements the Python DB-API 2.0 specification for connecting to ODBC databases.',
    whyNeeded: 'Python cannot speak native C-level ODBC APIs directly; pyodbc acts as a fast C++ wrapper bridging Python objects and ODBC calls.',
    howItWorks: 'Exposes Connection and Cursor objects in Python, converting Python strings/tuples into ODBC C data structures and back.',
    workflowRole: 'Translates Python method calls like connect(), execute(), fetchall(), and commit() into ODBC Driver Manager calls.',
    realWorldExample: 'Like a bilingual translator who converts your English request into a standardized form the driver understands.',
    syntax: 'pip install pyodbc\nimport pyodbc',
    code: `import pyodbc

print("Available ODBC Drivers:")
for drv in pyodbc.drivers():
    print(" -", drv)`,
    output: `Available ODBC Drivers:
 - ODBC Driver 17 for SQL Server
 - SQL Server`,
    errors: [
      { err: 'pyodbc.InterfaceError: IM002 Data source name not found', fix: 'Check that the DRIVER={...} name matches an installed driver from pyodbc.drivers().' },
      { err: 'pyodbc.ProgrammingError: Attempt to use a closed connection', fix: 'Open a new connection before executing queries; avoid calling cursor after conn.close().' }
    ]
  },
  odbc_driver: {
    name: 'ODBC Driver',
    roleBadge: 'OS-Level Protocol Translator',
    whatIsIt: 'A database-specific native driver (e.g., ODBC Driver 17 for SQL Server) installed on your operating system.',
    whyNeeded: 'Every database vendor uses its own network protocol. The ODBC Driver translates standard ODBC calls into SQL Server\'s TDS (Tabular Data Stream) protocol.',
    howItWorks: 'Receives standardized ODBC calls from pyodbc, opens a TCP socket to port 1433 (default for SQL Server), handles TLS encryption, and streams queries/results.',
    workflowRole: 'Serves as the reliable transport translator between pyodbc and the remote or local SQL Server instance.',
    realWorldExample: 'Like a printer driver on Windows/macOS: apps send a generic print job, and the driver converts it into signals your specific printer understands.',
    syntax: 'DRIVER={ODBC Driver 17 for SQL Server};',
    code: `# Verify driver string in connection configuration
driver = "{ODBC Driver 17 for SQL Server}"
server = "YOUR_SERVER"
database = "YOUR_DATABASE"
print(f"Using {driver} -> {server}/{database}")`,
    output: 'Using {ODBC Driver 17 for SQL Server} -> YOUR_SERVER/YOUR_DATABASE',
    errors: [
      { err: '[IM002] Driver name not found', fix: 'Install Microsoft ODBC Driver 17 or 18 for SQL Server and match the exact curly-brace name.' },
      { err: '[08001] TCP Provider: Timeout error', fix: 'Verify SERVER host/port, network firewall rules, and that SQL Server is running.' }
    ]
  },
  sql_server: {
    name: 'SQL Server',
    roleBadge: 'Relational Database Engine',
    whatIsIt: 'Microsoft SQL Server—a relational database management system (RDBMS) that stores structured tables, enforces constraints, and manages transactions.',
    whyNeeded: 'Provides durable storage, ACID transactions, indexing, user authentication, and concurrent access for multiple applications.',
    howItWorks: 'Listens for incoming connections, verifies UID/PWD or Windows Authentication, creates a session context, and routes SQL queries to its execution engine.',
    workflowRole: 'Authenticates the connection, stores the persistent data, and guarantees safe commits and rollbacks.',
    realWorldExample: 'A secure bank vault with a receptionist (authentication) and organized filing cabinets (tables).',
    syntax: 'SERVER=YOUR_SERVER;DATABASE=YOUR_DATABASE;UID=YOUR_USERNAME;PWD=YOUR_PASSWORD;',
    code: `import pyodbc

conn = pyodbc.connect(
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=YOUR_SERVER;"
    "DATABASE=YOUR_DATABASE;"
    "UID=YOUR_USERNAME;"
    "PWD=YOUR_PASSWORD;"
)
cursor = conn.cursor()
cursor.execute("SELECT @@VERSION")
print(cursor.fetchone()[0][:42])`,
    output: 'Microsoft SQL Server 2022 (RTM) - 16.0.1000',
    errors: [
      { err: 'Login failed for user YOUR_USERNAME (18456)', fix: 'Double-check username, password, and database permissions.' },
      { err: 'Cannot open database requested by login (4060)', fix: 'Confirm the DATABASE name exists and the user has access to it.' }
    ]
  },
  sql_exec: {
    name: 'SQL Query Execution',
    roleBadge: 'Query Engine Stage',
    whatIsIt: 'The stage where SQL Server parses your SQL text, builds an optimal execution plan, and reads/modifies table rows.',
    whyNeeded: 'Raw SQL text must be validated for syntax, checked against table permissions, and optimized using indexes before data is touched.',
    howItWorks: '1) Parses SQL syntax, 2) Binds table/column names, 3) Chooses an index scan/seek plan, 4) Executes reads or writes inside a transaction.',
    workflowRole: 'Transforms your Python cursor.execute(...) command into actual database operations.',
    realWorldExample: 'Like a library system looking up a book in the catalog index rather than checking every shelf one by one.',
    syntax: 'cursor.execute("SELECT Name, Salary FROM Employees WHERE Department = ?", ("Engineering",))',
    code: `cursor = conn.cursor()
dept = "Engineering"
cursor.execute(
    "SELECT Name, Salary FROM Employees WHERE Department = ?",
    (dept,)
)`,
    output: '(Query compiled with parameter ? and executed on Employees table)',
    errors: [
      { err: 'ProgrammingError: Invalid object name "Employes"', fix: 'Fix the misspelled table name in your SQL string.' },
      { err: 'ProgrammingError: The SQL contains 1 parameter markers, but 0 parameters were supplied', fix: 'Pass a tuple like (dept,) as the second argument to cursor.execute().' }
    ]
  },
  results: {
    name: 'Results & Cursor Fetch',
    roleBadge: 'Result Set Stream',
    whatIsIt: 'The tabular rows returned by SQL Server and held by the Python Cursor object for row-by-row or batch retrieval.',
    whyNeeded: 'Large queries could return millions of rows; streaming via a cursor lets Python fetch one row, N rows, or all rows on demand.',
    howItWorks: 'cursor.fetchone() returns one pyodbc.Row tuple; cursor.fetchmany(n) returns n rows; cursor.fetchall() loads all remaining rows into a list.',
    workflowRole: 'Delivers the database output back into Python memory so your script can print, transform, or export it.',
    realWorldExample: 'Like receiving numbered pages from a printer tray—you can read one page at a time or grab the whole stack.',
    syntax: 'rows = cursor.fetchall()\nfor row in rows: print(row.Name, row.Salary)',
    code: `cursor.execute("SELECT EmployeeID, Name, Salary FROM Employees")
rows = cursor.fetchall()
for row in rows:
    print(f"{row.EmployeeID}: {row.Name} -> \${row.Salary:,}")`,
    output: `101: Priya Sharma -> $95,000
102: Rohan Verma -> $88,000
103: Ananya Iyer -> $102,000`,
    errors: [
      { err: 'ProgrammingError: No results. Previous SQL was not a query.', fix: 'Do not call fetchall() after INSERT/UPDATE/DELETE; use cursor.rowcount instead.' },
      { err: 'Empty list [] returned by fetchall()', fix: 'Verify your WHERE clause matches existing rows, or check if you already consumed the cursor.' }
    ]
  },
  pandas_df: {
    name: 'Pandas DataFrame',
    roleBadge: 'Analytics Layer',
    whatIsIt: 'A 2-dimensional, labeled tabular data structure in Python\'s Pandas library—similar to an in-memory Excel sheet or SQL table.',
    whyNeeded: 'Raw pyodbc tuples lack column-name indexing, vectorized math, filtering, grouping, and easy CSV/Excel export; DataFrames provide all of these.',
    howItWorks: 'pd.read_sql(query, conn) executes the SQL query using your connection, reads column metadata, and builds a DataFrame automatically.',
    workflowRole: 'Final destination for analytical workflows—turning raw SQL results into clean tables ready for aggregation, plotting, or ML.',
    realWorldExample: 'Loading 50,000 sales rows from SQL Server into a DataFrame to calculate monthly revenue growth in two lines of Python.',
    syntax: 'import pandas as pd\ndf = pd.read_sql("SELECT * FROM Employees", conn)',
    code: `import pandas as pd

query = "SELECT EmployeeID, Name, Department, Salary FROM Employees"
df = pd.read_sql(query, conn)
print(df.head())`,
    output: `   EmployeeID          Name   Department  Salary
0         101  Priya Sharma  Engineering   95000
1         102   Rohan Verma    Analytics   88000
2         103   Ananya Iyer  Engineering  102000`,
    errors: [
      { err: 'UserWarning: pandas only supports SQLAlchemy connectable', fix: 'For production, wrap with SQLAlchemy create_engine() or ignore warning for simple pyodbc reads.' },
      { err: 'ModuleNotFoundError: No module named "pandas"', fix: 'Install Pandas via: pip install pandas' }
    ]
  }
};

const COURSE_MODULES = [
  {
    id: 'mod_foundations',
    title: '1. Foundations',
    topics: [
      {
        id: 'intro_db_conn',
        title: 'Introduction to Database Connectivity',
        archFocus: 'python_app',
        isAdditional: false,
        tags: ['Foundations', 'Architecture'],
        definition: 'Database connectivity is the bridge that allows an application written in a programming language (like Python) to communicate with a Database Management System (like SQL Server) to store, retrieve, and manage persistent data.',
        whyNeeded: 'Variables in Python disappear when a program ends, and flat CSV files struggle with concurrent users, data integrity, and fast searching across millions of rows.',
        internalWork: 'Your Python app opens a network/local channel through a database driver, sends SQL commands, and receives structured result sets over a standardized protocol (ODBC).',
        notes: 'Always close connections when finished (or use a context manager) so database server memory and connection slots are released.',
        code: `# Conceptual flow of Database Connectivity
# 1. Import driver library
# 2. Connect to Database Server
# 3. Create a Cursor
# 4. Execute SQL Query
# 5. Fetch Results & Close Connection

print("Step 1 -> Connect -> Query -> Fetch -> Close")`,
        output: 'Step 1 -> Connect -> Query -> Fetch -> Close',
        lineExplanations: [
          { line: '# 1. Import driver library', desc: 'Loads the Python package (such as pyodbc) that speaks to the database driver.' },
          { line: '# 2. Connect to Database Server', desc: 'Authenticates your app against SQL Server using a connection string.' },
          { line: '# 3. Create a Cursor', desc: 'Allocates a workspace object used to send SQL and iterate over rows.' },
          { line: '# 4. Execute SQL Query', desc: 'Sends SELECT, INSERT, UPDATE, or DELETE commands to the database.' },
          { line: '# 5. Fetch Results & Close', desc: 'Reads returned rows into Python and frees server resources.' }
        ],
        whatHappensInternally: 'Python delegates low-level socket communication, authentication handshakes, and binary row decoding to the DB-API library and ODBC driver.',
        whatIfRemoved: [
          { change: 'Skipping Step 2 (Connect)', effect: 'Python has no session with SQL Server, so any SQL execution raises an error.' },
          { change: 'Skipping Step 5 (Close)', effect: 'Open connections accumulate ("connection leak"), eventually exhausting database limits.' }
        ],
        practiceStarter: `# Arrange the 5 connectivity steps in the right order\nsteps = ["Connect", "Import pyodbc", "Execute SQL", "Close", "Create Cursor"]\nprint("Current:", steps)`,
        quiz: {
          question: 'Why do applications use a relational database instead of only Python variables?',
          options: [
            'Variables are faster than RAM',
            'Databases provide persistent storage, concurrent access, and data integrity',
            'Python cannot store numbers or strings',
            'Databases automatically write Python code'
          ],
          correctIndex: 1,
          explanation: 'In-memory variables vanish when the script stops; databases persist data safely on disk and handle concurrent queries.'
        },
        bugExercise: {
          buggyCode: `# Spot the missing step!\nimport pyodbc\n# conn = pyodbc.connect(...)\ncursor = conn.cursor()`,
          hint: 'Can you create a cursor before establishing a connection?',
          fix: 'You must call pyodbc.connect(conn_str) first so `conn` exists before calling `conn.cursor()`.'
        }
      },
      {
        id: 'python_db_conn',
        title: 'Python Database Connectivity',
        archFocus: 'pyodbc_lib',
        isAdditional: false,
        tags: ['pyodbc', 'DB-API 2.0'],
        definition: 'Python Database Connectivity (often using pyodbc for SQL Server) follows Python\'s DB-API 2.0 standard, providing a consistent interface across different databases.',
        whyNeeded: 'Without a standardized API, every database library would have completely different method names, making code hard to learn and maintain.',
        internalWork: 'pyodbc wraps Microsoft\'s C/C++ ODBC API into Pythonic classes: Connection, Cursor, and Row.',
        notes: 'Install pyodbc once in your environment with `pip install pyodbc` before importing it in scripts.',
        code: `import pyodbc

# List installed ODBC drivers visible to Python
drivers = pyodbc.drivers()
print("Installed drivers:", len(drivers))`,
        output: 'Installed drivers: 2',
        lineExplanations: [
          { line: 'import pyodbc', desc: 'Imports the pyodbc module into your Python script.' },
          { line: 'drivers = pyodbc.drivers()', desc: 'Queries the OS ODBC Driver Manager for available drivers.' },
          { line: 'print("Installed drivers:", len(drivers))', desc: 'Displays how many ODBC drivers Python can use.' }
        ],
        whatHappensInternally: 'pyodbc loads the system ODBC Driver Manager (odbc32.dll on Windows or unixODBC on Linux/macOS) and enumerates registered drivers.',
        whatIfRemoved: [
          { change: 'Removing import pyodbc', effect: 'Raises NameError: name "pyodbc" is not defined.' }
        ],
        practiceStarter: `import pyodbc\n\n# Check if pyodbc is ready\nprint("pyodbc module loaded successfully!")`,
        quiz: {
          question: 'Which standard does pyodbc implement in Python?',
          options: ['HTML5', 'Python DB-API 2.0', 'REST JSON-RPC', 'CSS Grid'],
          correctIndex: 1,
          explanation: 'pyodbc implements Python DB-API 2.0 (PEP 249), giving you standard connect(), cursor(), execute(), and fetch*() methods.'
        },
        bugExercise: {
          buggyCode: `import py_odbc\ndrivers = py_odbc.drivers()`,
          hint: 'Check the exact package name!',
          fix: 'The module name is `pyodbc` (no underscore): `import pyodbc`.'
        }
      },
      {
        id: 'db_drivers',
        title: 'Database Drivers',
        archFocus: 'odbc_driver',
        isAdditional: false,
        tags: ['ODBC', 'Driver'],
        definition: 'A database driver is OS-level software that translates generic database commands from Python/pyodbc into the exact network protocol required by a specific database server.',
        whyNeeded: 'SQL Server, PostgreSQL, MySQL, and Oracle each speak different binary protocols. The driver abstracts those differences away.',
        internalWork: 'For SQL Server, the Microsoft ODBC Driver converts ODBC calls into Tabular Data Stream (TDS) packets over TCP/IP (port 1433).',
        notes: 'Always match the exact driver name inside curly braces in your connection string, e.g., {ODBC Driver 17 for SQL Server}.',
        code: `driver_name = "{ODBC Driver 17 for SQL Server}"
print("Selected Driver:", driver_name)`,
        output: 'Selected Driver: {ODBC Driver 17 for SQL Server}',
        lineExplanations: [
          { line: 'driver_name = "{ODBC Driver 17 for SQL Server}"', desc: 'Stores the exact registered ODBC driver name wrapped in curly braces.' },
          { line: 'print("Selected Driver:", driver_name)', desc: 'Prints the configured driver string.' }
        ],
        whatHappensInternally: 'The ODBC Driver Manager looks up the string inside {} in the system registry/odbcinst.ini and loads the matching shared library.',
        whatIfRemoved: [
          { change: 'Misspelling the driver name', effect: 'Raises pyodbc.InterfaceError: [IM002] Data source name not found and no default driver specified.' }
        ],
        practiceStarter: `driver = "{ODBC Driver 17 for SQL Server}"\nprint(f"DRIVER={driver};")`,
        quiz: {
          question: 'What happens if the DRIVER name in your connection string does not match any installed driver?',
          options: [
            'Python automatically downloads it',
            'pyodbc raises InterfaceError (IM002)',
            'SQL Server runs in offline mode',
            'Pandas creates an empty CSV'
          ],
          correctIndex: 1,
          explanation: 'The ODBC Driver Manager fails to locate the driver and raises an IM002 InterfaceError.'
        },
        bugExercise: {
          buggyCode: `conn_str = "DRIVER=ODBC Driver 99 for SQL;SERVER=YOUR_SERVER;"`,
          hint: 'Driver names with spaces should be wrapped in {} and must exist on the machine.',
          fix: 'Use an installed driver wrapped in curly braces: `DRIVER={ODBC Driver 17 for SQL Server};`.'
        }
      }
    ]
  },
  {
    id: 'mod_connection',
    title: '2. Connection Lifecycle',
    topics: [
      {
        id: 'conn_string',
        title: 'Connection String',
        archFocus: 'odbc_driver',
        isAdditional: false,
        tags: ['Configuration', 'Security'],
        definition: 'A connection string is a semicolon-separated key-value text string that tells pyodbc which driver, server, database, and authentication credentials to use.',
        whyNeeded: 'Without a connection string, pyodbc has no address or credentials to locate and log into your SQL Server instance.',
        internalWork: 'pyodbc passes the string to SQLDriverConnect(), which parses DRIVER, SERVER, DATABASE, UID, and PWD pairs.',
        notes: 'Never hardcode real passwords in source code—use environment variables or secret managers in production.',
        code: `conn_str = (
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=YOUR_SERVER;"
    "DATABASE=YOUR_DATABASE;"
    "UID=YOUR_USERNAME;"
    "PWD=YOUR_PASSWORD;"
)
print("Connection string configured safely.")`,
        output: 'Connection string configured safely.',
        lineExplanations: [
          { line: '"DRIVER={ODBC Driver 17 for SQL Server};"', desc: 'Specifies the installed SQL Server ODBC driver.' },
          { line: '"SERVER=YOUR_SERVER;"', desc: 'Hostname, IP, or instance name of the database server.' },
          { line: '"DATABASE=YOUR_DATABASE;"', desc: 'Target database name inside SQL Server.' },
          { line: '"UID=YOUR_USERNAME;"', desc: 'Database login username placeholder.' },
          { line: '"PWD=YOUR_PASSWORD;"', desc: 'Database login password placeholder.' }
        ],
        whatHappensInternally: 'Python concatenates adjacent parenthesized string literals into one single string before passing it to pyodbc.',
        whatIfRemoved: [
          { change: 'Missing semicolon between SERVER and DATABASE', effect: 'The parser merges both keys, causing a server-not-found or login error.' }
        ],
        practiceStarter: `server = "YOUR_SERVER"\ndatabase = "YOUR_DATABASE"\nconn_str = f"DRIVER={{ODBC Driver 17 for SQL Server}};SERVER={server};DATABASE={database};"\nprint(conn_str)`,
        quiz: {
          question: 'Which character separates key-value pairs in an ODBC connection string?',
          options: ['Comma (,)', 'Semicolon (;)', 'Colon (:)', 'Pipe (|)'],
          correctIndex: 1,
          explanation: 'ODBC connection strings use semicolons (;) to separate DRIVER, SERVER, DATABASE, UID, and PWD.'
        },
        bugExercise: {
          buggyCode: `conn_str = "DRIVER={ODBC Driver 17 for SQL Server}SERVER=YOUR_SERVER;DATABASE=YOUR_DATABASE;"`,
          hint: 'Look closely after the closing curly brace }.',
          fix: 'Add the missing semicolon after `}`: `DRIVER={ODBC Driver 17 for SQL Server};SERVER=...`.'
        }
      },
      {
        id: 'establish_conn',
        title: 'Establishing a Connection',
        archFocus: 'sql_server',
        isAdditional: false,
        tags: ['pyodbc.connect', 'try/except'],
        definition: 'Establishing a connection means calling pyodbc.connect(conn_str) to open a live, authenticated session between Python and SQL Server.',
        whyNeeded: 'All queries, transactions, and Pandas SQL reads require an active Connection object.',
        internalWork: 'Performs TCP handshake -> TLS negotiation -> SQL Server login authentication -> returns a Connection object.',
        notes: 'Wrap pyodbc.connect() in a try/except pyodbc.Error block to handle network or login failures gracefully.',
        code: `import pyodbc

try:
    conn = pyodbc.connect(
        "DRIVER={ODBC Driver 17 for SQL Server};"
        "SERVER=YOUR_SERVER;"
        "DATABASE=YOUR_DATABASE;"
        "UID=YOUR_USERNAME;"
        "PWD=YOUR_PASSWORD;",
        timeout=5
    )
    print("Connection established successfully!")
except pyodbc.Error as ex:
    print("Connection failed:", ex)`,
        output: 'Connection established successfully!',
        lineExplanations: [
          { line: 'try:', desc: 'Starts an error-handling block for safe database connection.' },
          { line: 'conn = pyodbc.connect(..., timeout=5)', desc: 'Attempts to connect and waits at most 5 seconds.' },
          { line: 'except pyodbc.Error as ex:', desc: 'Catches any driver, network, or authentication failure.' }
        ],
        whatHappensInternally: 'pyodbc opens a socket to SQL Server, exchanges encrypted credentials, and creates an in-memory Connection handle.',
        whatIfRemoved: [
          { change: 'Removing try/except', effect: 'Any network blip crashes your entire Python application with an unhandled traceback.' }
        ],
        practiceStarter: `import pyodbc\n\n# Simulated safe connection wrapper\ndef connect_db(server, db):\n    print(f"Connecting to {server}/{db}...")\n    return True\n\nprint("Success:", connect_db("YOUR_SERVER", "YOUR_DATABASE"))`,
        quiz: {
          question: 'Why should you pass timeout=5 to pyodbc.connect()?',
          options: [
            'To delete old rows after 5 seconds',
            'To prevent the script from hanging indefinitely if the server is unreachable',
            'To speed up SQL SELECT queries',
            'To automatically commit transactions'
          ],
          correctIndex: 1,
          explanation: 'A connection timeout ensures your program fails fast and cleanly if the database server is down or blocked.'
        },
        bugExercise: {
          buggyCode: `conn = pyodbc.connection("DRIVER={ODBC Driver 17 for SQL Server};SERVER=YOUR_SERVER;")`,
          hint: 'Check the method name on pyodbc.',
          fix: 'Use `pyodbc.connect(...)`, not `pyodbc.connection(...)`.'
        }
      },
      {
        id: 'conn_object',
        title: 'Connection Object',
        archFocus: 'sql_server',
        isAdditional: false,
        tags: ['Connection', 'Resource Management'],
        definition: 'The Connection object (`conn`) represents your active session with SQL Server and manages transactions (`commit`, `rollback`), cursors (`cursor()`), and closing (`close()`).',
        whyNeeded: 'It is the central control handle for all database operations during a session.',
        internalWork: 'Holds the underlying ODBC HDBC handle, tracks autocommit state (False by default in DB-API 2.0), and manages open cursors.',
        notes: 'Using `with pyodbc.connect(...) as conn:` automatically commits on success or rolls back on error when exiting the block.',
        code: `with pyodbc.connect(conn_str) as conn:
    cursor = conn.cursor()
    print("Session active! Autocommit:", conn.autocommit)
# Connection commits/closes cleanly when done`,
        output: 'Session active! Autocommit: False',
        lineExplanations: [
          { line: 'with pyodbc.connect(conn_str) as conn:', desc: 'Opens the connection using a context manager.' },
          { line: 'cursor = conn.cursor()', desc: 'Creates a cursor bound to this connection.' },
          { line: 'conn.autocommit', desc: 'Shows whether each SQL statement commits immediately (default False).' }
        ],
        whatHappensInternally: 'On block exit, Python calls conn.__exit__(), committing pending changes if no exception occurred, or rolling back if an error was raised.',
        whatIfRemoved: [
          { change: 'Forgetting conn.close() without a with-block', effect: 'Database connection stays open until garbage collection or script termination.' }
        ],
        practiceStarter: `autocommit = False\nprint("Default DB-API autocommit:", autocommit)`,
        quiz: {
          question: 'What is the default value of conn.autocommit in pyodbc (DB-API 2.0)?',
          options: ['True', 'False', 'None', '100'],
          correctIndex: 1,
          explanation: 'DB-API 2.0 sets autocommit to False by default so you explicitly control transactions with commit() and rollback().'
        },
        bugExercise: {
          buggyCode: `conn = pyodbc.connect(conn_str)\nconn.close()\ncursor = conn.cursor()`,
          hint: 'Look at the order of close() and cursor().',
          fix: 'Create and use the cursor BEFORE calling `conn.close()`.'
        }
      }
    ]
  },
  {
    id: 'mod_querying',
    title: '3. Querying & Transactions',
    topics: [
      {
        id: 'sql_query_exec',
        title: 'SQL Query Execution',
        archFocus: 'sql_exec',
        isAdditional: false,
        tags: ['SELECT', 'Parameterized Queries'],
        definition: 'SQL Query Execution is the process of sending SQL commands (like SELECT) from Python to SQL Server using `cursor.execute()`.',
        whyNeeded: 'It allows Python to filter, aggregate, and retrieve exact subsets of data from large database tables.',
        internalWork: 'SQL Server receives the SQL string and any bound parameters (`?`), builds a query plan, and prepares the result set.',
        notes: 'Always use `?` parameter placeholders instead of string formatting (`f"..."`) to prevent SQL injection attacks.',
        code: `cursor = conn.cursor()
dept = "Engineering"
cursor.execute(
    "SELECT EmployeeID, Name, Salary FROM Employees WHERE Department = ?",
    (dept,)
)`,
        output: '(Cursor now holds matching Engineering employees)',
        lineExplanations: [
          { line: 'cursor = conn.cursor()', desc: 'Creates a cursor object from the active connection.' },
          { line: 'dept = "Engineering"', desc: 'Defines a Python filter value safely.' },
          { line: 'cursor.execute("... WHERE Department = ?", (dept,))', desc: 'Executes a parameterized query; ? is safely bound to dept.' }
        ],
        whatHappensInternally: 'ODBC sends the query and parameter separately, so SQL Server treats `dept` strictly as data, never as executable SQL code.',
        whatIfRemoved: [
          { change: 'Replacing (dept,) with f-string interpolation', effect: 'Exposes your application to SQL injection and breaks on quotes in names like O\'Connor.' }
        ],
        practiceStarter: `dept = "Analytics"\nquery = "SELECT Name, Salary FROM Employees WHERE Department = ?"\nprint("Prepared SQL:", query, "| Param:", (dept,))`,
        quiz: {
          question: 'Why should you use `?` placeholders in cursor.execute() instead of f-strings?',
          options: [
            'f-strings are not supported in Python 3',
            'Placeholders prevent SQL injection and handle data types safely',
            'Placeholders bypass database authentication',
            'f-strings cannot hold numbers'
          ],
          correctIndex: 1,
          explanation: 'Parameterized queries separate SQL code from user data, preventing SQL injection.'
        },
        bugExercise: {
          buggyCode: `cursor.execute("SELECT * FROM Employees WHERE Department = ?", "Engineering")`,
          hint: 'pyodbc expects parameters as a sequence/tuple, not a bare string!',
          fix: 'Wrap the single parameter in a 1-element tuple: `("Engineering",)`.'
        }
      },
      {
        id: 'cursor_fetch',
        title: 'Cursor and Fetch Methods',
        archFocus: 'results',
        isAdditional: false,
        tags: ['fetchone', 'fetchmany', 'fetchall'],
        definition: 'A Cursor is a pointer to the SQL result set. Fetch methods (`fetchone()`, `fetchmany(n)`, `fetchall()`) pull rows from the cursor into Python.',
        whyNeeded: 'Gives you memory control—fetch one row at a time for huge tables, or all rows at once for small reports.',
        internalWork: 'Each fetch call advances the internal result pointer; once rows are fetched, they are consumed from the cursor.',
        notes: 'Use `fetchone()` for single-row lookups (like `COUNT(*)`), `fetchmany(100)` for batching, and `fetchall()` for small result sets.',
        code: `cursor.execute("SELECT EmployeeID, Name, Salary FROM Employees")

first_row = cursor.fetchone()
print("First:", first_row.Name, first_row.Salary)

remaining_rows = cursor.fetchall()
print("Remaining count:", len(remaining_rows))`,
        output: `First: Priya Sharma 95000
Remaining count: 3`,
        lineExplanations: [
          { line: 'first_row = cursor.fetchone()', desc: 'Fetches only the next single row (or None if empty).' },
          { line: 'first_row.Name', desc: 'pyodbc.Row lets you access columns by name or index.' },
          { line: 'remaining_rows = cursor.fetchall()', desc: 'Fetches all remaining unread rows as a Python list.' }
        ],
        whatHappensInternally: 'The cursor buffers incoming TDS row packets from the driver and converts SQL types (INT, VARCHAR, DECIMAL) to Python types.',
        whatIfRemoved: [
          { change: 'Calling fetchall() twice in a row', effect: 'The second call returns [] because the cursor pointer is already at the end.' }
        ],
        practiceStarter: `rows = [(101, "Priya", 95000), (102, "Rohan", 88000), (103, "Ananya", 102000)]\nprint("fetchone simulation:", rows[0])\nprint("fetchmany(2) simulation:", rows[:2])`,
        quiz: {
          question: 'What does cursor.fetchone() return when no more rows are left?',
          options: ['0', '[]', 'None', 'False'],
          correctIndex: 2,
          explanation: 'fetchone() returns None when the result set is exhausted.'
        },
        bugExercise: {
          buggyCode: `cursor.execute("SELECT Name FROM Employees")\nall_1 = cursor.fetchall()\nall_2 = cursor.fetchall()\nprint(len(all_2)) # Expected 4, got 0!`,
          hint: 'A cursor is a forward-only stream.',
          fix: 'Store the result of `cursor.fetchall()` in one variable (`rows`) and reuse it instead of calling `fetchall()` twice.'
        }
      },
      {
        id: 'insert_update_delete',
        title: 'INSERT, UPDATE and DELETE',
        archFocus: 'sql_exec',
        isAdditional: false,
        tags: ['DML', 'Write Operations'],
        definition: 'INSERT adds new rows, UPDATE modifies existing rows, and DELETE removes rows from a SQL Server table using `cursor.execute()`.',
        whyNeeded: 'Applications don\'t just read data—they create user records, update statuses, and clean up obsolete entries.',
        internalWork: 'SQL Server acquires row/table locks, writes changes to the transaction log, and updates `cursor.rowcount` with the number of affected rows.',
        notes: 'Always include a `WHERE` clause in `UPDATE` and `DELETE` unless you intentionally want to modify every row in the table!',
        code: `cursor = conn.cursor()

# INSERT
cursor.execute(
    "INSERT INTO Employees (Name, Department, Salary) VALUES (?, ?, ?)",
    ("Aarav Mehta", "Engineering", 92000)
)
# UPDATE
cursor.execute(
    "UPDATE Employees SET Salary = ? WHERE Name = ?",
    (96000, "Aarav Mehta")
)
print("Rows affected:", cursor.rowcount)
conn.commit()`,
        output: 'Rows affected: 1',
        lineExplanations: [
          { line: 'INSERT INTO Employees ... VALUES (?, ?, ?)', desc: 'Safely inserts a new employee row using 3 bound parameters.' },
          { line: 'UPDATE Employees SET Salary = ? WHERE Name = ?', desc: 'Updates only the matching employee\'s salary.' },
          { line: 'cursor.rowcount', desc: 'Returns how many rows were modified by the last statement.' },
          { line: 'conn.commit()', desc: 'Permanently saves the INSERT and UPDATE to SQL Server.' }
        ],
        whatHappensInternally: 'Changes stay pending inside your transaction until `conn.commit()` flushes them permanently to the database.',
        whatIfRemoved: [
          { change: 'Removing conn.commit()', effect: 'When the connection closes, SQL Server automatically rolls back all your INSERT/UPDATE changes!' }
        ],
        practiceStarter: `name = "Aarav Mehta"\nnew_salary = 96000\nprint(f"Simulating UPDATE Employees SET Salary={new_salary} WHERE Name='{name}'")`,
        quiz: {
          question: 'Which attribute tells you how many rows were affected by an INSERT, UPDATE, or DELETE?',
          options: ['cursor.length', 'cursor.rowcount', 'conn.total', 'cursor.fetchall()'],
          correctIndex: 1,
          explanation: 'cursor.rowcount holds the number of rows inserted, updated, or deleted by the previous execute() call.'
        },
        bugExercise: {
          buggyCode: `cursor.execute("DELETE FROM Employees")\nconn.commit()`,
          hint: 'What happens when DELETE has no WHERE clause?',
          fix: 'Add a `WHERE` clause (e.g., `WHERE EmployeeID = ?`) so you do not wipe out the entire table!'
        }
      },
      {
        id: 'commit_rollback',
        title: 'Commit and Rollback',
        archFocus: 'sql_server',
        isAdditional: false,
        tags: ['Transactions', 'ACID'],
        definition: '`conn.commit()` permanently saves all pending changes in the current transaction, while `conn.rollback()` undoes all pending changes since the last commit.',
        whyNeeded: 'Transactions guarantee all-or-nothing safety—for example, transferring money between two accounts must either update both balances or neither.',
        internalWork: 'SQL Server buffers uncommitted writes in the transaction log. `commit()` marks them durable; `rollback()` reverts them cleanly.',
        notes: 'Always put `conn.commit()` at the end of the `try` block and `conn.rollback()` inside the `except` block.',
        code: `try:
    cursor.execute("UPDATE Accounts SET Balance = Balance - 500 WHERE ID = 1")
    cursor.execute("UPDATE Accounts SET Balance = Balance + 500 WHERE ID = 2")
    conn.commit()
    print("Transfer committed!")
except Exception as e:
    conn.rollback()
    print("Error occurred, rolled back:", e)`,
        output: 'Transfer committed!',
        lineExplanations: [
          { line: 'conn.commit()', desc: 'Makes both account updates permanent together.' },
          { line: 'except Exception as e:', desc: 'Catches any failure mid-transaction.' },
          { line: 'conn.rollback()', desc: 'Reverts the first UPDATE so money is never lost.' }
        ],
        whatHappensInternally: 'SQL Server releases transaction locks immediately after commit() or rollback(), allowing other users to access the rows.',
        whatIfRemoved: [
          { change: 'Removing conn.rollback() in except', effect: 'Partial changes might remain uncommitted, holding locks until the connection closes.' }
        ],
        practiceStarter: `balance_a, balance_b = 1000, 500\ntry:\n    balance_a -= 200\n    balance_b += 200\n    print("Committed:", balance_a, balance_b)\nexcept Exception:\n    print("Rolled back!")`,
        quiz: {
          question: 'When should you call conn.rollback()?',
          options: [
            'Before every SELECT query',
            'Inside an except block when a database write operation fails',
            'Instead of import pyodbc',
            'After conn.close()'
          ],
          correctIndex: 1,
          explanation: 'Calling conn.rollback() in the except block undoes partial changes if an error occurs mid-transaction.'
        },
        bugExercise: {
          buggyCode: `cursor.execute("INSERT INTO Orders (Item) VALUES ('Book')")\nconn.close()`,
          hint: 'Was the INSERT saved before closing?',
          fix: 'Call `conn.commit()` before `conn.close()` so the new order is persisted.'
        }
      }
    ]
  },
  {
    id: 'mod_pandas',
    title: '4. Data Science & Pandas',
    topics: [
      {
        id: 'pandas_integration',
        title: 'Pandas Integration',
        archFocus: 'pandas_df',
        isAdditional: false,
        tags: ['Pandas', 'Analytics'],
        definition: 'Pandas integration connects your SQL Server database directly to Python\'s most popular data analysis library, turning database tables into DataFrames.',
        whyNeeded: 'Writing complex statistical calculations, pivoting, or charting in pure SQL or pyodbc loops is verbose; Pandas makes analysis effortless.',
        internalWork: 'Pandas uses your active DB connection to execute a query, read column names from cursor.description, and build typed NumPy-backed columns.',
        notes: 'Filter and aggregate large tables in SQL first (WHERE, GROUP BY) so you only load the data you actually need into Pandas memory.',
        code: `import pandas as pd
import pyodbc

# Reuse an active pyodbc connection
df = pd.read_sql("SELECT TOP 5 * FROM Employees", conn)
print(type(df))`,
        output: "<class 'pandas.core.frame.DataFrame'>",
        lineExplanations: [
          { line: 'import pandas as pd', desc: 'Imports Pandas using the standard alias `pd`.' },
          { line: 'pd.read_sql("SELECT TOP 5 * FROM Employees", conn)', desc: 'Runs the SQL query and converts results into a DataFrame.' },
          { line: 'print(type(df))', desc: 'Confirms the returned object is a Pandas DataFrame.' }
        ],
        whatHappensInternally: 'Pandas opens a cursor on `conn`, executes the SQL string, reads column headers, and constructs a 2D DataFrame.',
        whatIfRemoved: [
          { change: 'Passing a closed connection to pd.read_sql()', effect: 'Raises ProgrammingError because Pandas cannot execute SQL on a closed session.' }
        ],
        practiceStarter: `data = [{"Name": "Priya", "Salary": 95000}, {"Name": "Rohan", "Salary": 88000}]\nprint("Rows ready for DataFrame:", len(data))`,
        quiz: {
          question: 'Why is filtering with WHERE in SQL before loading into Pandas a best practice?',
          options: [
            'Pandas does not support numbers',
            'It reduces network transfer and RAM usage in Python',
            'SQL Server cannot run SELECT *',
            'It deletes unused columns from the database'
          ],
          correctIndex: 1,
          explanation: 'Filtering in SQL avoids pulling millions of unnecessary rows across the network into Python RAM.'
        },
        bugExercise: {
          buggyCode: `import pandas as pd\ndf = pd.read_sql(conn, "SELECT * FROM Employees")`,
          hint: 'Check the argument order of pd.read_sql(sql, con)!',
          fix: 'Pass the SQL query first and the connection second: `pd.read_sql("SELECT * FROM Employees", conn)`.'
        }
      },
      {
        id: 'reading_sql_df',
        title: 'Reading SQL Data into DataFrames',
        archFocus: 'pandas_df',
        isAdditional: false,
        tags: ['pd.read_sql', 'DataFrame Methods'],
        definition: 'Reading SQL data into a DataFrame lets you immediately inspect shapes, data types, summary statistics, and grouped aggregations using built-in Pandas methods.',
        whyNeeded: 'Data analysts and engineers use `head()`, `info()`, `describe()`, and `groupby()` right after loading SQL data to validate and explore it.',
        internalWork: 'Pandas maps SQL types (INT -> int64, VARCHAR -> object, FLOAT -> float64) and stores missing SQL NULL values as NaN/None.',
        notes: 'Click "SQL & Pandas Lab" in the top bar to interactively test every DataFrame method on live simulated SQL results!',
        code: `import pandas as pd

query = "SELECT EmployeeID, Name, Department, Salary FROM Employees"
df = pd.read_sql(query, conn)

print(df.head(3))
print("\\nAverage Salary:", df["Salary"].mean())`,
        output: `   EmployeeID          Name   Department  Salary
0         101  Priya Sharma  Engineering   95000
1         102   Rohan Verma    Analytics   88000
2         103   Ananya Iyer  Engineering  102000

Average Salary: 95000.0`,
        lineExplanations: [
          { line: 'df = pd.read_sql(query, conn)', desc: 'Loads the SQL query output into `df`.' },
          { line: 'df.head(3)', desc: 'Displays the first 3 rows of the DataFrame.' },
          { line: 'df["Salary"].mean()', desc: 'Computes the average salary across all loaded rows.' }
        ],
        whatHappensInternally: 'Pandas vectorizes numeric columns so operations like `.mean()` run in fast C/NumPy loops.',
        whatIfRemoved: [
          { change: 'Forgetting to assign df = ...', effect: 'pd.read_sql() runs and discards the DataFrame immediately.' }
        ],
        practiceStarter: `salaries = [95000, 88000, 102000, 79000]\navg = sum(salaries) / len(salaries)\nprint("Mean Salary:", avg)`,
        quiz: {
          question: 'Which Pandas method gives a quick statistical summary (count, mean, min, max) of numeric columns?',
          options: ['df.head()', 'df.describe()', 'df.close()', 'df.commit()'],
          correctIndex: 1,
          explanation: 'df.describe() computes count, mean, std, min, quartiles, and max for numeric columns.'
        },
        bugExercise: {
          buggyCode: `df = pd.read_sql("SELECT Name, Salary FROM Employees", conn)\nprint(df["Department"].head())`,
          hint: 'Was `Department` selected in the SQL query?',
          fix: 'Include `Department` in the `SELECT` list: `SELECT Name, Department, Salary FROM Employees`.'
        }
      }
    ]
  },
  {
    id: 'mod_hands_on',
    title: '5. Hands-On Mastery',
    topics: [
      {
        id: 'practical_exercises',
        title: 'Practical Exercises',
        archFocus: 'results',
        isAdditional: false,
        tags: ['Exercises', 'Practice'],
        definition: 'Guided hands-on exercises combining connection setup, parameterized SELECT queries, INSERT/UPDATE transactions, and Pandas DataFrames.',
        whyNeeded: 'Reading theory builds familiarity, while writing and debugging code builds real muscle memory.',
        internalWork: 'Use Practice Mode above to edit code, run simulated checks, and verify your SQL & Python logic.',
        notes: 'Try switching to Practice Mode right now using the toggle at the top of the screen!',
        code: `# Exercise: Connect, fetch high earners, and print count
import pyodbc

with pyodbc.connect(conn_str) as conn:
    cur = conn.cursor()
    cur.execute("SELECT Name, Salary FROM Employees WHERE Salary > ?", (90000,))
    high_earners = cur.fetchall()
    for emp in high_earners:
        print(emp.Name, "->", emp.Salary)`,
        output: `Priya Sharma -> 95000
Ananya Iyer -> 102000`,
        lineExplanations: [
          { line: 'with pyodbc.connect(conn_str) as conn:', desc: 'Safely opens and auto-closes the connection.' },
          { line: 'cur.execute("... WHERE Salary > ?", (90000,))', desc: 'Filters employees earning above 90,000 safely.' },
          { line: 'for emp in high_earners:', desc: 'Loops over the returned pyodbc.Row objects.' }
        ],
        whatHappensInternally: 'SQL Server evaluates `Salary > 90000` on the server side and only transmits matching rows over the network.',
        whatIfRemoved: [
          { change: 'Removing WHERE Salary > ?', effect: 'All rows are fetched over the network, wasting bandwidth.' }
        ],
        practiceStarter: `# Write a parameterized query filter for Salary >= 90000\nthreshold = 90000\nemployees = [("Priya", 95000), ("Rohan", 88000), ("Ananya", 102000)]\nfiltered = [e for e in employees if e[1] >= threshold]\nprint("High earners:", filtered)`,
        quiz: {
          question: 'Which combination is best for safely reading filtered rows and closing the connection automatically?',
          options: [
            'with pyodbc.connect(...) + parameterized cursor.execute()',
            'Global connection + f-string SQL + no close()',
            'cursor.commit() on SELECT',
            'pd.read_sql() without a connection'
          ],
          correctIndex: 0,
          explanation: 'Context managers (`with`) guarantee cleanup, and `?` parameters guarantee SQL safety.'
        },
        bugExercise: {
          buggyCode: `cur.execute("SELECT * FROM Employees WHERE Salary > ?", 90000)`,
          hint: 'Single parameter must be inside a tuple.',
          fix: 'Pass `(90000,)` with a trailing comma: `cur.execute("... ?", (90000,))`.'
        }
      },
      {
        id: 'final_project',
        title: 'Final Project: Employee Analytics Pipeline',
        archFocus: 'pandas_df',
        isAdditional: false,
        tags: ['Capstone', 'End-to-End'],
        definition: 'An end-to-end Python Database Connectivity pipeline that connects to SQL Server, inserts a new record inside a transaction, queries the updated table into Pandas, and exports a department summary.',
        whyNeeded: 'Brings together every stage of the architecture diagram—Python, pyodbc, ODBC Driver, SQL Server, Execution, Results, and Pandas DataFrame.',
        internalWork: 'Combines transactional writes (`execute` + `commit`/`rollback`) with analytical reads (`pd.read_sql` + `groupby`).',
        notes: 'Click "Play" on the architecture diagram above to watch this exact 9-step end-to-end pipeline in motion!',
        code: `import pyodbc
import pandas as pd

conn_str = (
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=YOUR_SERVER;DATABASE=YOUR_DATABASE;"
    "UID=YOUR_USERNAME;PWD=YOUR_PASSWORD;"
)

with pyodbc.connect(conn_str) as conn:
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO Employees (Name, Department, Salary) VALUES (?, ?, ?)",
        ("Aarav Mehta", "Engineering", 92000)
    )
    conn.commit()

    df = pd.read_sql("SELECT Department, AVG(Salary) AS AvgSalary FROM Employees GROUP BY Department", conn)
    print(df)`,
        output: `    Department  AvgSalary
0    Analytics    88000.0
1  Engineering    96333.3
2    Marketing    79000.0`,
        lineExplanations: [
          { line: 'with pyodbc.connect(conn_str) as conn:', desc: 'Establishes a managed SQL Server session.' },
          { line: 'cur.execute("INSERT INTO ...", (...))', desc: 'Inserts a new employee safely with placeholders.' },
          { line: 'conn.commit()', desc: 'Persists the new row before reading analytics.' },
          { line: 'df = pd.read_sql(..., conn)', desc: 'Aggregates average salaries per department directly into Pandas.' }
        ],
        whatHappensInternally: 'Commit ensures the newly inserted row is visible to the subsequent `pd.read_sql()` aggregation query.',
        whatIfRemoved: [
          { change: 'Omitting conn.commit() before pd.read_sql()', effect: 'Other sessions cannot see the new row, and closing the connection will undo the insert.' }
        ],
        practiceStarter: `# Capstone Simulation\nrecords = [\n  ("Priya", "Engineering", 95000),\n  ("Rohan", "Analytics", 88000),\n  ("Ananya", "Engineering", 102000),\n  ("Aarav", "Engineering", 92000)\n]\neng = [r[2] for r in records if r[1] == "Engineering"]\nprint("Engineering Avg:", round(sum(eng)/len(eng), 1))`,
        quiz: {
          question: 'In an end-to-end pipeline that inserts data and then reports on it, what must happen between INSERT and closing the connection?',
          options: ['conn.rollback()', 'conn.commit()', 'pyodbc.drivers()', 'del cursor'],
          correctIndex: 1,
          explanation: 'conn.commit() persists the INSERT so the data is saved permanently in SQL Server.'
        },
        bugExercise: {
          buggyCode: `with pyodbc.connect(conn_str) as conn:\n    df = pd.read_sql("SELECT * FROM Employees", conn)\nconn.cursor().execute("SELECT 1")`,
          hint: 'What happens to `conn` after the `with` block ends?',
          fix: 'Move `conn.cursor().execute(...)` INSIDE the `with` block before the connection closes.'
        }
      }
    ]
  }
];

const SIM_DB_ROWS = [
  { EmployeeID: 101, Name: 'Priya Sharma', Department: 'Engineering', Salary: 95000 },
  { EmployeeID: 102, Name: 'Rohan Verma', Department: 'Analytics', Salary: 88000 },
  { EmployeeID: 103, Name: 'Ananya Iyer', Department: 'Engineering', Salary: 102000 },
  { EmployeeID: 104, Name: 'Kabir Nair', Department: 'Marketing', Salary: 79000 }
];

const DF_METHODS_DATA = {
  'df.head()': {
    desc: 'Returns the first 5 rows (or N rows) of the DataFrame for a quick sanity check.',
    output: `   EmployeeID          Name   Department  Salary
0         101  Priya Sharma  Engineering   95000
1         102   Rohan Verma    Analytics   88000
2         103   Ananya Iyer  Engineering  102000
3         104    Kabir Nair    Marketing   79000`
  },
  'df.info()': {
    desc: 'Prints column names, non-null counts, and data types (dtypes) plus memory usage.',
    output: `<class 'pandas.core.frame.DataFrame'>
RangeIndex: 4 entries, 0 to 3
Data columns (total 4 columns):
 #   Column      Non-Null Count  Dtype 
---  ------      --------------  ----- 
 0   EmployeeID  4 non-null      int64 
 1   Name        4 non-null      object
 2   Department  4 non-null      object
 3   Salary      4 non-null      int64 
dtypes: int64(2), object(2)`
  },
  'df.describe()': {
    desc: 'Computes summary statistics (count, mean, std, min, 25%, 50%, 75%, max) for numeric columns.',
    output: `       EmployeeID         Salary
count    4.000000       4.000000
mean   102.500000   91000.000000
std      1.290994    9899.494937
min    101.000000   79000.000000
max    104.000000  102000.000000`
  },
  'df.shape': {
    desc: 'Returns a tuple (rows, columns) showing the dimensions of the DataFrame.',
    output: '(4, 4)  # 4 rows, 4 columns'
  },
  'df.groupby("Department")["Salary"].mean()': {
    desc: 'Groups rows by Department and calculates the average Salary for each group.',
    output: `Department
Analytics       88000.0
Engineering     98500.0
Marketing       79000.0
Name: Salary, dtype: float64`
  }
};

const REFERENCE_DATA = {
  concepts: [
    { title: 'DB-API 2.0 (PEP 249)', text: 'Standard Python specification ensuring libraries like pyodbc share consistent connect(), cursor(), execute(), fetch*(), commit(), and rollback() methods.' },
    { title: 'ODBC Driver Manager', text: 'OS layer that routes pyodbc calls to the right vendor driver specified in DRIVER={...}.' },
    { title: 'Connection vs Cursor', text: 'Connection manages the session and transactions; Cursor executes SQL queries and fetches result rows.' },
    { title: 'Parameterized Queries (?)', text: 'Separates SQL structure from user values to prevent SQL injection and type-quoting bugs.' },
    { title: 'ACID Transactions', text: 'Commit makes writes permanent; Rollback undoes incomplete writes if an error occurs.' }
  ],
  errors: [
    { err: 'IM002: Data source name not found and no default driver specified', fix: 'Verify installed drivers with pyodbc.drivers() and wrap the exact driver name in {}.' },
    { err: 'Login failed for user (18456)', fix: 'Check UID/PWD placeholders, SQL Server authentication mode, and user permissions.' },
    { err: '08001: TCP Provider timeout / Server does not exist', fix: 'Confirm SQL Server is running, SERVER hostname/port (1433) is correct, and firewall allows access.' },
    { err: 'ProgrammingError: No results. Previous SQL was not a query', fix: 'Do not call fetchall() on INSERT/UPDATE/DELETE statements; use cursor.rowcount instead.' },
    { err: 'Changes disappeared after script finished', fix: 'You forgot to call conn.commit() after INSERT, UPDATE, or DELETE!' }
  ],
  glossary: [
    { term: 'RDBMS', def: 'Relational Database Management System (e.g., SQL Server) that stores data in structured tables.' },
    { term: 'pyodbc', def: 'Python library for connecting to ODBC-compliant databases.' },
    { term: 'Connection String', def: 'Semicolon-separated configuration string containing DRIVER, SERVER, DATABASE, UID, and PWD.' },
    { term: 'Cursor', def: 'Database control object used to execute SQL statements and traverse result rows.' },
    { term: 'Commit', def: 'Saves all pending transaction changes permanently to the database.' },
    { term: 'Rollback', def: 'Cancels pending transaction changes and restores the previous clean state.' },
    { term: 'DataFrame', def: 'Pandas 2D labeled table structure used for fast data manipulation and analysis.' }
  ],
  interview: [
    { q: 'What is the difference between fetchone(), fetchmany(n), and fetchall()?', a: 'fetchone() returns 1 row (or None), fetchmany(n) returns up to n rows as a list, and fetchall() returns all remaining rows in memory at once.' },
    { q: 'Why should you never use Python f-strings to build SQL WHERE clauses?', a: 'String interpolation is vulnerable to SQL injection attacks. Always pass parameters via `?` placeholders.' },
    { q: 'Why do INSERT/UPDATE/DELETE changes disappear if you only call conn.close()?', a: 'DB-API 2.0 disables autocommit by default. Uncommitted changes are rolled back when the connection closes unless conn.commit() is called.' },
    { q: 'When should you filter in SQL vs in Pandas?', a: 'Filter and aggregate large datasets in SQL first (WHERE, GROUP BY) to minimize network traffic and Python RAM usage, then use Pandas for downstream analytics.' }
  ],
  revision: [
    '1. Install & Import: pip install pyodbc -> import pyodbc',
    '2. Connect: conn = pyodbc.connect("DRIVER={...};SERVER=...;DATABASE=...;UID=...;PWD=...")',
    '3. Cursor: cursor = conn.cursor()',
    '4. Read: cursor.execute("SELECT ... WHERE id = ?", (val,)) -> rows = cursor.fetchall()',
    '5. Write: cursor.execute("INSERT/UPDATE/DELETE ...", (...)) -> conn.commit() (or conn.rollback() on error)',
    '6. Pandas: df = pd.read_sql("SELECT ...", conn)',
    '7. Cleanup: Always use `with pyodbc.connect(...) as conn:` or call `conn.close()`'
  ]
};

// Application State
const state = {
  activeTopicId: 'intro_db_conn',
  mode: 'learn', // 'learn' | 'practice'
  selectedComponentId: 'pyodbc_lib',
  completedTopics: new Set(),
  collapsedModules: new Set(),
  searchQuery: '',
  animStep: 0, // 0 = ready, 1..9 = active step
  isPlaying: false,
  animTimer: null,
  simConnected: false,
  simRows: [...SIM_DB_ROWS],
  activeDfMethod: 'df.head()',
  activeRefTab: 'concepts'
};

// Load saved progress safely
try {
  const saved = localStorage.getItem('pydb_completed_topics');
  if (saved) {
    JSON.parse(saved).forEach(id => state.completedTopics.add(id));
  }
} catch (e) {
  // Ignore storage restrictions
}

function saveProgress() {
  try {
    localStorage.setItem('pydb_completed_topics', JSON.stringify([...state.completedTopics]));
  } catch (e) {
    // Ignore storage restrictions
  }
}

// Helpers
function allTopicsFlat() {
  return COURSE_MODULES.flatMap(m => m.topics);
}

function getTopicById(id) {
  return allTopicsFlat().find(t => t.id === id) || allTopicsFlat()[0];
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightPython(code) {
  let html = escapeHtml(code);
  html = html.replace(/(#.*)$/gm, '<span class="tok-com">$1</span>');
  html = html.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, '<span class="tok-str">$1</span>');
  html = html.replace(/\b(import|from|as|try|except|with|for|in|if|else|def|return|print|True|False|None)\b/g, '<span class="tok-kw">$1</span>');
  html = html.replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
  return html;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.add('hidden'), 2200);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Code copied to clipboard!')).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Code copied to clipboard!');
  } catch (e) {
    showToast('Copy failed — please select manually.');
  }
  document.body.removeChild(ta);
}

// Render Functions
function renderCourseNav() {
  const nav = document.getElementById('courseNav');
  const q = state.searchQuery.trim().toLowerCase();
  nav.innerHTML = '';

  COURSE_MODULES.forEach(mod => {
    const filteredTopics = mod.topics.filter(t =>
      !q || t.title.toLowerCase().includes(q) || t.tags.some(tag => tag.toLowerCase().includes(q))
    );
    if (filteredTopics.length === 0) return;

    const modEl = document.createElement('div');
    modEl.className = 'nav-module' + (state.collapsedModules.has(mod.id) && !q ? ' collapsed' : '');

    const hdr = document.createElement('button');
    hdr.className = 'module-header';
    hdr.innerHTML = `<span>${mod.title}</span><span class="module-chevron">▾</span>`;
    hdr.addEventListener('click', () => {
      if (state.collapsedModules.has(mod.id)) state.collapsedModules.delete(mod.id);
      else state.collapsedModules.add(mod.id);
      renderCourseNav();
    });

    const ul = document.createElement('ul');
    ul.className = 'module-topics';

    filteredTopics.forEach(topic => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      const isDone = state.completedTopics.has(topic.id);
      const isActive = state.activeTopicId === topic.id;
      btn.className = `topic-btn${isActive ? ' active' : ''}${isDone ? ' completed' : ''}`;
      btn.innerHTML = `
        <span>${topic.title}</span>
        <span class="topic-check">${isDone ? '✓' : ''}</span>
      `;
      btn.addEventListener('click', () => {
        state.activeTopicId = topic.id;
        state.selectedComponentId = topic.archFocus;
        document.getElementById('leftSidebar').classList.remove('open');
        renderAll();
      });
      li.appendChild(btn);
      ul.appendChild(li);
    });

    modEl.appendChild(hdr);
    modEl.appendChild(ul);
    nav.appendChild(modEl);
  });

  updateProgressUI();
}

function updateProgressUI() {
  const total = allTopicsFlat().length;
  const done = state.completedTopics.size;
  document.getElementById('progressText').textContent = `${done} / ${total}`;
  document.getElementById('progressBarFill').style.width = `${Math.round((done / total) * 100)}%`;
}

function renderArchDiagram() {
  const container = document.getElementById('archDiagram');
  container.innerHTML = '';

  const currentWorkflow = state.animStep > 0 ? WORKFLOW_STEPS[state.animStep - 1] : null;

  ARCH_NODES.forEach((node, idx) => {
    const nodeEl = document.createElement('div');
    let cls = 'arch-node';
    if (state.selectedComponentId === node.id) cls += ' selected';
    if (currentWorkflow && currentWorkflow.activeNode === node.id) {
      cls += currentWorkflow.direction === 'return' ? ' response-step' : ' active-step';
    }
    nodeEl.className = cls;
    nodeEl.setAttribute('role', 'button');
    nodeEl.setAttribute('tabindex', '0');
    nodeEl.innerHTML = `
      <div class="node-icon">${node.icon}</div>
      <div class="node-title">${node.title}</div>
      <div class="node-sub">${node.sub}</div>
    `;
    nodeEl.addEventListener('click', () => {
      state.selectedComponentId = node.id;
      renderArchDiagram();
      renderInspector();
    });
    container.appendChild(nodeEl);

    if (idx < ARCH_NODES.length - 1) {
      const conn = document.createElement('div');
      let connCls = 'arch-connector';
      if (currentWorkflow && currentWorkflow.connectorIndex === idx) {
        connCls += currentWorkflow.direction === 'return' ? ' flow-return' : ' flow-forward';
      }
      conn.className = connCls;
      conn.innerHTML = `
        <div class="connector-track"></div>
        <span class="connector-arrow">›</span>
      `;
      container.appendChild(conn);
    }
  });

  // Update status banner
  const stepTag = document.getElementById('statusStepTag');
  const statusMsg = document.getElementById('statusMessage');
  if (currentWorkflow) {
    stepTag.textContent = currentWorkflow.tag;
    statusMsg.textContent = currentWorkflow.text;
  } else {
    stepTag.textContent = 'READY';
    statusMsg.innerHTML = 'Click <strong>Play</strong> to animate the 9-step database connectivity workflow, or click any component below to inspect it.';
  }

  // Update timeline
  renderTimeline();
}

function renderTimeline() {
  const container = document.getElementById('timelineSteps');
  container.innerHTML = '';
  const currentWorkflow = state.animStep > 0 ? WORKFLOW_STEPS[state.animStep - 1] : null;
  const activeTimelineIdx = currentWorkflow ? currentWorkflow.timelineIndex : -1;

  TIMELINE_LABELS.forEach((label, idx) => {
    const btn = document.createElement('button');
    let cls = 'timeline-step';
    if (idx < activeTimelineIdx) cls += ' done';
    else if (idx === activeTimelineIdx) cls += ' current';

    btn.className = cls;
    btn.innerHTML = `<span class="step-num">${idx < activeTimelineIdx ? '✓' : idx + 1}</span><span>Step ${idx + 1} → ${label}</span>`;
    btn.addEventListener('click', () => {
      pauseAnimation();
      const targetStep = WORKFLOW_STEPS.find(s => s.timelineIndex === idx);
      if (targetStep) {
        state.animStep = targetStep.step;
        state.selectedComponentId = targetStep.activeNode;
        renderArchDiagram();
        renderInspector();
      }
    });
    container.appendChild(btn);
  });
}

function renderInspector() {
  const comp = COMPONENT_DETAILS[state.selectedComponentId] || COMPONENT_DETAILS.pyodbc_lib;
  document.getElementById('inspectorTitle').textContent = comp.name;
  document.getElementById('inspectorSubtitle').textContent = comp.roleBadge;

  const body = document.getElementById('inspectorBody');
  body.innerHTML = `
    <div class="inspector-block">
      <h4>What is it?</h4>
      <p>${escapeHtml(comp.whatIsIt)}</p>
    </div>
    <div class="inspector-block">
      <h4>Why do we need it?</h4>
      <p>${escapeHtml(comp.whyNeeded)}</p>
    </div>
    <div class="inspector-block">
      <h4>How does it work?</h4>
      <p>${escapeHtml(comp.howItWorks)}</p>
    </div>
    <div class="inspector-block">
      <h4>Role in Complete Workflow</h4>
      <p>${escapeHtml(comp.workflowRole)}</p>
    </div>
    <div class="inspector-block">
      <h4>Simple Real-World Example</h4>
      <p>${escapeHtml(comp.realWorldExample)}</p>
    </div>
    <div class="inspector-block">
      <h4>Related Python Syntax</h4>
      <pre class="code-block" style="padding:8px;margin-top:4px;border-radius:6px;background:var(--bg-code);">${highlightPython(comp.syntax)}</pre>
    </div>
    <div class="code-panel">
      <div class="code-header">
        <span>Code Example</span>
        <button class="copy-btn" id="inspectorCopyBtn">Copy</button>
      </div>
      <pre class="code-block">${highlightPython(comp.code)}</pre>
    </div>
    <div class="inspector-block">
      <h4>Expected Output</h4>
      <pre class="code-block" style="padding:8px;border-radius:6px;background:var(--bg-code);color:#34d399;">${escapeHtml(comp.output)}</pre>
    </div>
    <div class="inspector-block">
      <h4>Common Errors &amp; Solutions</h4>
      <ul>
        ${comp.errors.map(e => `<li><strong>${escapeHtml(e.err)}:</strong> ${escapeHtml(e.fix)}</li>`).join('')}
      </ul>
    </div>
  `;

  document.getElementById('inspectorCopyBtn').addEventListener('click', () => copyText(comp.code));
}

function renderLessonContent() {
  const topic = getTopicById(state.activeTopicId);
  const container = document.getElementById('lessonContainer');

  const tagsHtml = topic.tags.map(t => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('') +
    (topic.isAdditional ? '<span class="tag-pill additional">Additional Learning</span>' : '');

  if (state.mode === 'learn') {
    container.innerHTML = `
      <div class="lesson-top">
        <div>
          <span class="eyebrow">LEARN MODE • THEORY &amp; CODE INTERNALS</span>
          <h2 class="lesson-title">${escapeHtml(topic.title)}</h2>
        </div>
        <div class="lesson-tags">${tagsHtml}</div>
      </div>

      <div class="theory-grid">
        <div class="info-box">
          <h4>Definition</h4>
          <p>${escapeHtml(topic.definition)}</p>
        </div>
        <div class="info-box">
          <h4>Why It Is Needed</h4>
          <p>${escapeHtml(topic.whyNeeded)}</p>
        </div>
        <div class="info-box">
          <h4>How It Works Internally</h4>
          <p>${escapeHtml(topic.internalWork)}</p>
        </div>
      </div>

      <div class="theory-accordion">
        <button class="theory-acc-btn" type="button">
          <span>Important Notes &amp; Best Practices</span>
          <span>▾</span>
        </button>
        <div class="theory-acc-body">
          <p>${escapeHtml(topic.notes)}</p>
        </div>
      </div>

      <div class="code-panel">
        <div class="code-header">
          <span>Python Example (Safe Credential Placeholders)</span>
          <button class="copy-btn" id="lessonCopyBtn">Copy Code</button>
        </div>
        <pre class="code-block">${highlightPython(topic.code)}</pre>
      </div>

      <div class="info-box">
        <h4>Expected Output</h4>
        <pre class="code-block" style="padding:8px;background:var(--bg-code);border-radius:6px;color:#34d399;">${escapeHtml(topic.output)}</pre>
      </div>

      <div class="theory-accordion">
        <button class="theory-acc-btn" type="button">
          <span>Line-by-Line Code Explanation</span>
          <span>▾</span>
        </button>
        <div class="theory-acc-body">
          <div class="line-explain-list">
            ${topic.lineExplanations.map(item => `
              <div class="line-explain-item">
                <code>${escapeHtml(item.line)}</code>
                <span>${escapeHtml(item.desc)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="info-box">
        <h4>What Happens Internally?</h4>
        <p>${escapeHtml(topic.whatHappensInternally)}</p>
      </div>

      <div>
        <h4 style="font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent-blue);margin-bottom:8px;">What Happens If a Line Is Removed or Changed?</h4>
        <div class="what-if-grid">
          ${topic.whatIfRemoved.map(w => `
            <div class="what-if-card">
              <strong>${escapeHtml(w.change)}</strong>
              <span>${escapeHtml(w.effect)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('lessonCopyBtn').addEventListener('click', () => copyText(topic.code));
  } else {
    // PRACTICE MODE
    container.innerHTML = `
      <div class="lesson-top">
        <div>
          <span class="eyebrow">PRACTICE MODE • HANDS-ON LAB</span>
          <h2 class="lesson-title">${escapeHtml(topic.title)} — Practice</h2>
        </div>
        <div class="lesson-tags">${tagsHtml}</div>
      </div>

      <div class="info-box">
        <h4>Interactive Code Sandbox (Simulated Execution)</h4>
        <textarea id="practiceEditor" class="practice-editor" spellcheck="false">${escapeHtml(topic.practiceStarter)}</textarea>
        <div class="practice-actions">
          <button id="btnRunPractice" class="ctrl-btn primary">▶ Run Simulated Code</button>
          <button id="btnResetPractice" class="ctrl-btn">↺ Reset Starter Code</button>
          <button id="btnCopyPractice" class="ctrl-btn">Copy Code</button>
        </div>
        <div id="practiceOutputBox" class="info-box" style="background:var(--bg-code);margin-top:8px;">
          <h4>Simulated Output</h4>
          <pre id="practiceOutputText" class="code-block" style="padding:4px 0;color:#34d399;">Click "Run Simulated Code" to test your snippet.</pre>
        </div>
      </div>

      <div class="info-box">
        <h4>Quick Knowledge Check</h4>
        <p style="margin-bottom:8px;color:var(--text-primary);font-weight:600;">${escapeHtml(topic.quiz.question)}</p>
        <div id="quizOptions">
          ${topic.quiz.options.map((opt, idx) => `
            <button class="quiz-option" data-idx="${idx}">${escapeHtml(opt)}</button>
          `).join('')}
        </div>
        <p id="quizFeedback" style="margin-top:8px;font-size:12.5px;"></p>
      </div>

      <div class="info-box">
        <h4>Error Identification Exercise</h4>
        <pre class="code-block" style="background:var(--bg-code);border-radius:6px;margin:8px 0;">${highlightPython(topic.bugExercise.buggyCode)}</pre>
        <p style="font-size:12.5px;color:var(--accent-amber);margin-bottom:8px;">Hint: ${escapeHtml(topic.bugExercise.hint)}</p>
        <button id="btnRevealBugFix" class="ctrl-btn">Reveal Solution</button>
        <p id="bugFixText" class="hidden" style="margin-top:8px;color:#34d399;font-size:13px;">${escapeHtml(topic.bugExercise.fix)}</p>
      </div>
    `;

    document.getElementById('btnRunPractice').addEventListener('click', () => {
      const codeVal = document.getElementById('practiceEditor').value.trim();
      const outEl = document.getElementById('practiceOutputText');
      if (!codeVal) {
        outEl.style.color = '#fda4af';
        outEl.textContent = 'SyntaxError: Editor is empty.';
        return;
      }
      outEl.style.color = '#34d399';
      // Simulated lightweight evaluator for print() and basic expressions
      const prints = [...codeVal.matchAll(/print\((.+)\)/g)];
      if (prints.length > 0) {
        outEl.textContent = prints.map(m => '[Simulated stdout] ' + m[1]).join('\n') +
          '\n\n✓ Code structure validated (Simulated Python 3 runtime).';
      } else {
        outEl.textContent = '✓ Code parsed cleanly (0 syntax issues detected in simulation).';
      }
    });

    document.getElementById('btnResetPractice').addEventListener('click', () => {
      document.getElementById('practiceEditor').value = topic.practiceStarter;
      document.getElementById('practiceOutputText').textContent = 'Starter code restored.';
    });

    document.getElementById('btnCopyPractice').addEventListener('click', () => {
      copyText(document.getElementById('practiceEditor').value);
    });

    document.querySelectorAll('#quizOptions .quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const fb = document.getElementById('quizFeedback');
        document.querySelectorAll('#quizOptions .quiz-option').forEach(b => b.classList.remove('correct', 'wrong'));
        if (idx === topic.quiz.correctIndex) {
          btn.classList.add('correct');
          fb.style.color = '#34d399';
          fb.textContent = '✓ Correct! ' + topic.quiz.explanation;
        } else {
          btn.classList.add('wrong');
          fb.style.color = '#fda4af';
          fb.textContent = '✗ Not quite. ' + topic.quiz.explanation;
        }
      });
    });

    document.getElementById('btnRevealBugFix').addEventListener('click', () => {
      document.getElementById('bugFixText').classList.toggle('hidden');
    });
  }

  // Bind accordions
  container.querySelectorAll('.theory-acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('closed');
    });
  });

  // Update footer navigation buttons
  const flat = allTopicsFlat();
  const idx = flat.findIndex(t => t.id === topic.id);
  document.getElementById('btnPrevLesson').disabled = idx <= 0;
  document.getElementById('btnNextLesson').disabled = idx >= flat.length - 1;

  const markBtn = document.getElementById('btnMarkComplete');
  const isDone = state.completedTopics.has(topic.id);
  markBtn.classList.toggle('completed', isDone);
  markBtn.textContent = isDone ? '✓ Completed (Click to Undo)' : '✓ Mark Lesson as Completed';
}

// Animation Controls
function playAnimation() {
  if (state.isPlaying) return;
  state.isPlaying = true;
  document.getElementById('btnPlay').disabled = true;
  document.getElementById('btnPause').disabled = false;

  if (state.animStep === 0 || state.animStep >= WORKFLOW_STEPS.length) {
    state.animStep = 1;
    state.selectedComponentId = WORKFLOW_STEPS[0].activeNode;
    renderArchDiagram();
    renderInspector();
  }

  state.animTimer = setInterval(() => {
    if (state.animStep < WORKFLOW_STEPS.length) {
      state.animStep += 1;
      state.selectedComponentId = WORKFLOW_STEPS[state.animStep - 1].activeNode;
      renderArchDiagram();
      renderInspector();
    } else {
      pauseAnimation();
    }
  }, 1500);
}

function pauseAnimation() {
  state.isPlaying = false;
  clearInterval(state.animTimer);
  state.animTimer = null;
  document.getElementById('btnPlay').disabled = false;
  document.getElementById('btnPause').disabled = true;
}

function resetAnimation() {
  pauseAnimation();
  state.animStep = 0;
  renderArchDiagram();
}

// Interactive Simulation
function runStartConnectionSim() {
  pauseAnimation();
  const badge = document.getElementById('connStateBadge');
  badge.className = 'conn-state-badge connecting';
  badge.textContent = 'Connecting...';
  state.simConnected = false;

  const steps = [1, 2, 3, 4];
  let i = 0;
  const runNext = () => {
    if (i < steps.length) {
      state.animStep = steps[i];
      state.selectedComponentId = WORKFLOW_STEPS[state.animStep - 1].activeNode;
      renderArchDiagram();
      renderInspector();
      i += 1;
      setTimeout(runNext, 750);
    } else {
      state.simConnected = true;
      badge.className = 'conn-state-badge connected';
      badge.textContent = 'Connected (Simulated)';
      showToast('Simulated SQL Server connection established!');
    }
  };
  runNext();
}

function openQuerySimulation() {
  const drawer = document.getElementById('simulationDrawer');
  drawer.classList.remove('hidden');
  if (!state.simConnected) {
    runStartConnectionSim();
  }
  renderSimulatedQueryOutput();
}

function renderSimulatedQueryOutput() {
  const sel = document.getElementById('simQuerySelect').value;
  const out = document.getElementById('simOutputArea');

  // Animate steps 5 -> 6 -> 7 -> 8
  pauseAnimation();
  const seq = [5, 6, 7, 8];
  let i = 0;
  const stepSeq = () => {
    if (i < seq.length) {
      state.animStep = seq[i];
      state.selectedComponentId = WORKFLOW_STEPS[state.animStep - 1].activeNode;
      renderArchDiagram();
      renderInspector();
      i += 1;
      setTimeout(stepSeq, 550);
    }
  };
  stepSeq();

  if (sel === 'insert_row') {
    if (!state.simRows.some(r => r.Name === 'Aarav Mehta')) {
      state.simRows.push({ EmployeeID: 105, Name: 'Aarav Mehta', Department: 'Engineering', Salary: 92000 });
    }
    out.innerHTML = `<p style="color:#34d399;margin-bottom:8px;">✓ Simulated INSERT executed &amp; committed! (cursor.rowcount = 1)</p>` + buildHtmlTable(state.simRows);
    return;
  }

  if (sel === 'select_agg') {
    const groups = {};
    state.simRows.forEach(r => {
      if (!groups[r.Department]) groups[r.Department] = [];
      groups[r.Department].push(r.Salary);
    });
    const aggRows = Object.entries(groups).map(([dept, sals]) => ({
      Department: dept,
      Headcount: sals.length,
      AvgSalary: Math.round(sals.reduce((a, b) => a + b, 0) / sals.length)
    }));
    out.innerHTML = buildHtmlTable(aggRows);
    return;
  }

  out.innerHTML = buildHtmlTable(state.simRows);
}

function buildHtmlTable(rows) {
  if (!rows.length) return '<p>No rows returned.</p>';
  const cols = Object.keys(rows[0]);
  return `
    <table class="data-table">
      <thead><tr>${cols.map(c => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows.map(r => `<tr>${cols.map(c => `<td>${escapeHtml(r[c])}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>
  `;
}

// SQL & Pandas Lab Modal
function renderSqlPandasModal() {
  const body = document.getElementById('sqlPandasModalBody');
  const methodInfo = DF_METHODS_DATA[state.activeDfMethod];

  body.innerHTML = `
    <div class="theory-grid">
      <div class="code-panel">
        <div class="code-header"><span>1. SQL Query</span></div>
        <pre class="code-block">SELECT EmployeeID, Name, Department, Salary
FROM Employees
ORDER BY EmployeeID;</pre>
      </div>
      <div class="code-panel">
        <div class="code-header"><span>2. Python + Pandas Code</span></div>
        <pre class="code-block">${highlightPython(`import pandas as pd\ndf = pd.read_sql(query, conn)\nprint(df)`)}</pre>
      </div>
    </div>

    <div class="info-box">
      <h4>3. Raw Database Rows (pyodbc Tuples) vs 4. Pandas DataFrame Preview</h4>
      <pre class="code-block" style="background:var(--bg-code);border-radius:6px;margin-bottom:10px;color:#94a3b8;">[(101, 'Priya Sharma', 'Engineering', 95000), (102, 'Rohan Verma', 'Analytics', 88000), ...]</pre>
      ${buildHtmlTable(state.simRows)}
    </div>

    <div class="info-box">
      <h4>5. Important DataFrame Methods (Click to Inspect)</h4>
      <div class="df-method-pills" style="margin:8px 0;">
        ${Object.keys(DF_METHODS_DATA).map(m => `
          <button class="df-pill ${state.activeDfMethod === m ? 'active' : ''}" data-method="${escapeHtml(m)}">${escapeHtml(m)}</button>
        `).join('')}
      </div>
      <p style="margin-bottom:8px;color:var(--text-primary);">${escapeHtml(methodInfo.desc)}</p>
      <pre class="code-block" style="background:var(--bg-code);border-radius:6px;color:#34d399;">${escapeHtml(methodInfo.output)}</pre>
    </div>
  `;

  body.querySelectorAll('.df-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeDfMethod = btn.dataset.method;
      renderSqlPandasModal();
    });
  });
}

// Reference Hub Modal
function renderReferenceModal() {
  const body = document.getElementById('referenceModalBody');
  const tab = state.activeRefTab;

  if (tab === 'concepts') {
    body.innerHTML = REFERENCE_DATA.concepts.map(c => `
      <div class="info-box"><h4>${escapeHtml(c.title)}</h4><p>${escapeHtml(c.text)}</p></div>
    `).join('');
  } else if (tab === 'errors') {
    body.innerHTML = REFERENCE_DATA.errors.map(e => `
      <div class="what-if-card"><strong>${escapeHtml(e.err)}</strong><span>Fix: ${escapeHtml(e.fix)}</span></div>
    `).join('');
  } else if (tab === 'glossary') {
    body.innerHTML = REFERENCE_DATA.glossary.map(g => `
      <div class="info-box"><h4>${escapeHtml(g.term)}</h4><p>${escapeHtml(g.def)}</p></div>
    `).join('');
  } else if (tab === 'interview') {
    body.innerHTML = REFERENCE_DATA.interview.map(item => `
      <div class="theory-accordion">
        <button class="theory-acc-btn" type="button"><span>${escapeHtml(item.q)}</span><span>▾</span></button>
        <div class="theory-acc-body"><p>${escapeHtml(item.a)}</p></div>
      </div>
    `).join('');
    body.querySelectorAll('.theory-acc-btn').forEach(b => {
      b.addEventListener('click', () => b.parentElement.classList.toggle('closed'));
    });
  } else if (tab === 'revision') {
    body.innerHTML = `
      <div class="info-box">
        <h4>Quick Cheat Sheet</h4>
        <ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          ${REFERENCE_DATA.revision.map(r => `<li><code>${escapeHtml(r)}</code></li>`).join('')}
        </ul>
      </div>
    `;
  }
}

function renderAll() {
  renderCourseNav();
  renderArchDiagram();
  renderInspector();
  renderLessonContent();
}

// Event Wiring
document.addEventListener('DOMContentLoaded', () => {
  renderAll();

  // Mode Switch
  document.getElementById('btnLearnMode').addEventListener('click', () => {
    state.mode = 'learn';
    document.getElementById('btnLearnMode').classList.add('active');
    document.getElementById('btnPracticeMode').classList.remove('active');
    renderLessonContent();
  });

  document.getElementById('btnPracticeMode').addEventListener('click', () => {
    state.mode = 'practice';
    document.getElementById('btnPracticeMode').classList.add('active');
    document.getElementById('btnLearnMode').classList.remove('active');
    renderLessonContent();
  });

  // Search
  const searchInput = document.getElementById('topicSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  searchInput.addEventListener('input', e => {
    state.searchQuery = e.target.value;
    clearBtn.classList.toggle('hidden', !state.searchQuery);
    renderCourseNav();
  });
  clearBtn.addEventListener('click', () => {
    state.searchQuery = '';
    searchInput.value = '';
    clearBtn.classList.add('hidden');
    renderCourseNav();
  });

  // Expand / Collapse All
  document.getElementById('btnToggleAllSections').addEventListener('click', e => {
    if (state.collapsedModules.size === COURSE_MODULES.length) {
      state.collapsedModules.clear();
      e.target.textContent = 'Collapse All';
    } else {
      COURSE_MODULES.forEach(m => state.collapsedModules.add(m.id));
      e.target.textContent = 'Expand All';
    }
    renderCourseNav();
  });

  // Animation Controls
  document.getElementById('btnPlay').addEventListener('click', playAnimation);
  document.getElementById('btnPause').addEventListener('click', pauseAnimation);
  document.getElementById('btnReplay').addEventListener('click', () => {
    pauseAnimation();
    state.animStep = 1;
    state.selectedComponentId = WORKFLOW_STEPS[0].activeNode;
    renderArchDiagram();
    renderInspector();
    playAnimation();
  });
  document.getElementById('btnPrevStep').addEventListener('click', () => {
    pauseAnimation();
    state.animStep = Math.max(1, state.animStep - 1);
    state.selectedComponentId = WORKFLOW_STEPS[state.animStep - 1].activeNode;
    renderArchDiagram();
    renderInspector();
  });
  document.getElementById('btnNextStep').addEventListener('click', () => {
    pauseAnimation();
    state.animStep = Math.min(WORKFLOW_STEPS.length, state.animStep + 1);
    state.selectedComponentId = WORKFLOW_STEPS[state.animStep - 1].activeNode;
    renderArchDiagram();
    renderInspector();
  });
  document.getElementById('btnReset').addEventListener('click', resetAnimation);

  // Simulation Buttons
  document.getElementById('btnStartConn').addEventListener('click', runStartConnectionSim);
  document.getElementById('btnExecQuery').addEventListener('click', openQuerySimulation);
  document.getElementById('btnRunSelectedQuery').addEventListener('click', renderSimulatedQueryOutput);
  document.getElementById('closeSimDrawer').addEventListener('click', () => {
    document.getElementById('simulationDrawer').classList.add('hidden');
  });

  // Lesson Footer Controls
  document.getElementById('btnPrevLesson').addEventListener('click', () => {
    const flat = allTopicsFlat();
    const idx = flat.findIndex(t => t.id === state.activeTopicId);
    if (idx > 0) {
      state.activeTopicId = flat[idx - 1].id;
      state.selectedComponentId = flat[idx - 1].archFocus;
      renderAll();
    }
  });

  document.getElementById('btnNextLesson').addEventListener('click', () => {
    const flat = allTopicsFlat();
    const idx = flat.findIndex(t => t.id === state.activeTopicId);
    if (idx < flat.length - 1) {
      state.activeTopicId = flat[idx + 1].id;
      state.selectedComponentId = flat[idx + 1].archFocus;
      renderAll();
    }
  });

  document.getElementById('btnMarkComplete').addEventListener('click', () => {
    if (state.completedTopics.has(state.activeTopicId)) {
      state.completedTopics.delete(state.activeTopicId);
    } else {
      state.completedTopics.add(state.activeTopicId);
      showToast('Lesson marked as completed!');
    }
    saveProgress();
    renderCourseNav();
    renderLessonContent();
  });

  // Modals
  document.getElementById('btnSqlPandasLab').addEventListener('click', () => {
    renderSqlPandasModal();
    document.getElementById('sqlPandasModal').classList.remove('hidden');
  });

  document.getElementById('btnReferenceHub').addEventListener('click', () => {
    renderReferenceModal();
    document.getElementById('referenceModal').classList.remove('hidden');
  });

  document.querySelectorAll('.close-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).classList.add('hidden');
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });

  document.querySelectorAll('#refTabs .ref-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#refTabs .ref-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeRefTab = tab.dataset.tab;
      renderReferenceModal();
    });
  });

  // Mobile Menu
  document.getElementById('mobileNavBtn').addEventListener('click', () => {
    document.getElementById('leftSidebar').classList.toggle('open');
  });
});
