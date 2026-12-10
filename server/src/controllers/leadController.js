const Lead = require("../models/Lead");

const ALLOWED_FIELDS = [
  "email",
  "fullName",
  "phone",
  "selectedPackage",
  "packageSlug",
  "travelMonth",
  "numberOfAdults",
  "numberOfChildren",
  "residency",
  "budgetTier",
  "estimateLow",
  "estimateHigh",
  "estimateCurrency",
  "lastStep",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// @desc Create or update a partial quote (called from the booking form)
exports.saveLead = async (req, res) => {
  try {
    const { clientId } = req.body || {};
    if (!clientId || typeof clientId !== "string" || clientId.length > 100) {
      return res.status(400).json({ message: "clientId is required" });
    }
    if (!req.body.email || !EMAIL_RE.test(String(req.body.email))) {
      return res.status(400).json({ message: "A valid email is required" });
    }

    const update = {};
    for (const key of ALLOWED_FIELDS) {
      if (req.body[key] !== undefined && req.body[key] !== "") update[key] = req.body[key];
    }

    // Never downgrade a submitted lead back to partial
    const lead = await Lead.findOneAndUpdate(
      { clientId },
      { $set: update, $setOnInsert: { clientId, status: "partial" } },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ ok: true, id: lead._id });
  } catch (error) {
    console.error("Save lead failed:", error.message);
    res.status(500).json({ message: "Could not save progress" });
  }
};

// @desc List leads (admin)
exports.getLeads = async (req, res) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const leads = await Lead.find(filter).sort({ updatedAt: -1 }).limit(500);
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: "Error fetching leads" });
  }
};
