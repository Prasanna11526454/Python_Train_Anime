/* ==========================================================================
   Python DB Connectivity — Plain-English Interactive Walkthrough Engine
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. 10 Architecture Steps (Plain Everyday English)
     ------------------------------------------------------------------------ */
  const NODES = [
    {
      id: "python-app",
      index: 1,
      title: "Python App",
      subtitle: "Starts your script and sets connection details",
      layer: "Step 1 · Your Python Code",
      role: "Your Python script is where everything starts. It reads your database settings (like server name, database name, and login details) and asks Python to open a connection.",
      specs: {
        "Takes in": "Server address, database name, login",
        "Sends out": "A request to connect and run SQL",
        "Talks to": "pyodbc (Step 2)"
      },
      syntax: `import pyodbc, pandas as pd\nconn = pyodbc.connect(conn_str, timeout=15)`,
      example: `Python starts your script and reads your connection settings.`
    },
    {
      id: "pyodbc",
      index: 2,
      title: "pyodbc",
      subtitle: "Connects Python to your computer's ODBC system",
      layer: "Step 2 · Python Bridge",
      role: "Python cannot talk directly to SQL Server on its own. pyodbc acts as the bridge: it takes Python commands like pyodbc.connect() and passes them to your computer's ODBC layer.",
      specs: {
        "Takes in": "Python function calls and SQL text",
        "Sends out": "Standard ODBC commands",
        "Talks to": "ODBC Driver Manager (Step 3)"
      },
      syntax: `conn = pyodbc.connect(conn_str)\ncursor = conn.cursor()`,
      example: `pyodbc creates a Python Connection object you can use to run queries.`
    },
    {
      id: "odbc-dm",
      index: 3,
      title: "ODBC Driver Manager",
      subtitle: "Finds and loads the right database driver",
      layer: "Step 3 · Built into Your OS",
      role: "Your computer may have drivers for several databases (SQL Server, PostgreSQL, MySQL). The ODBC Driver Manager reads the DRIVER={...} name, finds that exact driver on your system, and loads it.",
      specs: {
        "Takes in": "DRIVER={ODBC Driver 18 for SQL Server}",
        "Sends out": "Routes your request to the matching driver",
        "Talks to": "SQL Server ODBC Driver (Step 4)"
      },
      syntax: `DRIVER={ODBC Driver 18 for SQL Server};`,
      example: `Driver Manager finds the Microsoft SQL Server driver installed on your machine.`
    },
    {
      id: "sql-driver",
      index: 4,
      title: "SQL Server ODBC Driver",
      subtitle: "Translates requests and encrypts network traffic",
      layer: "Step 4 · Database Translator",
      role: "This Microsoft driver knows how SQL Server speaks. It opens a secure, encrypted connection over the network (port 1433) and converts your login and SQL query into SQL Server's network language.",
      specs: {
        "Takes in": "Server address, credentials, SQL text",
        "Sends out": "Encrypted network packets to SQL Server",
        "Talks to": "MS SQL Server (Step 5)"
      },
      syntax: `SERVER=YOUR_SERVER,1433;Encrypt=yes;`,
      example: `Connects over port 1433 with encryption turned on and sends your login.`
    },
    {
      id: "sql-server",
      index: 5,
      title: "MS SQL Server",
      subtitle: "Checks your login and opens a database session",
      layer: "Step 5 · Database Server",
      role: "SQL Server receives your connection request, checks your username and password, verifies you are allowed to open the database, and starts a live session for your Python script.",
      specs: {
        "Takes in": "Encrypted login and database name",
        "Sends out": "Session confirmation (or access error)",
        "Talks to": "Database & Tables (Step 6)"
      },
      syntax: `DATABASE=YOUR_DATABASE;UID=YOUR_USERNAME;PWD=...`,
      example: `Login approved. SQL Server opens session #64 for your script.`
    },
    {
      id: "db-tables",
      index: 6,
      title: "Database & Tables",
      subtitle: "Locates the table and checks permissions",
      layer: "Step 6 · Stored Data",
      role: "SQL Server opens the database you asked for (YOUR_DATABASE), finds the exact table (corp_card.fuel_card_transaction), and checks that your account has permission to read it.",
      specs: {
        "Takes in": "Table name and permission check",
        "Sends out": "Table rows ready to be filtered",
        "Talks to": "SQL Execution (Step 7)"
      },
      syntax: `FROM corp_card.fuel_card_transaction`,
      example: `Found table corp_card.fuel_card_transaction and confirmed read access.`
    },
    {
      id: "sql-exec",
      index: 7,
      title: "SQL Execution",
      subtitle: "Finds, filters, and sorts the matching rows",
      layer: "Step 7 · Query Engine",
      role: "SQL Server reads your SELECT query, chooses the fastest way to look up the data, sorts by newest timestamp first, and picks only the top 10 rows you asked for.",
      specs: {
        "Takes in": "SELECT TOP 10 ... ORDER BY tx_timestamp DESC",
        "Sends out": "The 10 matching rows and column names",
        "Talks to": "Returned Data (Step 8)"
      },
      syntax: `SELECT TOP 10 transaction_id, merchant_name, gallons, total_amount\nFROM corp_card.fuel_card_transaction\nORDER BY tx_timestamp DESC;`,
      example: `Query finished in 9 ms and produced 10 rows.`
    },
    {
      id: "returned-data",
      index: 8,
      title: "Returned Data",
      subtitle: "Streams rows safely back across the network",
      layer: "Step 8 · Response Stream",
      role: "SQL Server sends the column names (and types like numbers, text, and dates) followed by the 10 rows back over the encrypted connection. The ODBC Driver unpacks them so Python can read them.",
      specs: {
        "Takes in": "Query results from SQL Server",
        "Sends out": "Unpacked rows and column info",
        "Talks to": "Python Cursor (Step 9)"
      },
      syntax: `7 columns + 10 rows sent back over the encrypted connection`,
      example: `10 rows received and unpacked cleanly for Python.`
    },
    {
      id: "python-cursor",
      index: 9,
      title: "Python Cursor",
      subtitle: "Collects the rows inside Python",
      layer: "Step 9 · Row Reader",
      role: "Inside Python, Pandas uses a pyodbc cursor to read the column names and fetch every row one by one, turning database values into normal Python numbers, strings, and dates.",
      specs: {
        "Takes in": "Unpacked rows from the ODBC driver",
        "Sends out": "Python rows and column headers",
        "Talks to": "Pandas DataFrame (Step 10)"
      },
      syntax: `cursor = conn.cursor()\ncursor.execute(query)\nrows = cursor.fetchall()`,
      example: `Fetched 10 rows and 7 column names into Python.`
    },
    {
      id: "pandas-df",
      index: 10,
      title: "Pandas DataFrame",
      subtitle: "Turns rows into an easy-to-analyze table in memory",
      layer: "Step 10 · Data Analysis Table",
      role: "pd.read_sql(query, conn) arranges the fetched rows into clean columns inside a Pandas DataFrame in your computer's memory. Once loaded, you can close the database connection and analyze data locally.",
      specs: {
        "Takes in": "Rows and column names from the cursor",
        "Sends out": "Ready-to-use DataFrame (df)",
        "Talks to": "Your Python App (Step 1)"
      },
      syntax: `df = pd.read_sql(query, conn)\nconn.close()\nprint(df.head())`,
      example: `DataFrame created: 10 rows x 7 columns, ready in memory.`
    }
  ];

  /* ------------------------------------------------------------------------
     2. 10-Step Tour Definitions (Exact Reference Titles + Plain English)
     ------------------------------------------------------------------------ */
  const TOUR_STEPS = [
    {
      step: 1,
      shortTitle: "Start the script",
      title: "1. Start the script",
      protocol: "Inside your Python script",
      flow: "outbound",
      nodes: ["python-app"],
      edges: [],
      inspectNode: "python-app",
      sessionText: "Starting script · Browser Demo",
      sessionState: "outbound",
      desc: "Your Python program starts running and gathers the database server address, database name, and login credentials.",
      payload: `Server: YOUR_SERVER | Database: YOUR_DATABASE | User: YOUR_USERNAME`
    },
    {
      step: 2,
      shortTitle: "Import the libraries",
      title: "2. Import the libraries",
      protocol: "Python App → pyodbc",
      flow: "outbound",
      nodes: ["python-app", "pyodbc"],
      edges: ["edge-1-2"],
      inspectNode: "pyodbc",
      sessionText: "Loading pyodbc · Browser Demo",
      sessionState: "outbound",
      desc: "Python loads pyodbc (to handle database connections) and pandas (to turn query results into a DataFrame table).",
      payload: `import pyodbc\nimport pandas as pd`
    },
    {
      step: 3,
      shortTitle: "Find the right driver",
      title: "3. Find the right driver",
      protocol: "pyodbc → ODBC Driver Manager → SQL Server ODBC Driver",
      flow: "outbound",
      nodes: ["pyodbc", "odbc-dm", "sql-driver"],
      edges: ["edge-2-3", "edge-3-4"],
      inspectNode: "odbc-dm",
      sessionText: "Finding SQL Driver · Browser Demo",
      sessionState: "outbound",
      desc: "The ODBC Driver Manager reads DRIVER={ODBC Driver 18 for SQL Server} from your connection string, locates that driver on your computer, and loads it.",
      payload: `Looked up: "ODBC Driver 18 for SQL Server" -> Driver loaded and ready.`
    },
    {
      step: 4,
      shortTitle: "Connect and log in",
      title: "4. Connect and log in",
      protocol: "SQL Server ODBC Driver → MS SQL Server",
      flow: "outbound",
      nodes: ["sql-driver", "sql-server"],
      edges: ["edge-4-5"],
      inspectNode: "sql-driver",
      sessionText: "Logging into SQL Server · Browser Demo",
      sessionState: "outbound",
      desc: "The SQL Server ODBC Driver reaches out to your server on port 1433, sets up an encrypted connection, and sends your username, password, and target database.",
      payload: `Connecting to YOUR_SERVER on port 1433 (encrypted) -> Sending login...`
    },
    {
      step: 5,
      shortTitle: "Session created",
      title: "5. Session created",
      protocol: "MS SQL Server → Python App",
      flow: "inbound",
      nodes: ["sql-server", "pyodbc", "python-app"],
      edges: ["edge-4-5", "edge-2-3", "edge-1-2"],
      inspectNode: "sql-server",
      sessionText: "Connected (Session #64) · Browser Demo",
      sessionState: "active",
      desc: "SQL Server verifies your login, opens a live session for you, and sends back confirmation. pyodbc wraps this live session into your conn variable.",
      payload: `conn = pyodbc.connect(conn_str) -> Live session #64 is open!`
    },
    {
      step: 6,
      shortTitle: "Send the query",
      title: "6. Send the query",
      protocol: "Python App → SQL Server → Database & Tables → SQL Execution",
      flow: "outbound",
      nodes: ["python-app", "pyodbc", "odbc-dm", "sql-driver", "sql-server", "db-tables", "sql-exec"],
      edges: ["edge-1-2", "edge-2-3", "edge-3-4", "edge-4-5", "edge-5-6", "edge-6-7"],
      inspectNode: "sql-exec",
      sessionText: "Running SQL Query · Browser Demo",
      sessionState: "outbound",
      desc: "Your SQL SELECT query travels down through pyodbc and the driver to SQL Server. SQL Server opens the fuel card table, sorts by newest date, and collects the top 10 rows.",
      payload: `SELECT TOP 10 transaction_id, merchant_name, gallons, total_amount, tx_timestamp\nFROM corp_card.fuel_card_transaction ORDER BY tx_timestamp DESC;`
    },
    {
      step: 7,
      shortTitle: "Rows stream back",
      title: "7. Rows stream back",
      protocol: "SQL Execution → Returned Data → Python Cursor",
      flow: "inbound",
      nodes: ["sql-exec", "returned-data", "python-cursor"],
      edges: ["edge-7-8", "edge-8-9"],
      inspectNode: "returned-data",
      sessionText: "Receiving 10 Rows · Browser Demo",
      sessionState: "active",
      desc: "SQL Server sends the column names and 10 rows back across the encrypted network. The ODBC driver unpacks them so the Python cursor can read each row.",
      payload: `Received 7 column headers and 10 rows from SQL Server.`
    },
    {
      step: 8,
      shortTitle: "Build the DataFrame",
      title: "8. Build the DataFrame",
      protocol: "Python Cursor → Pandas DataFrame",
      flow: "inbound",
      nodes: ["python-cursor", "pandas-df"],
      edges: ["edge-9-10"],
      inspectNode: "pandas-df",
      sessionText: "Building DataFrame · Browser Demo",
      sessionState: "active",
      desc: "pd.read_sql(query, conn) collects all rows from the cursor and organizes them into a clean, column-based Pandas DataFrame (df) in your computer's memory.",
      payload: `df = pd.read_sql(query, conn)\nBuilt DataFrame with 10 rows and 7 columns.`
    },
    {
      step: 9,
      shortTitle: "Close the connection",
      title: "9. Close the connection",
      protocol: "Python App → SQL Server (Disconnect)",
      flow: "outbound",
      nodes: ["python-app", "pyodbc", "sql-server"],
      edges: ["edge-1-2", "edge-4-5"],
      inspectNode: "pyodbc",
      sessionText: "Connection Closed · Browser Demo",
      sessionState: "idle",
      desc: "Now that all data is safely inside Python, conn.close() politely tells SQL Server you are finished so the database frees up your session.",
      payload: `conn.close() -> Session #64 closed cleanly.`
    },
    {
      step: 10,
      shortTitle: "Work with the data locally",
      title: "10. Work with the data locally",
      protocol: "Pandas DataFrame → Your Python Script (No database needed)",
      flow: "inbound",
      nodes: ["pandas-df", "python-app"],
      edges: ["edge-10-1"],
      inspectNode: "pandas-df",
      sessionText: "Closed · Data Ready in Python",
      sessionState: "idle",
      desc: "With the connection closed, your table lives completely in Python memory. Commands like df.head() and df.info() run instantly without contacting SQL Server again.",
      payload: `df.shape -> (10, 7)\ndf.head() -> Shows your first 5 rows immediately!`
    }
  ];

  /* ------------------------------------------------------------------------
     3. Connection String Settings (Plain English)
     ------------------------------------------------------------------------ */
  const CONN_TOKENS = [
    {
      token: "DRIVER={ODBC Driver 18 for SQL Server}",
      consumer: "Read by: ODBC Driver Manager (Step 3)",
      nodeId: "odbc-dm",
      detail: "Tells your computer which database driver to use. The Driver Manager checks your installed drivers and loads Microsoft's SQL Server driver."
    },
    {
      token: "SERVER=YOUR_SERVER,1433",
      consumer: "Read by: SQL Server ODBC Driver (Step 4)",
      nodeId: "sql-driver",
      detail: "The network address (and port number 1433) of the SQL Server computer you want to connect to. Notice that ODBC uses a comma before the port number."
    },
    {
      token: "DATABASE=YOUR_DATABASE",
      consumer: "Read by: MS SQL Server (Step 5)",
      nodeId: "sql-server",
      detail: "Tells SQL Server which database to open right after you log in, so your queries look in the right place."
    },
    {
      token: "UID=YOUR_USERNAME",
      consumer: "Read by: MS SQL Server (Step 5)",
      nodeId: "sql-server",
      detail: "Your SQL Server username. (If your company uses Windows sign-in instead, you omit UID and PWD and write Trusted_Connection=yes;)."
    },
    {
      token: "PWD=YOUR_PASSWORD",
      consumer: "Read by: MS SQL Server over Encryption (Step 4–5)",
      nodeId: "sql-driver",
      detail: "Your password, sent safely inside the encrypted connection. In real projects, always load passwords from environment variables instead of typing them directly in code."
    },
    {
      token: "Encrypt=yes",
      consumer: "Read by: SQL Server ODBC Driver (Step 4)",
      nodeId: "sql-driver",
      detail: "Makes sure all logins, queries, and returned rows are scrambled (encrypted) while traveling across the network."
    },
    {
      token: "TrustServerCertificate=yes",
      consumer: "Read by: SQL Server ODBC Driver (Step 4)",
      nodeId: "sql-driver",
      detail: "Allows connecting to internal/dev servers that use self-signed security certificates. In live production systems, set this to no and use a trusted company certificate."
    }
  ];

  /* ------------------------------------------------------------------------
     4. Clickable Line-by-Line Code Explorer (Plain English)
     ------------------------------------------------------------------------ */
  const CODE_LINES = [
    {
      text: "import os",
      layer: "Python Setup",
      title: "Access Environment Variables",
      explain: "Lets your script read passwords and server names from your system environment instead of hardcoding secrets in your Python file.",
      nodes: ["python-app"],
      edges: [],
      flow: "outbound"
    },
    {
      text: "import pyodbc",
      layer: "Python → Bridge",
      title: "Load the pyodbc Bridge",
      explain: "Loads pyodbc so Python can talk to your computer's ODBC Driver Manager.",
      nodes: ["python-app", "pyodbc", "odbc-dm"],
      edges: ["edge-1-2", "edge-2-3"],
      flow: "outbound"
    },
    {
      text: "import pandas as pd",
      layer: "Python → Data Table",
      title: "Load Pandas",
      explain: "Loads the Pandas library so you can store query results in a DataFrame table.",
      nodes: ["python-app", "pandas-df"],
      edges: [],
      flow: "inbound"
    },
    { text: "", isBlank: true },
    { text: "# 1. Put together your connection details", isComment: true },
    {
      text: "conn_str = (",
      layer: "Connection Settings",
      title: "Start Building the Connection String",
      explain: "Creates one text string holding all the settings needed to find the driver, reach the server, and log in.",
      nodes: ["python-app"],
      edges: [],
      flow: "outbound"
    },
    {
      text: '    "DRIVER={ODBC Driver 18 for SQL Server};"',
      layer: "ODBC Driver Manager",
      title: "Pick the Database Driver",
      explain: "Tells the ODBC Driver Manager to load Microsoft's SQL Server driver installed on your computer.",
      nodes: ["odbc-dm", "sql-driver"],
      edges: ["edge-3-4"],
      flow: "outbound"
    },
    {
      text: '    "SERVER=YOUR_SERVER,1433;"',
      layer: "Network Address",
      title: "Choose the Server and Port",
      explain: "Tells the driver which database server to reach and to connect on port 1433.",
      nodes: ["sql-driver", "sql-server"],
      edges: ["edge-4-5"],
      flow: "outbound"
    },
    {
      text: '    "DATABASE=YOUR_DATABASE;"',
      layer: "Database Selection",
      title: "Choose Which Database to Open",
      explain: "Tells SQL Server which database inside the server holds your tables.",
      nodes: ["sql-server", "db-tables"],
      edges: ["edge-5-6"],
      flow: "outbound"
    },
    {
      text: '    "UID=YOUR_USERNAME;"',
      layer: "Login Details",
      title: "Provide Your Username",
      explain: "Sends your database login name during the encrypted sign-in step.",
      nodes: ["sql-server"],
      edges: ["edge-4-5"],
      flow: "outbound"
    },
    {
      text: '    "PWD=YOUR_PASSWORD;"',
      layer: "Login Details",
      title: "Provide Your Password",
      explain: "Sends your password safely inside the encrypted tunnel. In real apps, read this from os.environ.",
      nodes: ["sql-driver", "sql-server"],
      edges: ["edge-4-5"],
      flow: "outbound"
    },
    {
      text: '    "Encrypt=yes;TrustServerCertificate=yes;"',
      layer: "Security Settings",
      title: "Turn On Encryption",
      explain: "Ensures data is encrypted in transit and accepts local development certificates.",
      nodes: ["sql-driver", "sql-server"],
      edges: ["edge-4-5"],
      flow: "outbound"
    },
    {
      text: ")",
      layer: "Connection Settings",
      title: "Connection String Complete",
      explain: "Your settings string is now ready to pass to pyodbc.connect().",
      nodes: ["python-app"],
      edges: [],
      flow: "outbound"
    },
    { text: "", isBlank: true },
    { text: "# 2. Open the connection to SQL Server", isComment: true },
    {
      text: "conn = pyodbc.connect(conn_str, timeout=15)",
      layer: "Steps 1 → 5 (Connect)",
      title: "Open a Live Database Session",
      explain: "This is where the connection actually happens: pyodbc calls the Driver Manager, loads the SQL Server driver, connects over port 1433, logs you in, and gives back a live conn object (waiting up to 15 seconds).",
      nodes: ["python-app", "pyodbc", "odbc-dm", "sql-driver", "sql-server"],
      edges: ["edge-1-2", "edge-2-3", "edge-3-4", "edge-4-5"],
      flow: "outbound"
    },
    { text: "", isBlank: true },
    { text: "# 3. Write the SQL query you want to run", isComment: true },
    {
      text: 'query = """',
      layer: "Preparing SQL",
      title: "Start the SQL Query Text",
      explain: "Stores your SQL question as plain text in Python before sending it to SQL Server.",
      nodes: ["python-app"],
      edges: [],
      flow: "outbound"
    },
    {
      text: "SELECT TOP 10",
      layer: "Query Rule",
      title: "Limit Results to 10 Rows",
      explain: "Asks SQL Server to return only the first 10 matching rows so the transfer is fast.",
      nodes: ["sql-exec"],
      edges: ["edge-6-7"],
      flow: "outbound"
    },
    {
      text: "    transaction_id, card_number_masked, merchant_name,",
      layer: "Choosing Columns",
      title: "Pick Specific Columns",
      explain: "Asks only for the columns you actually need instead of pulling every column in the table.",
      nodes: ["db-tables", "sql-exec"],
      edges: ["edge-6-7"],
      flow: "outbound"
    },
    {
      text: "    fuel_grade, gallons, total_amount, tx_timestamp",
      layer: "Choosing Columns",
      title: "Include Numbers and Dates",
      explain: "Includes fuel amounts, dollar totals, and timestamps so Pandas can format them automatically.",
      nodes: ["sql-exec", "returned-data"],
      edges: ["edge-7-8"],
      flow: "inbound"
    },
    {
      text: "FROM corp_card.fuel_card_transaction",
      layer: "Target Table",
      title: "Point to the Table",
      explain: "Tells SQL Server which schema and table to read from.",
      nodes: ["db-tables"],
      edges: ["edge-5-6"],
      flow: "outbound"
    },
    {
      text: "ORDER BY tx_timestamp DESC;",
      layer: "Sorting",
      title: "Sort Newest Transactions First",
      explain: "Sorts the table from newest to oldest before picking the top 10 rows.",
      nodes: ["sql-exec"],
      edges: ["edge-6-7"],
      flow: "outbound"
    },
    {
      text: '"""',
      layer: "Preparing SQL",
      title: "SQL Query Ready",
      explain: "Your SQL text is ready to send to the database.",
      nodes: ["python-app"],
      edges: [],
      flow: "outbound"
    },
    { text: "", isBlank: true },
    { text: "# 4. Run the query and load results into a DataFrame", isComment: true },
    {
      text: "df = pd.read_sql(query, conn)",
      layer: "Steps 6 → 10 (Query & Load)",
      title: "Send Query, Stream Rows & Build DataFrame",
      explain: "Sends your SQL query through the driver to SQL Server, waits for the 10 rows to stream back through the Python cursor, and builds a ready-to-use Pandas DataFrame called df.",
      nodes: ["pyodbc", "sql-driver", "sql-server", "db-tables", "sql-exec", "returned-data", "python-cursor", "pandas-df"],
      edges: ["edge-4-5", "edge-5-6", "edge-6-7", "edge-7-8", "edge-8-9", "edge-9-10"],
      flow: "inbound"
    },
    { text: "", isBlank: true },
    { text: "# 5. Close the database connection", isComment: true },
    {
      text: "conn.close()",
      layer: "Clean Disconnect",
      title: "Close the Database Session",
      explain: "Tells SQL Server you are done so it frees up memory and connection slots. Your DataFrame (df) stays safely in Python.",
      nodes: ["python-app", "pyodbc", "sql-server"],
      edges: ["edge-1-2", "edge-4-5"],
      flow: "outbound"
    },
    { text: "", isBlank: true },
    { text: "# 6. Inspect your DataFrame locally in Python", isComment: true },
    {
      text: "print(df.shape)",
      layer: "Local Analysis",
      title: "Check Rows and Columns Count",
      explain: "Prints (10, 7) from Python memory without touching the database.",
      nodes: ["pandas-df", "python-app"],
      edges: ["edge-10-1"],
      flow: "inbound"
    },
    {
      text: "print(df.head(5))",
      layer: "Local Analysis",
      title: "Preview the First 5 Rows",
      explain: "Displays the top 5 rows from your local DataFrame.",
      nodes: ["pandas-df", "python-app"],
      edges: ["edge-10-1"],
      flow: "inbound"
    },
    {
      text: "df.info()",
      layer: "Local Analysis",
      title: "Check Column Types",
      explain: "Shows each column name, how many values are filled, and its data type (number, text, or date).",
      nodes: ["pandas-df"],
      edges: ["edge-10-1"],
      flow: "inbound"
    }
  ];

  /* ------------------------------------------------------------------------
     5. Sample Fuel Card Transaction Data for 3-Step Demo
     ------------------------------------------------------------------------ */
  const SIM_ROWS = [
    { transaction_id: 904812, card_number_masked: "****-4821", merchant_name: "Pilot Travel Center #412", fuel_grade: "Ultra Low Sulfur Diesel", gallons: 118.4, total_amount: 460.58, tx_timestamp: "2026-12-11 21:44:10" },
    { transaction_id: 904811, card_number_masked: "****-1190", merchant_name: "Love's Country Store #284", fuel_grade: "Diesel #2", gallons: 94.2, total_amount: 364.55, tx_timestamp: "2026-12-11 21:18:03" },
    { transaction_id: 904810, card_number_masked: "****-7734", merchant_name: "Shell Fleet Hub #89", fuel_grade: "Regular Unleaded", gallons: 21.6, total_amount: 68.90, tx_timestamp: "2026-12-11 20:52:47" },
    { transaction_id: 904809, card_number_masked: "****-3308", merchant_name: "TA Petro Stopping #105", fuel_grade: "DEF + Diesel", gallons: 142.0, total_amount: 556.64, tx_timestamp: "2026-12-11 20:11:29" },
    { transaction_id: 904808, card_number_masked: "****-6042", merchant_name: "Chevron Commercial #19", fuel_grade: "Diesel #2", gallons: 76.8, total_amount: 298.75, tx_timestamp: "2026-12-11 19:49:15" },
    { transaction_id: 904807, card_number_masked: "****-9915", merchant_name: "Speedway Fleet #611", fuel_grade: "Midgrade 89", gallons: 18.9, total_amount: 64.26, tx_timestamp: "2026-12-11 19:05:40" },
    { transaction_id: 904806, card_number_masked: "****-4821", merchant_name: "Flying J #520", fuel_grade: "Ultra Low Sulfur Diesel", gallons: 105.5, total_amount: 409.34, tx_timestamp: "2026-12-11 18:22:51" },
    { transaction_id: 904805, card_number_masked: "****-2501", merchant_name: "BP Fleet Express #74", fuel_grade: "Regular Unleaded", gallons: 24.3, total_amount: 76.54, tx_timestamp: "2026-12-11 17:58:12" },
    { transaction_id: 904804, card_number_masked: "****-8117", merchant_name: "Circle K Pro #302", fuel_grade: "Diesel #2", gallons: 61.1, total_amount: 235.85, tx_timestamp: "2026-12-11 17:19:04" },
    { transaction_id: 904803, card_number_masked: "****-1190", merchant_name: "Love's Country Store #119", fuel_grade: "Diesel #2", gallons: 88.0, total_amount: 341.44, tx_timestamp: "2026-12-11 16:40:33" }
  ];

  /* ------------------------------------------------------------------------
     6. Application State
     ------------------------------------------------------------------------ */
  const state = {
    selectedNodeId: "python-app",
    activeTab: "connstr",
    activeTopic: "overview",
    tourStep: 0,
    isPlaying: false,
    isPaused: false,
    speed: 1,
    timerId: null,
    pulseRafId: null,
    selectedTokenIdx: 0,
    selectedLineIdx: 15,
    simStage: 0
  };

  /* ------------------------------------------------------------------------
     7. DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    topicNav: document.getElementById("topic-nav"),
    topbarRunBtn: document.getElementById("topbar-run-btn"),
    topbarLinks: Array.from(document.querySelectorAll(".topbar-link")),
    wsTabs: document.getElementById("workspace-tabs"),
    svgNodes: Array.from(document.querySelectorAll(".svg-node")),
    svgEdges: Array.from(document.querySelectorAll(".edge-group")),
    pulseDot: document.getElementById("svg-pulse-dot"),
    clearDiagramBtn: document.getElementById("clear-diagram-btn"),
    sessionIndicator: document.getElementById("session-indicator"),
    sessionStatusText: document.getElementById("session-status-text"),

    // Tour controls
    btnStart: document.getElementById("btn-start"),
    btnPause: document.getElementById("btn-pause"),
    btnResume: document.getElementById("btn-resume"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnReset: document.getElementById("btn-reset"),
    speedSelect: document.getElementById("speed-select"),
    stepTrack: document.getElementById("step-track"),
    stepBadge: document.getElementById("step-badge"),
    stepCounterPill: document.getElementById("step-counter-pill"),
    stepProtocol: document.getElementById("step-protocol"),
    stepTitle: document.getElementById("step-title"),
    stepDesc: document.getElementById("step-desc"),
    stepPayload: document.getElementById("step-payload"),

    // Connection string
    connstrTokens: document.getElementById("connstr-tokens"),
    connstrInspector: document.getElementById("connstr-inspector"),

    // Code explorer
    codeLines: document.getElementById("code-lines"),
    copyCodeBtn: document.getElementById("copy-code-btn"),
    codeExplainLayer: document.getElementById("code-explain-layer"),
    codeExplainTitle: document.getElementById("code-explain-title"),
    codeExplainBody: document.getElementById("code-explain-body"),
    codeExplainNodes: document.getElementById("code-explain-nodes"),

    // Simulator
    simStage1: document.getElementById("sim-stage-1"),
    simStage2: document.getElementById("sim-stage-2"),
    simStage3: document.getElementById("sim-stage-3"),
    simResetBtn: document.getElementById("sim-reset-btn"),
    simOutputArea: document.getElementById("sim-output-area"),

    // Right Inspector
    inspectorIndex: document.getElementById("inspector-index"),
    inspectorPrev: document.getElementById("inspector-prev"),
    inspectorNext: document.getElementById("inspector-next"),
    inspLayerPill: document.getElementById("insp-layer-pill"),
    inspTitle: document.getElementById("insp-title"),
    inspSubtitle: document.getElementById("insp-subtitle"),
    inspRole: document.getElementById("insp-role"),
    inspSpecs: document.getElementById("insp-specs"),
    inspSyntax: document.getElementById("insp-syntax"),
    inspExample: document.getElementById("insp-example")
  };

  /* ------------------------------------------------------------------------
     8. Diagram Highlighting & Animated Pulse
     ------------------------------------------------------------------------ */
  function clearDiagramVisuals() {
    dom.svgNodes.forEach((n) => {
      n.classList.remove("is-selected", "is-outbound", "is-inbound");
    });
    dom.svgEdges.forEach((e) => {
      e.classList.remove("active-outbound", "active-inbound");
    });
    stopPulseAnimation();
  }

  function highlightArchitecture({
    selectedNode = null,
    activeNodes = [],
    activeEdges = [],
    flow = "outbound"
  }) {
    clearDiagramVisuals();

    const nodeClass = flow === "inbound" ? "is-inbound" : "is-outbound";
    activeNodes.forEach((id) => {
      const el = document.querySelector(`.svg-node[data-node-id="${id}"]`);
      if (el) el.classList.add(nodeClass);
    });

    const edgeClass = flow === "inbound" ? "active-inbound" : "active-outbound";
    activeEdges.forEach((edgeId) => {
      const el = document.getElementById(edgeId);
      if (el) el.classList.add(edgeClass);
    });

    if (selectedNode) {
      const el = document.querySelector(`.svg-node[data-node-id="${selectedNode}"]`);
      if (el) el.classList.add("is-selected");
    }

    if (activeEdges.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animatePulseAlongEdges(activeEdges, flow);
    }
  }

  function stopPulseAnimation() {
    if (state.pulseRafId) {
      cancelAnimationFrame(state.pulseRafId);
      state.pulseRafId = null;
    }
    dom.pulseDot.classList.add("hidden");
  }

  function animatePulseAlongEdges(edgeIds, flow) {
    const paths = edgeIds
      .map((id) => document.querySelector(`#${id} .edge-base`))
      .filter(Boolean);

    if (paths.length === 0) return;

    dom.pulseDot.classList.remove("hidden", "inbound");
    if (flow === "inbound") dom.pulseDot.classList.add("inbound");

    let start = null;
    const totalDuration = Math.max(700, 1400 / state.speed);

    function frame(ts) {
      if (!start) start = ts;
      const elapsed = (ts - start) % totalDuration;
      const progress = elapsed / totalDuration;
      const pathIdx = Math.min(paths.length - 1, Math.floor(progress * paths.length));
      const localProgress = (progress * paths.length) % 1;
      const path = paths[pathIdx];
      const len = path.getTotalLength();
      const pt = path.getPointAtLength(len * localProgress);

      dom.pulseDot.setAttribute("cx", pt.x.toFixed(1));
      dom.pulseDot.setAttribute("cy", pt.y.toFixed(1));
      state.pulseRafId = requestAnimationFrame(frame);
    }

    state.pulseRafId = requestAnimationFrame(frame);
  }

  function setSessionStatus(text, mode = "idle") {
    const glyphMap = {
      idle: "○",
      outbound: "▶",
      active: "●"
    };
    dom.sessionStatusText.textContent = text;
    dom.sessionIndicator.textContent = glyphMap[mode] || "○";
    dom.sessionIndicator.className = `status-glyph ${mode}`;
  }

  /* ------------------------------------------------------------------------
     9. Right Sidebar: Step Details Inspector
     ------------------------------------------------------------------------ */
  function inspectNode(nodeId, updateDiagramSelection = true) {
    const node = NODES.find((n) => n.id === nodeId) || NODES[0];
    state.selectedNodeId = node.id;

    dom.inspectorIndex.textContent = `Box ${node.index} of 10`;
    dom.inspLayerPill.textContent = node.layer;
    dom.inspTitle.textContent = node.title;
    dom.inspSubtitle.textContent = node.subtitle;
    dom.inspRole.textContent = node.role;

    dom.inspSpecs.innerHTML = Object.entries(node.specs)
      .map(([k, v]) => `<dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd>`)
      .join("");

    dom.inspSyntax.textContent = node.syntax;
    dom.inspExample.textContent = node.example;

    if (updateDiagramSelection) {
      dom.svgNodes.forEach((el) => {
        el.classList.toggle("is-selected", el.dataset.nodeId === node.id);
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Navigation & Workspace Tab Switching
     ------------------------------------------------------------------------ */
  function switchTab(tabId) {
    state.activeTab = tabId;
    dom.wsTabs.querySelectorAll(".ws-tab").forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".ws-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${tabId}`);
    });
  }

  function handleTopicSelection(topic) {
    state.activeTopic = topic;
    dom.topicNav.querySelectorAll(".topic-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.topic === topic);
    });

    if (topic === "overview") {
      document.getElementById("arch-diagram-section").scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (topic === "tour") {
      document.getElementById("tour-section").scrollIntoView({ behavior: "smooth", block: "nearest" });
      if (state.tourStep === 0) applyTourStep(1);
    } else if (topic === "connstr") {
      switchTab("connstr");
      renderConnToken(state.selectedTokenIdx);
      document.getElementById("workspace-section").scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (topic === "code") {
      switchTab("code");
      selectCodeLine(state.selectedLineIdx);
      document.getElementById("workspace-section").scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (topic === "demo") {
      switchTab("demo");
      document.getElementById("workspace-section").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /* ------------------------------------------------------------------------
     11. Take the Tour (10-Step Player)
     ------------------------------------------------------------------------ */
  function renderTourCards() {
    dom.stepTrack.innerHTML = TOUR_STEPS.map((s) => `
      <button class="step-card-btn" data-step="${s.step}" type="button" role="tab" aria-selected="false">
        <span class="step-card-num">${s.step}.</span>
        <span>${escapeHtml(s.shortTitle)}</span>
      </button>
    `).join("");

    dom.stepTrack.querySelectorAll(".step-card-btn").forEach((cardBtn) => {
      cardBtn.addEventListener("click", () => {
        pausePlayback();
        applyTourStep(Number(cardBtn.dataset.step));
      });
    });
  }

  function applyTourStep(stepNum) {
    const stepObj = TOUR_STEPS[stepNum - 1];
    if (!stepObj) return;

    state.tourStep = stepNum;

    dom.stepTrack.querySelectorAll(".step-card-btn").forEach((cardBtn) => {
      const s = Number(cardBtn.dataset.step);
      const isActive = s === stepNum;
      cardBtn.classList.toggle("active", isActive);
      cardBtn.classList.toggle("inbound-step", isActive && stepObj.flow === "inbound");
      cardBtn.classList.toggle("done", s < stepNum);
      cardBtn.setAttribute("aria-selected", String(isActive));
    });

    dom.stepBadge.textContent = `Step ${stepNum} of 10`;
    dom.stepCounterPill.textContent = `Step ${stepNum} of 10`;
    dom.stepProtocol.textContent = stepObj.protocol;
    dom.stepTitle.textContent = stepObj.title;
    dom.stepDesc.textContent = stepObj.desc;
    dom.stepPayload.querySelector("code").textContent = stepObj.payload;

    highlightArchitecture({
      selectedNode: stepObj.inspectNode,
      activeNodes: stepObj.nodes,
      activeEdges: stepObj.edges,
      flow: stepObj.flow
    });
    inspectNode(stepObj.inspectNode, false);
    setSessionStatus(stepObj.sessionText, stepObj.sessionState);
    updatePlayerButtons();
  }

  function updatePlayerButtons() {
    const playingActive = state.isPlaying && !state.isPaused;
    dom.btnStart.hidden = playingActive || state.isPaused;
    dom.btnPause.hidden = !playingActive;
    dom.btnResume.hidden = !state.isPaused;
    dom.btnPrev.disabled = state.tourStep <= 1;
    dom.btnNext.disabled = state.tourStep >= TOUR_STEPS.length;
  }

  function scheduleNextStep() {
    clearTimeout(state.timerId);
    if (!state.isPlaying || state.isPaused) return;

    const delayMs = 2000 / state.speed;
    state.timerId = setTimeout(() => {
      if (state.tourStep < TOUR_STEPS.length) {
        applyTourStep(state.tourStep + 1);
        scheduleNextStep();
      } else {
        state.isPlaying = false;
        state.isPaused = false;
        updatePlayerButtons();
      }
    }, delayMs);
  }

  function startPlayback() {
    clearTimeout(state.timerId);
    state.isPlaying = true;
    state.isPaused = false;
    if (state.tourStep === 0 || state.tourStep >= TOUR_STEPS.length) {
      applyTourStep(1);
    } else {
      applyTourStep(state.tourStep);
    }
    updatePlayerButtons();
    scheduleNextStep();
  }

  function pausePlayback() {
    clearTimeout(state.timerId);
    if (state.isPlaying) {
      state.isPaused = true;
    }
    updatePlayerButtons();
  }

  function resumePlayback() {
    if (!state.isPaused) return;
    state.isPaused = false;
    state.isPlaying = true;
    updatePlayerButtons();
    scheduleNextStep();
  }

  function resetTour() {
    clearTimeout(state.timerId);
    state.isPlaying = false;
    state.isPaused = false;
    state.tourStep = 0;

    dom.stepTrack.querySelectorAll(".step-card-btn").forEach((p) => {
      p.classList.remove("active", "done", "inbound-step");
      p.setAttribute("aria-selected", "false");
    });

    dom.stepBadge.textContent = "Ready · 10 steps";
    dom.stepCounterPill.textContent = "Step 1 of 10";
    dom.stepProtocol.textContent = "Click Play tour or any step card above";
    dom.stepTitle.textContent = "Ready to start the tour";
    dom.stepDesc.innerHTML =
      "Click <strong>Play tour</strong> to watch each step light up from starting your Python script, logging into SQL Server, running a query, loading rows into Pandas, and closing the connection cleanly.";
    dom.stepPayload.querySelector("code").textContent =
      "Select a step above or press Play tour to see what happens at each stage.";

    clearDiagramVisuals();
    inspectNode("python-app", true);
    setSessionStatus("Ready · Browser Demo", "idle");
    updatePlayerButtons();
  }

  /* ------------------------------------------------------------------------
     12. Connection String Token Inspector
     ------------------------------------------------------------------------ */
  function initConnStringExplorer() {
    dom.connstrTokens.innerHTML = CONN_TOKENS.map((item, idx) => `
      <button class="token-chip ${idx === 0 ? "active" : ""}" data-token-idx="${idx}" type="button">
        ${escapeHtml(item.token)}
      </button>
    `).join("");

    dom.connstrTokens.querySelectorAll(".token-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderConnToken(Number(btn.dataset.tokenIdx));
      });
    });

    renderConnToken(0, false);
  }

  function renderConnToken(idx, triggerDiagram = true) {
    state.selectedTokenIdx = idx;
    const item = CONN_TOKENS[idx];
    if (!item) return;

    dom.connstrTokens.querySelectorAll(".token-chip").forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
    });

    dom.connstrInspector.innerHTML = `
      <h4>
        <code>${escapeHtml(item.token)}</code>
        <span class="connstr-consumer">${escapeHtml(item.consumer)}</span>
      </h4>
      <p>${escapeHtml(item.detail)}</p>
    `;

    if (triggerDiagram) {
      pausePlayback();
      highlightArchitecture({
        selectedNode: item.nodeId,
        activeNodes: [item.nodeId],
        activeEdges: [],
        flow: "outbound"
      });
      inspectNode(item.nodeId, false);
    }
  }

  /* ------------------------------------------------------------------------
     13. Clickable Line-by-Line Code Explorer
     ------------------------------------------------------------------------ */
  function initCodeExplorer() {
    dom.codeLines.innerHTML = CODE_LINES.map((line, idx) => {
      const isInteractive = !line.isBlank && !line.isComment;
      return `
        <div class="code-line ${isInteractive ? "interactive" : ""} ${idx === state.selectedLineIdx ? "active" : ""}"
             data-line-idx="${idx}"
             ${isInteractive ? 'role="option" tabindex="0"' : ""}>
          <span class="line-num">${idx + 1}</span>
          <span class="line-text ${line.isComment ? "is-comment" : ""}">${escapeHtml(line.text || " ")}</span>
        </div>
      `;
    }).join("");

    dom.codeLines.querySelectorAll(".code-line.interactive").forEach((el) => {
      const handler = () => selectCodeLine(Number(el.dataset.lineIdx));
      el.addEventListener("click", handler);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    });

    selectCodeLine(state.selectedLineIdx, false);
  }

  function selectCodeLine(idx, triggerDiagram = true) {
    const line = CODE_LINES[idx];
    if (!line || line.isBlank || line.isComment) return;

    state.selectedLineIdx = idx;
    dom.codeLines.querySelectorAll(".code-line").forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.lineIdx) === idx);
    });

    dom.codeExplainLayer.textContent = `Line ${idx + 1} · ${line.layer}`;
    dom.codeExplainTitle.textContent = line.title;
    dom.codeExplainBody.textContent = line.explain;
    dom.codeExplainNodes.innerHTML = line.nodes
      .map((nodeId) => {
        const nodeObj = NODES.find((n) => n.id === nodeId);
        return `<button type="button" class="node-chip-btn" data-inspect-node="${escapeHtml(nodeId)}">${escapeHtml(nodeObj ? nodeObj.title : nodeId)}</button>`;
      })
      .join("");

    dom.codeExplainNodes.querySelectorAll(".node-chip-btn").forEach((chipBtn) => {
      chipBtn.addEventListener("click", () => {
        inspectNode(chipBtn.dataset.inspectNode, true);
      });
    });

    if (triggerDiagram) {
      pausePlayback();
      highlightArchitecture({
        selectedNode: line.nodes[0],
        activeNodes: line.nodes,
        activeEdges: line.edges,
        flow: line.flow
      });
      inspectNode(line.nodes[0], false);
    }
  }

  function copyScriptToClipboard() {
    const rawCode = CODE_LINES.map((l) => l.text).join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(rawCode).then(() => {
        const prev = dom.copyCodeBtn.textContent;
        dom.copyCodeBtn.textContent = "Copied!";
        setTimeout(() => {
          dom.copyCodeBtn.textContent = prev;
        }, 1500);
      }).catch(() => {
        dom.copyCodeBtn.textContent = "Copy failed";
      });
    }
  }

  /* ------------------------------------------------------------------------
     14. 3-Step Live Demo (Browser Simulation)
     ------------------------------------------------------------------------ */
  function resetSimulator() {
    state.simStage = 0;
    dom.simStage1.disabled = false;
    dom.simStage2.disabled = true;
    dom.simStage3.disabled = true;

    dom.simStage1.className = "sim-stage-btn active-ready";
    dom.simStage2.className = "sim-stage-btn";
    dom.simStage3.className = "sim-stage-btn";

    dom.simOutputArea.innerHTML = `
      <div class="sim-empty-state">
        Click <strong>1. Connect to Database</strong> above to start the 3-step demo.
      </div>
    `;
    clearDiagramVisuals();
    setSessionStatus("Ready · Browser Demo", "idle");
  }

  function runSimStage1() {
    pausePlayback();
    state.simStage = 1;
    dom.simStage1.className = "sim-stage-btn completed";
    dom.simStage2.disabled = false;
    dom.simStage2.className = "sim-stage-btn active-ready";
    dom.simStage3.disabled = true;

    highlightArchitecture({
      selectedNode: "sql-server",
      activeNodes: ["python-app", "pyodbc", "odbc-dm", "sql-driver", "sql-server"],
      activeEdges: ["edge-1-2", "edge-2-3", "edge-3-4", "edge-4-5"],
      flow: "outbound"
    });
    inspectNode("sql-server", false);
    setSessionStatus("Connected (Session #64) · Demo", "active");

    dom.simOutputArea.innerHTML = `
      <div class="sim-log">
        [Stage 1 — Browser Demo]<br/>
        &gt; Calling pyodbc.connect(...) with your connection string<br/>
        &gt; ODBC Driver Manager loaded Microsoft SQL Server Driver 18<br/>
        &gt; Connected securely on port 1433 and verified login<br/>
        &gt; SQL Server opened live session #64 for your script.
      </div>
      <div class="sim-stats-row">
        <div class="sim-stat"><span>Connection</span>Open (Session #64)</div>
        <div class="sim-stat"><span>Security</span>Encrypted (Port 1433)</div>
        <div class="sim-stat"><span>Database</span>YOUR_DATABASE</div>
      </div>
    `;
  }

  function runSimStage2() {
    pausePlayback();
    state.simStage = 2;
    dom.simStage2.className = "sim-stage-btn completed";
    dom.simStage3.disabled = false;
    dom.simStage3.className = "sim-stage-btn active-ready";

    highlightArchitecture({
      selectedNode: "returned-data",
      activeNodes: ["sql-server", "db-tables", "sql-exec", "returned-data", "python-cursor"],
      activeEdges: ["edge-5-6", "edge-6-7", "edge-7-8", "edge-8-9"],
      flow: "inbound"
    });
    inspectNode("returned-data", false);
    setSessionStatus("10 Rows Returned · Demo", "active");

    const rowsHtml = SIM_ROWS.map((r) => `
      <tr>
        <td>${r.transaction_id}</td>
        <td><code>${escapeHtml(r.card_number_masked)}</code></td>
        <td>${escapeHtml(r.merchant_name)}</td>
        <td>${escapeHtml(r.fuel_grade)}</td>
        <td>${r.gallons.toFixed(1)}</td>
        <td>$${r.total_amount.toFixed(2)}</td>
        <td><code>${escapeHtml(r.tx_timestamp)}</code></td>
      </tr>
    `).join("");

    dom.simOutputArea.innerHTML = `
      <div class="sim-log">
        [Stage 2 — Browser Demo]<br/>
        &gt; Sent query: SELECT TOP 10 ... FROM corp_card.fuel_card_transaction ORDER BY tx_timestamp DESC<br/>
        &gt; SQL Server found the 10 newest rows and streamed them back to the Python cursor.
      </div>
      <div class="table-wrap">
        <table class="arch-table">
          <thead>
            <tr>
              <th>transaction_id</th>
              <th>card_number_masked</th>
              <th>merchant_name</th>
              <th>fuel_grade</th>
              <th>gallons</th>
              <th>total_amount</th>
              <th>tx_timestamp</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function runSimStage3() {
    pausePlayback();
    state.simStage = 3;
    dom.simStage3.className = "sim-stage-btn completed";

    highlightArchitecture({
      selectedNode: "pandas-df",
      activeNodes: ["python-cursor", "pandas-df", "python-app"],
      activeEdges: ["edge-8-9", "edge-9-10", "edge-10-1"],
      flow: "inbound"
    });
    inspectNode("pandas-df", false);
    setSessionStatus("Closed · Data in Pandas", "idle");

    dom.simOutputArea.innerHTML = `
      <div class="sim-log">
        [Stage 3 — Browser Demo]<br/>
        &gt; pd.read_sql(query, conn) placed all 10 rows into a Pandas DataFrame (df)<br/>
        &gt; conn.close() closed session #64 on SQL Server<br/>
        &gt; Your data is now ready in Python memory.
      </div>
      <div class="sim-stats-row">
        <div class="sim-stat"><span>df.shape</span>(10, 7)</div>
        <div class="sim-stat"><span>Columns</span>7 columns</div>
        <div class="sim-stat"><span>Total Spend</span>$${SIM_ROWS.reduce((a, b) => a + b.total_amount, 0).toFixed(2)}</div>
        <div class="sim-stat"><span>DB Connection</span>Closed cleanly</div>
      </div>
      <div class="df-info-box">
<pre>&gt;&gt;&gt; df.info()
&lt;class 'pandas.core.frame.DataFrame'&gt;
RangeIndex: 10 entries, 0 to 9
Data columns (total 7 columns):
 #   Column              Non-Null Count  Dtype         
---  ------              --------------  -----         
 0   transaction_id      10 non-null     int64         
 1   card_number_masked  10 non-null     object        
 2   merchant_name       10 non-null     object        
 3   fuel_grade          10 non-null     object        
 4   gallons             10 non-null     float64       
 5   total_amount        10 non-null     float64       
 6   tx_timestamp        10 non-null     datetime64[ns]
dtypes: datetime64[ns](1), float64(2), int64(1), object(3)</pre>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     15. Utility & Event Wiring
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindEvents() {
    // SVG Node click + keyboard
    dom.svgNodes.forEach((nodeEl) => {
      const activate = () => {
        inspectNode(nodeEl.dataset.nodeId, true);
      };
      nodeEl.addEventListener("click", activate);
      nodeEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });

    dom.clearDiagramBtn.addEventListener("click", () => {
      pausePlayback();
      clearDiagramVisuals();
      inspectNode(state.selectedNodeId, true);
      setSessionStatus("Ready · Browser Demo", "idle");
    });

    // Top bar quick action and nav links
    dom.topbarRunBtn.addEventListener("click", () => {
      document.getElementById("tour-section").scrollIntoView({ behavior: "smooth", block: "nearest" });
      state.tourStep = 0;
      startPlayback();
    });

    dom.topbarLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const topic = link.dataset.jumpTopic;
        if (topic) {
          e.preventDefault();
          handleTopicSelection(topic);
        }
      });
    });

    // Left Sidebar topics
    dom.topicNav.querySelectorAll(".topic-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleTopicSelection(btn.dataset.topic));
    });

    // Workspace tabs
    dom.wsTabs.querySelectorAll(".ws-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchTab(tab.dataset.tab));
    });

    // Inspector prev/next
    dom.inspectorPrev.addEventListener("click", () => {
      const idx = NODES.findIndex((n) => n.id === state.selectedNodeId);
      const prevIdx = (idx - 1 + NODES.length) % NODES.length;
      inspectNode(NODES[prevIdx].id, true);
    });

    dom.inspectorNext.addEventListener("click", () => {
      const idx = NODES.findIndex((n) => n.id === state.selectedNodeId);
      const nextIdx = (idx + 1) % NODES.length;
      inspectNode(NODES[nextIdx].id, true);
    });

    // Tour Player controls
    dom.btnStart.addEventListener("click", startPlayback);
    dom.btnPause.addEventListener("click", pausePlayback);
    dom.btnResume.addEventListener("click", resumePlayback);
    dom.btnReset.addEventListener("click", resetTour);

    dom.btnPrev.addEventListener("click", () => {
      pausePlayback();
      if (state.tourStep > 1) {
        applyTourStep(state.tourStep - 1);
      }
    });

    dom.btnNext.addEventListener("click", () => {
      pausePlayback();
      const next = state.tourStep === 0 ? 1 : Math.min(TOUR_STEPS.length, state.tourStep + 1);
      applyTourStep(next);
    });

    dom.speedSelect.addEventListener("change", (e) => {
      state.speed = Number(e.target.value) || 1;
      if (state.isPlaying && !state.isPaused) {
        scheduleNextStep();
      }
    });

    // Copy code button
    dom.copyCodeBtn.addEventListener("click", copyScriptToClipboard);

    // 3-Stage Demo controls
    dom.simStage1.addEventListener("click", runSimStage1);
    dom.simStage2.addEventListener("click", runSimStage2);
    dom.simStage3.addEventListener("click", runSimStage3);
    dom.simResetBtn.addEventListener("click", resetSimulator);
  }

  /* ------------------------------------------------------------------------
     16. Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    renderTourCards();
    initConnStringExplorer();
    initCodeExplorer();
    bindEvents();
    inspectNode("python-app", true);
    updatePlayerButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
