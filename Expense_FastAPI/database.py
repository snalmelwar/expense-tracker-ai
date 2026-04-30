from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
import configparser
import mysql.connector
import urllib.parse

config = configparser.ConfigParser()
config.read('config.ini')
dialect = config['db']['dialect']
driver = config['db']['driver']
user = config['db']['user']
password = urllib.parse.quote(config['db']['password'])
host = config['db']['host']
port = config['db']['port']
schema_name = config['db']['schema_name']

URL_DATABASE = f"{dialect}+{driver}://{user}:{password}@{host}:{port}/{schema_name}"
engine = create_engine(URL_DATABASE)

SessionLocal = sessionmaker(autocommit = False, autoflush = False, bind = engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_read_db(config_section = 'db_read'):
    my_db = mysql.connector.connect(
        host = config[config_section]['host'],
        user = config[config_section]['user'],
        password = config[config_section]['password'],
        database = config[config_section]['database']
    )
    return my_db



