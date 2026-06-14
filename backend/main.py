from fastapi import FastAPI

app = FastAPI(title="TrustLens API")

@app.get("/")
def root():
    return {
        "project": "TrustLens",
        "status": "Backend Initialized"
    }