from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os

app = Flask(__name__)
CORS(app)

# Get the absolute path to the directory of the current script
script_dir = os.path.dirname(os.path.abspath(__file__))

# Construct the absolute paths to the model files
logreg_model_path = os.path.join(script_dir, 'models', 'logreg_model.joblib')
ranfor_model_path = os.path.join(script_dir, 'models', 'ranfor_model.joblib')
naBay_model_path = os.path.join(script_dir, 'models', 'naBay_model.joblib')
tfidf_vectorizer_path = os.path.join(script_dir, 'models', 'tfidf_vectorizer.joblib')

# Load the models and vectorizer
logreg_model = joblib.load(logreg_model_path)
ranfor_model = joblib.load(ranfor_model_path)
naBay_model = joblib.load(naBay_model_path)
tfidf_vectorizer = joblib.load(tfidf_vectorizer_path)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    message = data['message']
    
    # Transform the message using the TF-IDF vectorizer
    message_tfidf = tfidf_vectorizer.transform([message])
    
    # Make predictions using the loaded models
    logreg_pred = logreg_model.predict(message_tfidf)[0]
    ranfor_pred = ranfor_model.predict(message_tfidf)[0]
    naBay_pred = naBay_model.predict(message_tfidf)[0]
    
    # Prepare the response
    response = {
        'Logistic_Regression': 'Spam' if logreg_pred == 0 else 'Ham',
        'Random_Forest': 'Spam' if ranfor_pred == 0 else 'Ham',
        'Naive_Bayes': 'Spam' if naBay_pred == 0 else 'Ham'
    }
    
    return jsonify(response)

if __name__ == '__main__':
    app.run(debug=True)