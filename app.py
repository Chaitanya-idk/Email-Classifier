from flask import Flask, request, jsonify, render_template
import joblib

app = Flask(__name__)
model = joblib.load("spam_classifier.pkl")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    text = data.get("text", "")

    prob = model.predict_proba([text])[0][1]

    return jsonify({
        "prediction": "Spam" if prob > 0.6 else "Not Spam",
        "spam_probability": float(prob)
    })

if __name__ == "__main__":
    app.run(debug=True)