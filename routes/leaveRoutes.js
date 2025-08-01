// backend/routes/leaveRoutes.js
const express = require("express");
const router = express.Router();
const { getLeaves, applyLeave } = require("../controllers/leaveController");

router.get("/", getLeaves);
router.post("/", applyLeave);

module.exports = router;
