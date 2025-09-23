
# Mail Spam Detection Web App

<p align="center">
  <img src="./Screenshot/mail-spam-web.png" alt="Mail Spam Detection Web" width="700" />
</p>

**Mail Spam Detection** is a premium full-stack web application for instant, privacy-friendly email spam detection. It features a modern React frontend and a robust FastAPI backend powered by multiple machine learning models.

---

## ✨ Features

- **Modern React Frontend**: Beautiful, responsive, and dark-mode ready UI built with Vite, Tailwind CSS, and Framer Motion.
- **FastAPI Backend**: Robust, fast, and secure API server.
- **Multiple ML Models**: Logistic Regression, Random Forest, and Naive Bayes for robust predictions.
- **Real-Time Results**: Instantly see predictions from all models, color-coded for clarity.
- **Privacy First**: No messages are stored—analysis is real-time and ephemeral.
- **CSV Batch Support**: Upload CSVs for bulk analysis and download results.

---

## 🗂️ Project Structure

```text
.
├── Backend
│   ├── app
│   │   ├── main.py         # FastAPI application
│   │   └── model.py        # Model loading and prediction logic
│   ├── models              # Trained ML models and vectorizer
│   ├── dataset             # Example datasets
│   ├── Requirments.txt     # Python dependencies
│   └── ...
├── Frontend
│   ├── src
│   │   ├── components      # React components (Home, About, HowItWorks, Navbar, UI)
│   │   ├── App.jsx         # Main app entry
│   │   └── ...
│   ├── public              # Static assets
│   ├── package.json        # Frontend dependencies
│   └── ...
├── mail-spam-web.png       # App screenshot
└── README.md
```

---

## 🚀 Quick Start

### Backend (FastAPI)

1. **Create and activate a virtual environment**
    ```bash
    python -m venv .venv
    source .venv/bin/activate  # On Windows: .venv\Scripts\activate
    ```
2. **Install dependencies**
    ```bash
    pip install -r Backend/Requirments.txt
    ```
3. **Run the backend**
    ```bash
    uvicorn Backend.app.main:app --reload
    ```
    The API will be available at [http://127.0.0.1:8000](http://127.0.0.1:8000)

### Frontend (React)

1. **Install dependencies**
    ```bash
    cd Frontend
    npm install
    ```
2. **Run the frontend**
    ```bash
    npm run dev
    ```
    The app will be available at [http://localhost:5173](http://localhost:5173)

---

## 🧠 How It Works

1. **Enter your message** in the web app.
2. **The backend analyzes** your message using three ML models.
3. **Results are shown instantly** for each model (Spam or Ham), color-coded for clarity.
4. **No data is stored**—your privacy is protected.

---

## 📦 API Endpoints (Backend)

### `GET /`
Returns a welcome message.

### `GET /health`
Health check endpoint.

### `POST /predict`
Predicts spam/ham for a list of messages. Expects:

```json
[
  {"text": "hello world"},
  {"text": "congratulations you won a prize"}
]
```

Returns:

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
Upload a CSV file for batch predictions. Returns a CSV with predictions from all models.

---

## 🖼️ App Preview

<p align="center">
  <img src="./Screenshot/spam-detection.png" alt="Mail Spam Detection Web Screenshot" width="700" />
</p>

---

## 🤝 Credits

- Built with [React](https://react.dev/), [Vite](https://vitejs.dev/), [Tailwind CSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [FastAPI](https://fastapi.tiangolo.com/), and [scikit-learn](https://scikit-learn.org/).

---

