# apps/uap-python-server/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import tools, agents

app = FastAPI(title="UAP Python Server", version="0.0.1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for dev; lock this down in prod
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tools.router)
app.include_router(agents.router)


@app.get("/")
async def health():
    return {"status": "ok", "service": "uap-python-server"}
