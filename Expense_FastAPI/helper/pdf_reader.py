import PyPDF2
from io import BytesIO

def pdf_text_extraction(file_object):
    reader = PyPDF2.PdfReader(file_object)
    pdf_text = ""
    for i in range(2, len(reader.pages)-1):
        pdf_text = pdf_text + reader.pages[i].extract_text()
    return pdf_text
