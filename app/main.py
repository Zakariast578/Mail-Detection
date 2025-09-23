# app/main.py
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import List
import pandas as pd
import io

from .model import predict_texts

app = FastAPI(title="Mail Detection API", version="1.0")

# Enable CORS
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # in production, set your frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class MessageIn(BaseModel):
    text: str

class ModelPrediction(BaseModel):
    label: int
    str: str

class PredictOut(BaseModel):
    text: str
    logreg: ModelPrediction
    random_forest: ModelPrediction
    naive_bayes: ModelPrediction

# Root route
@app.get("/")
def read_root():
    return {"message": "Welcome to Spam Protection API"}

@app.get("/health")
def health():
    return {"status": "ok"}

# Predict single/batch messages via JSON
@app.post("/predict", response_model=List[PredictOut])
def predict(messages: List[MessageIn]):
    texts = [m.text for m in messages]
    try:
        results = predict_texts(texts)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Predict from uploaded CSV
@app.post("/predict/upload")
async def predict_upload(file: UploadFile = File(...)):
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files accepted")
    try:
        data = await file.read()
        df = pd.read_csv(io.StringIO(data.decode("utf-8")))

        # Determine text column
        if 'message' in df.columns:
            texts = df['message'].astype(str).tolist()
        elif 'text' in df.columns:
            texts = df['text'].astype(str).tolist()
        else:
            texts = df.iloc[:, 0].astype(str).tolist()

        # Make predictions
        results = predict_texts(texts)

        # Prepare output CSV
        out_df = pd.DataFrame([{
            "text": r["text"],
            "logreg_prediction": r["logreg"]["str"],
            "random_forest_prediction": r["random_forest"]["str"],
            "naive_bayes_prediction": r["naive_bayes"]["str"]
        } for r in results])

        # Return CSV as StreamingResponse
        stream = io.StringIO()
        out_df.to_csv(stream, index=False)
        response = StreamingResponse(iter([stream.getvalue()]), media_type="text/csv")
        response.headers["Content-Disposition"] = f"attachment; filename=predictions.csv"
        return response

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {e}")
