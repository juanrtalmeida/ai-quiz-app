import io
from PyPDF2 import PdfReader

MAX_CHARS = 8000

def extract_text_from_pdf(file_bytes: bytes) -> str:
    reader = PdfReader(io.BytesIO(file_bytes))
    parts = []
    for page in reader.pages:
        text = page.extract_text() or ""
        parts.append(text)
    full_text = "\n".join(parts).strip()
    if len(full_text) > MAX_CHARS:
        full_text = full_text[:MAX_CHARS]
    return full_text
