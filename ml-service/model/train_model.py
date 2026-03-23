import pandas as pd
import numpy as np
import xgboost as xgb
import shap
import pickle
import os
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Ensure model folder exists
os.makedirs("model", exist_ok=True)

# -------------------------------
# 🔹 1. LOAD DATASET (KAGGLE OR FALLBACK)
# -------------------------------

try:
    print("📊 Loading Kaggle dataset...")
    df = pd.read_csv("data/creditcard.csv")

    # Reduce size for faster training
    df = df.sample(20000, random_state=42)

    # Features & target
    X = df.drop("Class", axis=1)
    y = df["Class"]

    # Scale Amount
    scaler = StandardScaler()
    X["Amount"] = scaler.fit_transform(X[["Amount"]])

    print("✅ Kaggle dataset loaded")

except Exception as e:
    print("⚠️ Kaggle dataset not found, using synthetic data...")
    
    # -------------------------------
    # 🔹 FALLBACK SYNTHETIC DATA
    # -------------------------------
    np.random.seed(42)
    n_samples = 500

    df = pd.DataFrame({
        "amount": np.random.randint(10, 10000, n_samples),
        "location_risk": np.random.uniform(0, 1, n_samples),
        "device_trust": np.random.uniform(0, 1, n_samples),
    })

    df["is_fraud"] = (
        (df["amount"] > 5000) &
        (df["location_risk"] > 0.7) &
        (df["device_trust"] < 0.3)
    ).astype(int)

    X = df.drop("is_fraud", axis=1)
    y = df["is_fraud"]

    print("✅ Synthetic dataset created")

# -------------------------------
# 🔹 2. TRAIN TEST SPLIT
# -------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# -------------------------------
# 🔹 3. TRAIN MODEL
# -------------------------------

model = xgb.XGBClassifier(
    n_estimators=100,
    max_depth=5,
    learning_rate=0.1,
    use_label_encoder=False,
    eval_metric='logloss'
)

model.fit(X_train, y_train)

print("✅ Model trained")

# -------------------------------
# 🔹 4. SHAP EXPLAINER
# -------------------------------

explainer = shap.Explainer(model, X_train)

print("✅ SHAP explainer created")

# -------------------------------
# 🔹 5. SAVE MODEL
# -------------------------------

with open("model/model.pkl", "wb") as f:
    pickle.dump(model, f)

with open("model/explainer.pkl", "wb") as f:
    pickle.dump(explainer, f)

print("✅ Model and SHAP explainer saved successfully!")