const express = require("express");
const router = express.Router();
const { saveLead, getLeads } = require("../controllers/leadController");
const auth = require("../middleware/authMiddleware");

// Public: the booking form saves progress here
router.post("/", saveLead);
// Admin only: leads contain visitors' contact details
router.get("/", auth, getLeads);

module.exports = router;
