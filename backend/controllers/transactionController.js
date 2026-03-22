import axios from "axios";
import Transaction from "../models/Transaction.js";

// -------------------------------
// 🔥 CREATE TRANSACTION
// -------------------------------
export const createTransaction = async (req, res) => {
  try {
    const { amount, location, device, riskScore, isFraud } = req.body;

    if (!amount) {
      return res.status(400).json({
        error: "Amount is required",
      });
    }

    const newTransaction = new Transaction({
      amount,
      location,
      device,
      riskScore,
      isFraud,
    });

    await newTransaction.save();

    res.status(201).json({
      message: "Transaction saved",
      data: newTransaction,
    });

  } catch (error) {
    console.error("❌ Error in createTransaction:", error.message);

    res.status(500).json({
      error: "Failed to save transaction",
    });
  }
};


// -------------------------------
// 🔥 GET ALL TRANSACTIONS
// -------------------------------
export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: transactions.length,
      data: transactions,
    });

  } catch (error) {
    console.error("❌ Error in getTransactions:", error.message);

    res.status(500).json({
      error: "Failed to fetch transactions",
    });
  }
};


// -------------------------------
// 🔥 ANALYZE (CALL ML SERVICE)
// -------------------------------
export const analyzeTransaction = async (req, res) => {
  try {
    const transaction = req.body;

    const mlResponse = await axios.post(
      "http://127.0.0.1:5001/predict",
      transaction
    );

    res.json({
      success: true,
      data: mlResponse.data,
    });

  } catch (error) {
    console.error("❌ ML Error:", error.message);

    res.status(500).json({
      success: false,
      message: "ML service failed",
    });
  }
};


// -------------------------------
// 🔥 GAN GENERATION
// -------------------------------
export const generateTransaction = async (req, res) => {
  try {
    const response = await axios.get(
      "http://127.0.0.1:5001/generate"
    );

    res.json(response.data);

  } catch (error) {
    console.error("❌ GAN Error:", error.message);

    res.status(500).json({
      message: "GAN generation failed",
    });
  }
};