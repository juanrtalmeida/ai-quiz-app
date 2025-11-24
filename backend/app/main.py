import os
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .pdf_utils import extract_text_from_pdf
from .groq_client import generate_questions_from_text
from .schemas import GenerateQAResponse

MAX_FILE_SIZE_MB = 10

app = FastAPI(title="PDF Quiz Generator API")

frontend_url = os.getenv("FRONTEND_URL", "http://localhost:3000")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url, "http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/generate-qa", response_model=GenerateQAResponse)
async def generate_qa(file: UploadFile = File(...)):
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="Only PDF files are allowed.")

    content = await file.read()

    if len(content) > MAX_FILE_SIZE_MB * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Max size is {MAX_FILE_SIZE_MB}MB.",
        )

    try:
        text = extract_text_from_pdf(content)
        if not text:
            raise HTTPException(
                status_code=400,
                detail="Could not extract text from the PDF. The file may be empty or scanned.",
            )

        questions = generate_questions_from_text(text)
        return GenerateQAResponse(questions=questions)

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate questions. Please try again.",
        )
