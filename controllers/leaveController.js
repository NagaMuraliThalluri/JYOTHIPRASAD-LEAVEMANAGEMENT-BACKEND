// backend/controllers/leaveController.js
const pool = require("../models/db");

exports.getLeaves = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leaves ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.applyLeave = async (req, res) => {
  const { employee, type, from_date, to_date, reason } = req.body;

  try {
    await pool.query(
      "INSERT INTO leaves (employee, type, from_date, to_date, reason, status) VALUES ($1, $2, $3, $4, $5, 'Pending')",
      [employee, type, from_date, to_date, reason]
    );
    res.status(201).json({ message: "Leave applied successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
