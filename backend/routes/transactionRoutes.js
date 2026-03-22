import express from "express";
import {
  createTransaction,
  getTransactions,
} from "../controllers/transactionController.js";

import {
  analyzeTransaction,
  generateTransaction
} from "../controllers/transactionController.js";

const router = express.Router();

router.post("/transaction", createTransaction);
router.get("/transactions", getTransactions);
router.post("/analyze", analyzeTransaction);
router.get("/generate", generateTransaction);
export default router;