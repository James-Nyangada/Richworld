const mongoose = require("mongoose");

const PackageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
    },
    duration: {
      type: String, // e.g., "3-days", "custom"
      default: "custom",
    },
    category: {
      type: String, // e.g., "adventure", "relaxation"
      default: "safari",
    },
    price: {
      type: Number,
      required: true,
    },
    images: [
      {
        type: String, // Cloudinary URLs
      },
    ],
    inclusions: {
      type: [String],
      default: [],
    },
    exclusions: {
      type: [String],
      default: [],
    },
    hotels: [
      {
        name: { type: String },
        price: { type: Number },
      },
    ],
    itinerary: [
      {
        day: { type: String },
        plan: { type: String },
      },
    ],
    specialNotes: {
      type: String,
    },
    // Short marketing description shown in the overview and meta description
    description: {
      type: String,
      trim: true,
    },
    // "From" price for international (non-resident) visitors, in USD per person.
    // `price` stays the resident "from" price in KES.
    priceUSD: {
      type: Number,
    },
    // Number of days; when empty the site derives it from `duration` (e.g. "3-days")
    days: {
      type: Number,
    },
    // Mark the best-selling trips that should be shown first on the homepage
    featured: {
      type: Boolean,
      default: false,
    },
    // The client's rate table. Each row is a per-person price for one season,
    // group size range and accommodation level.
    rates: [
      {
        season: { type: String, trim: true }, // e.g. "High season"
        months: { type: [Number], default: [] }, // 1-12; empty = all year
        minPax: { type: Number, default: 1 },
        maxPax: { type: Number, default: 99 },
        tier: {
          type: String,
          enum: ["budget", "midrange", "luxury"],
          default: "midrange",
        },
        residentKES: { type: Number }, // per person, Kenya residents
        nonResidentUSD: { type: Number }, // per person, international visitors
      },
    ],
    faqs: [
      {
        question: { type: String, trim: true },
        answer: { type: String, trim: true },
      },
    ],
    status: {
      type: String,
      enum: ["draft", "published", "active", "inactive"],
      default: "published",
    },
    slug: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  { timestamps: true }
);

// Pre-save hook to create slug from name
PackageSchema.pre('save', function(next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

module.exports = mongoose.model("Package", PackageSchema);
