from flask import Flask, request, jsonify
import pickle
import pandas as pd
import json

# 🔥 Imports
from utils.gnn_simulator import simulate_gnn_risk
from utils.gan_generator import generate_single_transaction

app = Flask(__name__)

# -------------------------------
# 🔹 Load Model + SHAP Explainer
# -------------------------------
with open("model/model.pkl", "rb") as f:
    model = pickle.load(f)

with open("model/explainer.pkl", "rb") as f:
    explainer = pickle.load(f)


@app.route("/")
def home():
    return "FinSentinel ML Service Running 🚀"


# -------------------------------
# 🔹 SAFE VALUE HELPER
# -------------------------------
def safe_float(data, key, default=0.0):
    try:
        return float(data.get(key, default))
    except:
        return default


def safe_bool(data, key):
    return bool(data.get(key, False))


# -------------------------------
# 🔹 PREDICT ROUTE
# -------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json

        # ✅ SAFE EXTRACTION (NO CRASH)
        amount = safe_float(data, "amount", 0)
        location_risk = safe_float(data, "location_risk", 0.5)
        device_trust = safe_float(data, "device_trust", 0.5)

        rapid_transactions = int(safe_bool(data, "rapid_transactions"))
        shared_device = int(safe_bool(data, "shared_device"))
        shared_ip = int(safe_bool(data, "shared_ip"))
        multiple_accounts = int(safe_bool(data, "multiple_accounts"))

        # -------------------------------
        # 🔹 MODEL INPUT
        # -------------------------------
        input_data = pd.DataFrame([{
            "amount": amount,
            "location_risk": location_risk,
            "device_trust": device_trust
        }])

        # -------------------------------
        # 🔹 ML PREDICTION
        # -------------------------------
        prediction = model.predict(input_data)[0]
        probability = model.predict_proba(input_data)[0][1]

        # -------------------------------
        # 🔹 SHAP EXPLANATION
        # -------------------------------
        shap_values = explainer(input_data)

        explanation = {}
        for i, col in enumerate(input_data.columns):
            explanation[col] = float(shap_values.values[0][i])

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
        # 🔹 FINAL RESPONSE
        # -------------------------------
        response = {
            "fraud": int(prediction),
            "risk_score": float((probability * 100) + gnn_risk),
            "ml_score": float(probability * 100),
            "gnn_risk": int(gnn_risk),
            "gnn_reasons": gnn_reasons,
            "explanation": explanation
        }

        return jsonify(response)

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