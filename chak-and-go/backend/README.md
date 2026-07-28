# Chak & Go — backend

FastAPI service. It exposes a small JSON API under `/api/*` **and** serves the
full website from `static/` (a carbon copy of the Next.js frontend), so you can
run the entire site with just Python.

## Run

```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -e .
uvicorn app.main:app --reload
```

Open http://localhost:8000

## API

| Method | Path                  | Purpose                          |
|-------:|-----------------------|----------------------------------|
| GET    | `/api/health`         | health check                     |
| GET    | `/api/config`         | contact + price info             |
| GET    | `/api/products`       | all four snacks                  |
| GET    | `/api/products/{slug}`| one snack                        |
| POST   | `/api/contact`        | contact form → `data/messages.jsonl` |
| POST   | `/api/subscribe`      | newsletter → `data/subscribers.jsonl` |

Interactive docs at http://localhost:8000/docs

Submitted forms are appended to `backend/data/*.jsonl`.
