from flask import Flask, request, jsonify
import pickle
import pandas as pd
import numpy as np

# 🔥 Imports
from utils.gnn_simulator import simulate_gnn_risk
from utils.gan_generator import generate_single_transaction

app = Flask(__name__)

# -------------------------------
# 🔹 LOAD MODEL + SHAP
# -------------------------------
with open("model/model.pkl", "rb") as f:
    model = pickle.load(f)

with open("model/explainer.pkl", "rb") as f:
    explainer = pickle.load(f)


@app.route("/")
def home():
    return "FinSentinel ML Service Running 🚀"


# -------------------------------
# 🔹 SAFE HELPERS
# -------------------------------
def safe_float(data, key, default=0.0):
    try:
        return float(data.get(key, default))
    except:
        return default


def safe_bool(data, key):
    return bool(data.get(key, False))


# -------------------------------
# 🔹 MAP INPUT → KAGGLE FORMAT
# -------------------------------
def map_to_kaggle_features(amount, location_risk, device_trust):
    features = {
        "Time": 0,
        "Amount": amount
    }

    # Default all V1–V28 = 0
    for i in range(1, 29):
        features[f"V{i}"] = 0

    # 🔥 SMART FEATURE ENGINEERING
    features["V1"] = location_risk * -2
    features["V2"] = device_trust * 2
    features["V3"] = (1 - device_trust) * 3
    features["V4"] = location_risk * 1.5

    return features


# -------------------------------
# 🔹 PREDICT ROUTE
# -------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json

        # -------------------------------
        # 🔹 INPUT EXTRACTION
        # -------------------------------
        amount = safe_float(data, "amount", 0)
        location_risk = safe_float(data, "location_risk", 0.5)
        device_trust = safe_float(data, "device_trust", 0.5)

        rapid_transactions = int(safe_bool(data, "rapid_transactions"))
        shared_device = int(safe_bool(data, "shared_device"))
        shared_ip = int(safe_bool(data, "shared_ip"))
        multiple_accounts = int(safe_bool(data, "multiple_accounts"))

        # -------------------------------
        # 🔹 FEATURE MAPPING
        # -------------------------------
        input_dict = map_to_kaggle_features(
            amount, location_risk, device_trust
        )

        input_df = pd.DataFrame([input_dict])

        # -------------------------------
        # 🔹 ML PREDICTION
        # -------------------------------
        prediction = model.predict(input_df)[0]
        probability = model.predict_proba(input_df)[0][1]

        # -------------------------------
        # 🔹 SHAP (FIXED VERSION)
        # -------------------------------
        shap_values = explainer(input_df)
        raw_shap = shap_values.values[0]

        # 🔥 Map back to UI features
        explanation = {
            "amount": float(raw_shap[-1] * 50),          # Amount
            "location_risk": float(raw_shap[1] *50),    # V1
            "device_trust": float(raw_shap[2] * 50)      # V2
        }

        # -------------------------------
        # 🔹 GNN SIMULATION
        # -------------------------------
        gnn_result = simulate_gnn_risk({
            "shared_device": shared_device,
            "shared_ip": shared_ip,
            "multiple_accounts": multiple_accounts,
            "rapid_transactions": rapid_transactions
        })

        gnn_risk = gnn_result["gnn_risk"]
        gnn_reasons = gnn_result["reasons"]

        # -------------------------------
        # 🔹 FINAL SCORE
        # -------------------------------
        final_score = (probability * 100) + gnn_risk

        # -------------------------------
        # 🔹 RESPONSE
        # -------------------------------
        return jsonify({
            "fraud": int(prediction),
            "risk_score": float(final_score),
            "ml_score": float(probability * 100),
            "gnn_risk": int(gnn_risk),
            "gnn_reasons": gnn_reasons,
            "explanation": explanation
        })

    except Exception as e:
        print("ERROR:", str(e))
        return jsonify({"error": str(e)}), 500


# -------------------------------
# 🔹 GAN ROUTE
# -------------------------------
@app.route("/generate", methods=["GET"])
def generate():
    try:
        fake_txn = generate_single_transaction()

        return jsonify({
            "message": "Synthetic transaction generated",
            "data": fake_txn
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# -------------------------------
# 🔹 RUN SERVER
# -------------------------------
if __name__ == "__main__":
    app.run(debug=True, port=5001)