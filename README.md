# Spam Detection API

This project provides a FastAPI-based API for spam detection. It uses three different machine learning models (Logistic Regression, Random Forest, and Naive Bayes) to classify messages as "Spam" or "Ham".

## Features

- **FastAPI Backend**: A robust and fast API server.
- **Three ML Models**: Get predictions from three different models for comparison.
- **JSON and CSV Support**: Predict from a JSON payload or by uploading a CSV file.
- **CORS Enabled**: Ready for cross-origin requests from your frontend.

## Project Structure

```text
.
├── app
│   ├── main.py         # FastAPI application
│   └── model.py        # Model loading and prediction logic
├── models
│   ├── logreg_model.joblib
│   ├── ranfor_model.joblib
│   ├── naBay_model.joblib
│   └── tfidf_vectorizer.joblib
├── Requirments.txt     # Python dependencies
└── README.md
```

## API Endpoints

### `GET /`
- **Description**: Root endpoint that returns a welcome message.
- **Response**: `{"message": "Welcome to Spam Protection API"}`

### `GET /health`
- **Description**: Health check endpoint.
- **Response**: `{"status": "ok"}`

### `POST /predict`
- **Description**: Predicts whether a list of messages are spam or ham.
- **Request Body**: A JSON array of message objects.

  ```json
  [
    {"text": "hello world"},
    {"text": "congratulations you won a prize"}
  ]
  ```

- **Response**: A JSON array of prediction objects.

  ```json
  [
    {
      "text": "hello world",
      "logreg": {"label": 1, "str": "Ham"},
      "random_forest": {"label": 1, "str": "Ham"},
      "naive_bayes": {"label": 1, "str": "Ham"}
    },
    {
      "text": "congratulations you won a prize",
      "logreg": {"label": 0, "str": "Spam"},
      "random_forest": {"label": 0, "str": "Spam"},
      "naive_bayes": {"label": 0, "str": "Spam"}
    }
  ]
  ```

### `POST /predict/upload`
- **Description**: Predicts on a batch of messages from an uploaded CSV file. The CSV file should contain a column named `message` or `text`. If neither is found, it defaults to the first column.
- **Request**: `multipart/form-data` with a file upload.
- **Response**: A CSV file download with the original text and predictions from each model.

## Setup and Installation

1. **Clone the repository**:

    ```bash
    git clone <your-repo-url>
    cd <your-repo-name>
    ```

2. **Create a virtual environment**:

    ```bash
    python -m venv .venv
    source .venv/bin/activate  # On Windows, use `.venv\Scripts\activate`
    ```

3. **Install dependencies**:

    ```bash
    pip install -r Requirments.txt
    ```

4. **Run the application**:

    ```bash
    uvicorn app.main:app --reload
    ```

    The API will be available at `http://127.0.0.1:8000`. You can access the interactive API documentation at `http://127.0.0.1:8000/docs`.

