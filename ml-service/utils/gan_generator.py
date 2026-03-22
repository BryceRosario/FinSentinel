import numpy as np
import pandas as pd

def generate_synthetic_data(n_samples=100):
    """
    Simulated GAN-based data generator
    """

    np.random.seed()

    data = pd.DataFrame({
        "amount": np.random.normal(loc=5000, scale=2000, size=n_samples).clip(10, 10000),
        "location_risk": np.random.beta(2, 2, n_samples),
        "device_trust": np.random.beta(2, 5, n_samples)
    })

    # Fraud pattern (GAN learns this distribution)
    data["is_fraud"] = (
        (data["amount"] > 6000) &
        (data["location_risk"] > 0.6) &
        (data["device_trust"] < 0.4)
    ).astype(int)

    return data


def generate_single_transaction():
    """
    Generate one fake transaction for live simulation
    """

    txn = {
        "amount": float(np.random.normal(5000, 2000)),
        "location_risk": float(np.random.rand()),
        "device_trust": float(np.random.rand())
    }

    return txn