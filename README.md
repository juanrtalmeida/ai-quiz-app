# PDF Quiz Generator (FastAPI + Next.js + TypeScript)

Upload a PDF, auto-generate 10 questions using OpenAI, edit them, and then take a quiz with scoring and feedback.

## Tech Stack

- **Backend:** FastAPI (Python)
- **Frontend:** Next.js (App Router) + React + **TypeScript**
- **State Management:** Zustand
- **Data Fetching:** React Query
- **Styling:** CSS Modules

---

## 1. Backend Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt

export OPENAI_API_KEY=your_openai_api_key_here
export FRONTEND_URL=http://localhost:3000

uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.

---

## 2. Frontend Setup

```bash
cd frontend
npm install

# configure API URL
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local

npm run dev
```

Then open `http://localhost:3000` in your browser.

---

## Flow

1. **Upload PDF** – Sends the file to FastAPI, extracts text, and generates 10 QA pairs via OpenAI.
2. **Edit Questions** – Review and edit the questions/answers client-side (Zustand state).
3. **Take Quiz** – Answer each question with immediate feedback.
4. **View Score** – See your total score and per-question breakdown.
