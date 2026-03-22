import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    amount: Number,
    location: String,
    device: String,
    isFraud: Boolean,
    riskScore: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);