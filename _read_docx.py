
from docx import Document
import os

docx_path = r"Implementation Plan - Medical Credentialing Process Automation.docx"
output_file = "_docx_content.txt"

try:
    if os.path.exists(docx_path):
        doc = Document(docx_path)
        with open(output_file, "w", encoding="utf-8") as f:
            for para in doc.paragraphs:
                if para.text.strip():
                    f.write(para.text + "\n")
        print(f"Successfully wrote content to {output_file}")
    else:
        print(f"File not found: {docx_path}")
except Exception as e:
    print(f"Error reading DOCX: {e}")
