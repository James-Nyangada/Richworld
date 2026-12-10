const mongoose = require("mongoose")
const { v4: uuidv4 } = require("uuid")

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      default: () => "BOOK-" + uuidv4().slice(0, 8).toUpperCase(),
      unique: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    selectedPackage: {
      type: String,
      required: true,
      ref: "Package", // refers to Package name
    },
    numberOfAdults: {
      type: Number,
      required: true,
    },
    numberOfChildren: {
      type: Number,
      default: 0,
    },
    // Exact dates are optional: quote requests only ask for a travel month
    travelStartDate: {
      type: Date,
    },
    travelEndDate: {
      type: Date,
    },
    travelMonth: {
      type: String, // "YYYY-MM"
    },
    packageSlug: {
      type: String,
    },
    residency: {
      type: String,
      enum: ["resident", "non-resident"],
    },
    budgetTier: {
      type: String,
      enum: ["budget", "midrange", "luxury"],
    },
    estimateLow: {
      type: Number,
    },
    estimateHigh: {
      type: Number,
    },
    estimateCurrency: {
      type: String, // "KES" | "USD"
    },
    leadId: {
      type: String, // links back to the partial quote (Lead) this booking came from
    },
    specialRequests: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    paymentMethod: {
      type: String, // 'M-Pesa', 'Card'
    },
    amount: {
      type: Number,
    },
    pesapalTrackingId: {
      type: String,
    },
    paystackReference: {
      type: String,
    },
  },
  { timestamps: true }
)

const Booking = mongoose.model("Booking", bookingSchema)

module.exports = Booking
