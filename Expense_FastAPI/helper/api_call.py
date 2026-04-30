from google import genai
import json
import pandas as pd
import configparser


config = configparser.ConfigParser()
config.read('config.ini')
client = genai.Client(api_key = config['source']['api_key'])

with open('prompts/expense_extraction.txt') as f:
    prompt = f.read()

def llm_expense_extractor(pdf_text: str):
    # response = client.models.generate_content(
    #     model= config['source']['model_name'],
    #     contents = prompt + pdf_text
    # )
    transactions = [
        {
            "Transaction_Name": "INTERNET PAYMENT - THANK YOU",
            "Transaction_Date": "2026-02-04",
            "Transaction_Amount": 209.89,
            "Transaction_Type": "PAYMENTS",
            "Transaction_Category": "Payment"
        },
        {
            "Transaction_Name": "GOOGLE *YOUTUBEPREMIUM G.CO/HELPPAY#CA",
            "Transaction_Date": "2026-02-05",
            "Transaction_Amount": 22.99,
            "Transaction_Type": "PURCHASES",
            "Transaction_Category": "Services"
        },
        {
            "Transaction_Name": "APPLE.COM/BILL 866-712-7753 CA",
            "Transaction_Date": "2026-02-07",
            "Transaction_Amount": 5.99,
            "Transaction_Type": "PURCHASES",
            "Transaction_Category": "Merchandise"
        },
        {
            "Transaction_Name": "PATELS CASH AND CARRY JE JERSEY CITY NJ",
            "Transaction_Date": "2026-02-07",
            "Transaction_Amount": 23.11,
            "Transaction_Type": "PURCHASES",
            "Transaction_Category": "Groceries"
        },
        {
            "Transaction_Name": "PATEL BROTHERS ISELIN ISELIN NJ",
            "Transaction_Date": "2026-02-15",
            "Transaction_Amount": 94.25,
            "Transaction_Type": "PURCHASES",
            "Transaction_Category": "Groceries"
        }
    ]
    #transactions = json.loads(response.text)
    #print (transactions)
    return transactions