import random

def simulate_gnn_risk(transaction):
    """
    Simulates graph-based fraud detection (GNN-like behavior)
    Handles both boolean and integer (0/1) inputs
    """

    risk = 0
    reasons = []

    # Helper — treats both True and 1 as truthy
    def is_active(key):
        val = transaction.get(key, False)
        return val is True or val == 1

    # 🔗 Shared device across accounts
    if is_active("shared_device"):
        risk += 25
        reasons.append("Shared device across multiple accounts")

    # 🌐 Same IP used repeatedly
    if is_active("shared_ip"):
        risk += 20
        reasons.append("Multiple transactions from same IP")

    # 👥 Multiple accounts linked
    if is_active("multiple_accounts"):
        risk += 30
        reasons.append("Account linked to multiple suspicious accounts")

    # ⚡ Rapid transaction activity
    if is_active("rapid_transactions"):
        risk += 15
        reasons.append("High frequency transactions detected")

    # 🎲 Add slight randomness (real-world noise)
    risk += random.randint(0, 10)

    return {
        "gnn_risk": min(risk, 100),
        "reasons": reasons
    }