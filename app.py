import pandas as pd
import numpy as np
import os
import joblib

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer

from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.naive_bayes import MultinomialNB

from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

print("Mail Spam Detection using ML Models")

# Load dataset
df = pd.read_csv("dataset/mail_l7_dataset.csv")
df = df.fillna('')  # replace NaN with empty string
df.loc[df["Category"].str.lower().str.strip() == "spam", "Category"] = 0
df.loc[df["Category"].str.lower().str.strip() == "ham",  "Category"] = 1
df['Category'] = df['Category'].astype(int)

# Train/test split (stratified to keep balance in split)
X = df['Message'].astype(str)
y = df['Category'].astype(int)
x_train, x_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# TF-IDF Vectorizer with unigrams + bigrams
tfidf = TfidfVectorizer(min_df=1, stop_words='english', lowercase=True, ngram_range=(1,2))
x_train_tfidf = tfidf.fit_transform(x_train)
x_test_tfidf = tfidf.transform(x_test)

# Train models with class_weight='balanced' for imbalanced dataset
logreg = LogisticRegression(max_iter=1000, class_weight='balanced', random_state=42)
logreg.fit(x_train_tfidf, y_train)

ranfor = RandomForestClassifier(n_estimators=100, class_weight='balanced', random_state=42)
ranfor.fit(x_train_tfidf, y_train)

naBay = MultinomialNB()
naBay.fit(x_train_tfidf, y_train)

# Evaluate models
def print_metrics(name, y_true, y_pred, positive_label=0):
    acc = accuracy_score(y_true, y_pred)
    prec = precision_score(y_true, y_pred, pos_label=positive_label)
    rec = recall_score(y_true, y_pred, pos_label=positive_label)
    f1 = f1_score(y_true, y_pred, pos_label=positive_label)
    cm = confusion_matrix(y_true, y_pred, labels=[1,0])
    print(f"\n{name} Metrics:")
    print(f"Accuracy: {acc:.2f}, Precision: {prec:.2f}, Recall: {rec:.2f}, F1: {f1:.2f}")
    print(pd.DataFrame(cm, index=['Actual Ham','Actual Spam'], columns=['Pred Ham','Pred Spam']))
    return acc, prec, rec, f1, cm

lr_metrics = print_metrics("Logistic Regression", y_test, logreg.predict(x_test_tfidf))
rf_metrics = print_metrics("Random Forest", y_test, ranfor.predict(x_test_tfidf))
nb_metrics = print_metrics("Naive Bayes", y_test, naBay.predict(x_test_tfidf))

# Function to predict single messages
def predict_message(message):
    vect = tfidf.transform([message])
    lr_pred = logreg.predict(vect)[0]
    rf_pred = ranfor.predict(vect)[0]
    nb_pred = naBay.predict(vect)[0]
    return {
        "text": message,
        "logreg": {"label": int(lr_pred), "str": "Spam" if lr_pred==0 else "Ham"},
        "random_forest": {"label": int(rf_pred), "str": "Spam" if rf_pred==0 else "Ham"},
        "naive_bayes": {"label": int(nb_pred), "str": "Spam" if nb_pred==0 else "Ham"}
    }

# Test own messages
test_msgs = [
    "Asc Eng Message-ka wuu fiican yahay, mahadsanid!",
    "Congratulations! You've won a free iPhone! Click here to claim now.",
    "Free entry in 2 a weekly competition!",
    "I will meet you at the cafe tomorrow",
    "Congratulations, you won a free ticket to Bahamas! Click here."
]

predictions = [predict_message(msg) for msg in test_msgs]
for p in predictions:
    print(p)

# Save models
os.makedirs("models", exist_ok=True)
joblib.dump(logreg, "models/logreg_model.joblib")
joblib.dump(ranfor, "models/ranfor_model.joblib")
joblib.dump(naBay, "models/naBay_model.joblib")
joblib.dump(tfidf, "models/tfidf_vectorizer.joblib")
print("Models saved to /models/*.joblib")

#