import os
import json
import uuid
from typing import List

from groq import Groq

from .schemas import QAItem

# Use your GROQ_API_KEY from env
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

SYSTEM_PROMPT = """
You are an assistant that creates exam-style questions.

Given some study material, generate exactly 10 question-answer pairs.
Prefer concise questions and short, direct answers.

Respond ONLY with a JSON object with this shape and no other text, the options are the answer choices for multiple choice questions, one of which must contain the correct answer:
{
  "questions": [
    { "question": "...", "answer": "...", "options": ["...", "...", "...", "..."] },
    ...
  ]
}
"""


def generate_questions_from_text(text: str) -> List[QAItem]:
    if not text or not text.strip():
        raise ValueError("Empty text extracted from PDF.")

    user_prompt = f"Study material:\n{text}\n\nGenerate the questions now."

    completion = client.chat.completions.create(
        model="llama-3.1-8b-instant",  # good, fast, cheap model on Groq
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
        temperature=0.4,
    )

    content = completion.choices[0].message.content
    if not content:
        raise ValueError("Empty response from model.")

    # Try to parse JSON directly
    try:
        data = json.loads(content)
    except json.JSONDecodeError:
        # Fallback: try to slice out the JSON object
        start = content.find("{")
        end = content.rfind("}")
        if start == -1 or end == -1:
            raise ValueError("Model response was not valid JSON.")
        data = json.loads(content[start : end + 1])

    raw_questions = (data.get("questions") or [])[:10]
    items: List[QAItem] = []

    for q in raw_questions:
        question = (q.get("question") or "").strip()
        answer = (q.get("answer") or "").strip()
        options = q.get("options") or []
        if question and answer:
            items.append(
                QAItem(
                    id=str(uuid.uuid4()),
                    question=question,
                    answer=answer,
                    options=options,
                )
            )

    if not items:
        raise ValueError("Model did not return any valid questions.")

    return items
