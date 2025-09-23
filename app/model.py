# app/model.py
import os
import joblib
from typing import List

BASE_DIR = os.path.dirname(os.path.dirname(__file__))  # project root
MODEL_DIR = os.path.join(BASE_DIR, "models")

def _load(path):
    if not os.path.exists(path):
        raise FileNotFoundError(f"Model file not found: {path}")
    return joblib.load(path)

# Load models and vectorizer once
LOGREG = _load(os.path.join(MODEL_DIR, "logreg_model.joblib"))
RANFOR = _load(os.path.join(MODEL_DIR, "ranfor_model.joblib"))
NB = _load(os.path.join(MODEL_DIR, "naBay_model.joblib"))
TFIDF = _load(os.path.join(MODEL_DIR, "tfidf_vectorizer.joblib"))

LABEL_MAP = {0: "Spam", 1: "Ham"}

def predict_texts(texts: List[str]):
    texts = [t.lower() for t in texts]  # lowercase preprocessing
    X_sparse = TFIDF.transform(texts)   # sparse matrix
    X_dense = X_sparse.toarray()         # dense for tree/NB

    results = []

    for i, text in enumerate(texts):
        # Predict properly by selecting the i-th row as 2D
        lr_pred = int(LOGREG.predict(X_sparse[i:i+1])[0])  # sparse slice works as 2D
        rf_pred = int(RANFOR.predict(X_dense[i:i+1])[0])   # dense slice works as 2D
        nb_pred = int(NB.predict(X_dense[i:i+1])[0])       # dense slice works as 2D

        results.append({
            "text": text,
            "logreg": {"label": lr_pred, "str": LABEL_MAP[lr_pred]},
            "random_forest": {"label": rf_pred, "str": LABEL_MAP[rf_pred]},
            "naive_bayes": {"label": nb_pred, "str": LABEL_MAP[nb_pred]},
        })

    return results
