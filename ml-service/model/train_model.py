import pandas as pd
import numpy as np
import xgboost as xgb
import shap
import pickle
import os

# Ensure model folder exists
os.makedirs("model", exist_ok=True)

# -------------------------------
# 🔹 1. Generate Synthetic Dataset
# -------------------------------

np.random.seed(42)

n_samples = 500

data = pd.DataFrame({
    "amount": np.random.randint(10, 10000, n_samples),
    "location_risk": np.random.uniform(0, 1, n_samples),
    "device_trust": np.random.uniform(0, 1, n_samples),
})

# Fraud logic (realistic pattern)
data["is_fraud"] = (
    (data["amount"] > 5000) &
    (data["location_risk"] > 0.7) &
    (data["device_trust"] < 0.3)
).astype(int)

print("✅ Dataset created")
print(data.head())

# -------------------------------
# 🔹 2. Split Features & Target
# -------------------------------

X = data.drop("is_fraud", axis=1)
y = data["is_fraud"]

# -------------------------------
# 🔹 3. Train XGBoost Model
# -------------------------------

model = xgb.XGBClassifier(
    n_estimators=100,
    max_depth=4,
    learning_rate=0.1,
    use_label_encoder=False,
    eval_metric='logloss'
)

model.fit(X, y)

print("✅ Model trained")

# -------------------------------
# 🔹 4. Create SHAP Explainer
# -------------------------------

explainer = shap.Explainer(model, X)

print("✅ SHAP explainer created")

# -------------------------------
# 🔹 5. Save Model & Explainer
# -------------------------------

with open("model/model.pkl", "wb") as f:
    pickle.dump(model, f)

with open("model/explainer.pkl", "wb") as f:
    pickle.dump(explainer, f)

print("✅ Model and SHAP explainer saved successfully!")