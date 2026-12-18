from fastapi import FastAPI
from insight_engine import generate_insights

app = FastAPI()

@app.post("/insights")
def insights(data: list):
    return {"insights": generate_insights(data)}
