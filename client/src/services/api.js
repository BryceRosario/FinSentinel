import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// 🔐 AUTH
export const signupUser = (data) =>
  API.post("/auth/signup", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

// 💳 TRANSACTIONS
export const getTransactions = () =>
  API.get("/transactions/transactions");

export const createTransaction = (data) =>
  API.post("/transactions/transaction", data);

// 🤖 ML
export const analyzeTransaction = (data) =>
  API.post("/transactions/analyze", data);

export const generateTransaction = () =>
  API.get("/transactions/generate");