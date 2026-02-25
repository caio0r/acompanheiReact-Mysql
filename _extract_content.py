
import pandas as pd
from docx import Document
import os

docx_path = r"Implementation Plan - Medical Credentialing Process Automation.docx"
xlsx_path = r"Controle de Contratos Servicos Medicos_para Caio (1).xlsx"

print(f"--- Processing {docx_path} ---")
try:
    if os.path.exists(docx_path):
        doc = Document(docx_path)
        full_text = []
        for para in doc.paragraphs:
            if para.text.strip():
                full_text.append(para.text)
        print('\n'.join(full_text))
    else:
        print(f"File not found: {docx_path}")
except Exception as e:
    print(f"Error reading DOCX: {e}")

print(f"\n--- Processing {xlsx_path} ---")
try:
    if os.path.exists(xlsx_path):
        xl = pd.ExcelFile(xlsx_path)
        print("Sheet names:", xl.sheet_names)
        for sheet in xl.sheet_names:
            print(f"\nSheet: {sheet}")
            df = xl.parse(sheet)
            print("Columns:", df.columns.tolist())
            print(df.head().to_string())
    else:
        print(f"File not found: {xlsx_path}")
except Exception as e:
    print(f"Error reading XLSX: {e}")
