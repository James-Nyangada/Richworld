const mongoose = require("mongoose");

// A quote that a visitor started on the website. Saved as soon as the visitor
// types a valid email, so the enquiry is kept even if they never press submit.
const LeadSchema = new mongoose.Schema(
  {
    clientId: { type: String, required: true, unique: true, index: true },
    email: { type: String, trim: true, lowercase: true },
    fullName: { type: String, trim: true },
    phone: { type: String, trim: true },
    selectedPackage: { type: String, trim: true },
    packageSlug: { type: String, trim: true },
    travelMonth: { type: String },
    numberOfAdults: { type: Number },
    numberOfChildren: { type: Number },
    residency: { type: String },
    budgetTier: { type: String },
    estimateLow: { type: Number },
    estimateHigh: { type: Number },
    estimateCurrency: { type: String },
    lastStep: { type: Number },
    status: {
      type: String,
      enum: ["partial", "submitted"],
      default: "partial",
    },
    bookingId: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", LeadSchema);
