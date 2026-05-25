const Transaction = require("../models/Transaction");
const asyncHandler = require("../utils/asyncHandler");

const getTransactions = asyncHandler(async (req, res) => {
  const { category, type, search, startDate, endDate } = req.query;
  const filter = { user: req.user._id };

  if (category && category !== "All") filter.category = category;
  if (type && type !== "All") filter.type = type;
  if (search) filter.description = { $regex: search, $options: "i" };
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  const transactions = await Transaction.find(filter).sort({ date: -1 });
  res.json({ transactions });
});

const createTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.create({
    ...req.body,
    user: req.user._id,
  });

  res.status(201).json({ transaction });
});

const updateTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  res.json({ transaction });
});

const deleteTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  res.json({ message: "Transaction deleted" });
});

module.exports = {
  createTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
};

