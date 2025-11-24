from pydantic import BaseModel
from typing import List


class QAItem(BaseModel):
    id: str
    question: str
    answer: str
    options: List[str]


class GenerateQAResponse(BaseModel):
    questions: List[QAItem]
