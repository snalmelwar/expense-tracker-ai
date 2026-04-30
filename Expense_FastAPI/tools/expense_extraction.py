from database import get_read_db

def get_expenses_by_query(sql_query: str):
    """
    Executes a read-only SQL query to retrieve expense data from the database.

    This function takes a SQL query string and user_id as input, validates that it does not
    contain potentially destructive operations (such as INSERT, UPDATE, DELETE,
    DROP, ALTER, or TRUNCATE), and then executes the query against the database.
    The results are fetched and returned as a string.

    Parameters:
        sql_query (str): A SQL query string intended to retrieve expense data.

    Returns:
        str: A string representation of the query results if successful,
             or an error message if the query contains disallowed operations.

    Notes:
        - Only SELECT queries (read-only) are allowed.
        - Queries containing modification or schema-altering commands are blocked
          for safety reasons.
        - The function assumes a valid database connection and cursor (mycursor)
          are already initialized.
    """
    print (sql_query)
    not_accessed_words = ["INSERT", "UPDATE", "DELETE", "DROP", "ALTER", "TRUNCATE"]
    if any(word in sql_query.upper() for word in not_accessed_words):
        return "Error: This query is not allowed to execute."
    try:
#         query = sql_query.strip().rstrip(";")
#         if "WHERE" in query.upper():
#             query += f" AND user_id = {user_id}"
#         else:
#             query += f" WHERE user_id = {user_id}"
        mydb = get_read_db()
        mycursor = mydb.cursor()
        mycursor.execute(sql_query)
        myresult = mycursor.fetchall()
        return str(myresult)
    except Exception as e:
        return str(e)