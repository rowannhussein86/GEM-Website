const mongoose = require("mongoose");

const CATEGORIES = ["Treasures", "Statues", "Jewelry", "Funerary"];

// Main collection: the artifacts shown on the website
const itemSchema = new mongoose.Schema(
  {
    no:       { type: Number },                                   // old numeric id (used by timeline.js)
    name:     { type: String, required: [true, "name is required"], trim: true },
    category: { type: String, required: [true, "category is required"], enum: { values: CATEGORIES, message: "category must be one of: " + CATEGORIES.join(", ") } },
    period:   { type: String, required: [true, "period is required"], trim: true },
    img:      { type: String, required: [true, "img is required"], trim: true },   // e.g. assets/images/ramses-ii.jpg
    pos:      { type: String, default: "center" },                // CSS object-position for the image
    short:    { type: String, required: [true, "short is required"], trim: true },
    desc:     { type: String, required: [true, "desc is required"], trim: true },
    material: { type: String, default: "" },
    meaning:  { type: String, default: "" },
    src:      { type: String, default: "" }                       // link to the official record
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
module.exports.CATEGORIES = CATEGORIES;