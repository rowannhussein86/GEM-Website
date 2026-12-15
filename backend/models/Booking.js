const mongoose = require("mongoose");

const VISIT_TYPES = ["General admission", "Guided tour", "School group"];

// Second collection: created by the visitor from booking.html
const bookingSchema = new mongoose.Schema(
  {
    name:      { type: String, required: [true, "name is required"], trim: true, minlength: [2, "name is too short"] },
    email:     { type: String, required: [true, "email is required"], trim: true, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "email is not valid"] },
    phone:     { type: String, required: [true, "phone is required"], trim: true, match: [/^[+\d][\d\s-]{6,}$/, "phone is not valid"] },
    count:     { type: Number, required: [true, "count is required"], min: [1, "count must be between 1 and 20"], max: [20, "count must be between 1 and 20"] },
    date:      { type: String, required: [true, "date is required"], match: [/^\d{4}-\d{2}-\d{2}$/, "date must look like YYYY-MM-DD"] },
    visitType: { type: String, enum: { values: VISIT_TYPES, message: "visitType must be one of: " + VISIT_TYPES.join(", ") }, default: "General admission" },
    notes:     { type: String, default: "", trim: true },
    status:    { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" }
  },
  { timestamps: true }
);

// Ticket reference shown to the visitor, e.g. GEM-3F9A1C
bookingSchema.virtual("ref").get(function () {
  return "GEM-" + String(this._id).slice(-6).toUpperCase();
});
bookingSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Booking", bookingSchema);
module.exports.VISIT_TYPES = VISIT_TYPES;