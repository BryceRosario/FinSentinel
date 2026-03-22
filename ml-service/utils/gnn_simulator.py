import random

def simulate_gnn_risk(transaction):
    """
    Simulates graph-based fraud detection (GNN-like behavior)
    """

    risk = 0
    reasons = []

    # 🔗 Shared device across accounts
    if transaction.get("shared_device", False):
        risk += 25
        reasons.append("Shared device across multiple accounts")

    # 🌐 Same IP used repeatedly
    if transaction.get("shared_ip", False):
        risk += 20
        reasons.append("Multiple transactions from same IP")

    # 👥 Multiple accounts linked
    if transaction.get("multiple_accounts", False):
        risk += 30
        reasons.append("Account linked to multiple suspicious accounts")

    # ⚡ Rapid transaction activity
    if transaction.get("rapid_transactions", False):
        risk += 15
        reasons.append("High frequency transactions detected")

    # 🎲 Add slight randomness (real-world noise)
    risk += random.randint(0, 10)

    return {
        "gnn_risk": min(risk, 100),
        "reasons": reasons
    }