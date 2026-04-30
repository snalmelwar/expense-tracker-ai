from google.adk.agents import Agent
from google.adk.models.google_llm import Gemini
from tools import expense_extraction
import configparser
import os

config = configparser.ConfigParser()
config.read('config.ini')
os.environ["GOOGLE_API_KEY"] = config['source']['api_key']


data_retriever_agent = Agent(
    name="data_retriever_agent",
    model=Gemini(
        model="gemini-2.5-flash",
    ),
    instruction=""" You are a data retriever agent.
Your job is to generate safe SQL SELECT queries based on the user's request
and retrieve data using the tool `get_expenses_by_query`.

Database schema: our_expenses
Table: expense
Columns:
- id (integer)
- Transaction_Name (text)
- Transaction_Date (date)
- Transaction_Amount (numeric)
- Transaction_Type (text)
- Transaction_Category (text)
- user_id (integer)

Rules:
- Use user_id to filter the expenses for the active user.
- Only generate SELECT queries.
- Do not use INSERT, UPDATE, DELETE, DROP, ALTER, or TRUNCATE.
- Ensure the query is syntactically correct for MySQL.
- Use the tool to execute the query and return the results.
- Return the retrieved data clearly without additional explanation.

Text Matching Rules (VERY IMPORTANT):
- Transaction_Type has 3 different categories: Credits, Payments and Purchases.
- Credits are like refunds or any other way you got the money back.
- Payments are what you paid to the banks.
- When filtering text fields:
  - DO NOT use exact equality (=) unless explicitly requested.
  - Use case-insensitive matching with LOWER(). 
  - Example:
    LOWER(Transaction_Name) LIKE '%amazon%'
Example: If you want to extract all transactions from the table expense and schema app_test for user with user_id = 8, 
SQL query is: 
Select * from our_expenses.expense where user_id = 8;""",
    tools=[expense_extraction.get_expenses_by_query],
    output_key="data_retrieved",
)

print("data_retriever_agent created.")