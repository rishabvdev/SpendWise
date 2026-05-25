const express = require("express");
const {
  createTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} = require("../controllers/transactionController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(protect, getTransactions).post(protect, createTransaction);
router.route("/:id").put(protect, updateTransaction).delete(protect, deleteTransaction);

module.exports = router;

