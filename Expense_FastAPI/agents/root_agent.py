from google.adk.agents import SequentialAgent
from agents import sql_agent, summary_agent
import configparser
import os

config = configparser.ConfigParser()
config.read('config.ini')
os.environ["GOOGLE_API_KEY"] = config['source']['api_key']

root_agent = SequentialAgent(
    name = "expense_retriever",
    sub_agents = [sql_agent.data_retriever_agent, summary_agent.data_summarizing_agent]
)

print("✅ Sequential Agent created.")