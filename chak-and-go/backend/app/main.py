"""
Chak & Go — FastAPI backend.

Runs the whole website on its own: the API lives under /api/*, and the
static build in ../static (a carbon copy of the Next.js site) is served
for everything else. So `uvicorn app.main:app` gives you the full site
at http://localhost:8000 with no Node required.
"""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, EmailStr, Field

BASE_DIR = Path(__file__).resolve().parent.parent
STATIC_DIR = BASE_DIR / "static"
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)

PRICE = 275
WHATSAPP = "917977910943"
EMAIL = "chakandgo@gmail.com"
INSTAGRAM = "https://www.instagram.com/chakandgo"

PRODUCTS = [
    {
        "slug": "holy-fudge-energy-bar", "flavour": "Holy Fudge", "line": "Energy Bar",
        "name": "Holy Fudge Energy Bar", "tagline": "Rich. Chocolatey. Built to boost.",
        "price": PRICE, "pack": 5, "weight_g": 40, "added_sugar": "4g",
        "image": "/images/product-holy-fudge-energy-bar.png",
        "ingredients": ["Dates", "Walnuts", "Almonds", "Pumpkin seeds",
                        "Sunflower seeds", "Poppy seeds", "Desi ghee", "Dark chocolate"],
    },
    {
        "slug": "coconut-crunch-energy-bar", "flavour": "Coconut Crunch", "line": "Energy Bar",
        "name": "Coconut Crunch Energy Bar", "tagline": "The ultimate hunger fix.",
        "price": PRICE, "pack": 5, "weight_g": 40, "added_sugar": "0g",
        "image": "/images/product-coconut-crunch-energy-bar.png",
        "ingredients": ["Dates", "Almonds", "Cashews", "Desiccated coconut",
                        "Pumpkin seeds", "Sunflower seeds", "Desi ghee"],
    },
    {
        "slug": "holy-fudge-date-bites", "flavour": "Holy Fudge", "line": "Date Bites",
        "name": "Holy Fudge Date Bites", "tagline": "Two-bite fudge, sweetened by dates.",
        "price": PRICE, "pack": 5, "weight_g": 40, "added_sugar": "4g",
        "image": "/images/product-holy-fudge-date-bites.png",
        "ingredients": ["Dates", "Walnuts", "Almonds", "Pumpkin seeds",
                        "Sunflower seeds", "Poppy seeds", "Desi ghee", "Dark chocolate"],
    },
    {
        "slug": "coconut-crunch-date-bites", "flavour": "Coconut Crunch", "line": "Date Bites",
        "name": "Coconut Crunch Date Bites", "tagline": "Coconut and date, rolled small.",
        "price": PRICE, "pack": 5, "weight_g": 40, "added_sugar": "0g",
        "image": "/images/product-coconut-crunch-date-bites.png",
        "ingredients": ["Dates", "Almonds", "Cashews", "Desiccated coconut",
                        "Pumpkin seeds", "Sunflower seeds", "Desi ghee"],
    },
]
PRODUCT_BY_SLUG = {p["slug"]: p for p in PRODUCTS}


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str | None = Field(default=None, max_length=200)
    phone: str | None = Field(default=None, max_length=40)
    topic: str | None = Field(default=None, max_length=120)
    message: str = Field(min_length=1, max_length=4000)
    source: str | None = None


class SubscribeIn(BaseModel):
    email: EmailStr
    source: str | None = None


app = FastAPI(title="Chak & Go API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # dev-friendly; lock this down in production
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _append(filename: str, payload: dict) -> None:
    payload = {"received_at": datetime.now(timezone.utc).isoformat(), **payload}
    with (DATA_DIR / filename).open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(payload, ensure_ascii=False) + "\n")


@app.get("/api/health")
def health() -> dict:
    return {"ok": True, "service": "chak-and-go", "products": len(PRODUCTS)}


@app.get("/api/config")
def config() -> dict:
    return {"whatsapp": WHATSAPP, "email": EMAIL, "instagram": INSTAGRAM, "price": PRICE}


@app.get("/api/products")
def list_products() -> dict:
    return {"products": PRODUCTS, "price": PRICE, "currency": "INR"}


@app.get("/api/products/{slug}")
def get_product(slug: str) -> dict:
    product = PRODUCT_BY_SLUG.get(slug)
    if not product:
        raise HTTPException(status_code=404, detail="No such snack")
    return product


@app.post("/api/contact")
def contact(payload: ContactIn) -> JSONResponse:
    _append("messages.jsonl", payload.model_dump())
    return JSONResponse(
        {"ok": True, "message": f"Thanks {payload.name.split()[0]} — we'll reply from {EMAIL} soon."}
    )


@app.post("/api/subscribe")
def subscribe(payload: SubscribeIn) -> JSONResponse:
    _append("subscribers.jsonl", payload.model_dump())
    return JSONResponse({"ok": True, "message": "You're on the list."})


# --- serve the static site for everything that isn't /api/* ---
# (declared last so the API routes above take precedence)
if STATIC_DIR.exists():
    app.mount("/", StaticFiles(directory=str(STATIC_DIR), html=True), name="site")


def run() -> None:
    """Console-script entry point: `chak-and-go`."""
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=False)


if __name__ == "__main__":
    run()
