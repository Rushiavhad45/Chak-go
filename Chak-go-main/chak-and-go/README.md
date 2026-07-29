# Chak & Go

A small e-commerce site for **Chak & Go** — real-food energy bars and date bites, made by hand in a home kitchen and delivered pan-India.

The project ships as **two parallel front-ends that look and behave identically**, plus one backend:

```
chak-and-go/
├── backend/            FastAPI app — JSON API + serves the static site
│   ├── app/main.py
│   ├── static/         a complete, framework-free build of the site (HTML/CSS/JS)
│   ├── data/           form submissions land here as .jsonl (created at runtime)
│   └── pyproject.toml
├── frontend/           the same site as a Next.js + TypeScript + Tailwind app
│   ├── app/            routes (home, about, products, products/[slug], testimonials, faqs, contact)
│   ├── components/     Header, Footer, HeroRotator, ProductGrid, FaqAccordion, ContactForm, …
│   └── lib/            typed content + helpers
├── assets/             design source (canonical stylesheet, processed images)
└── process_assets.py   the image pipeline used to generate all product/label art
```

Both front-ends share one hand-written design system (`assets/styles.css`), so the Next app and the static build are visual carbon copies — same layout, same light/dark themes, same five accent colours, same sounds.

---

## Option A — run just the backend (no Node needed)

The fastest way to see the whole site. FastAPI serves the API **and** the static build.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -e .
uvicorn app.main:app --reload
```

Open **http://localhost:8000** — the full website is live, forms included.

- API docs: http://localhost:8000/docs
- Contact / newsletter submissions are appended to `backend/data/messages.jsonl` and `backend/data/subscribers.jsonl`.

## Option B — run the Next.js front-end (full stack)

Run the backend as above (it provides the API on port 8000), then in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000**.

The frontend talks to the backend for its contact and newsletter forms. It defaults to `http://localhost:8000`; to point elsewhere, create `frontend/.env.local`:

```
NEXT_PUBLIC_API_BASE=http://localhost:8000
```

If the backend isn't running, the forms fall back gracefully to a pre-filled WhatsApp / email hand-off, so nothing ever dead-ends.

To build for production:

```bash
cd frontend
npm run build
npm start
```

---

## The four products

All four are **₹275 for a pack of 5**, delivered across India:

- **Coconut Crunch — Energy Bar** (zero added sugar)
- **Coconut Crunch — Date Bites** (zero added sugar)
- **Holy Fudge — Energy Bar** (4g added sugar, only from the dark chocolate)
- **Holy Fudge — Date Bites** (4g added sugar, only from the dark chocolate)

## Reach the makers

- WhatsApp — **+91 79779 10943**
- Email — **chakandgo@gmail.com**
- Instagram — **@chakandgo**
- Founders — **Anmol Chawla** & **Jasbeer Kaur Chawla**

Bas Chak and Go 💚

---

### Regenerating the artwork (optional)

The product cutouts, zoomed label thumbnails, logo variants and lifestyle crops are all produced by `process_assets.py` from the original source images. It writes into `assets/images/`, which is mirrored into `backend/static/images/` and `frontend/public/images/`. You only need this if you want to change the source photos — the generated images are already included.
