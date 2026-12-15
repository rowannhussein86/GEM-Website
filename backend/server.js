// Simple back-end: Express API + MongoDB (Mongoose).
require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Item = require("./models/Item");
const Booking = require("./models/Booking");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/gem_museum";

app.use(cors());
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true, limit: "5mb" }));
// Serve the front-end too: http://localhost:5000 opens the website.
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Small helpers used by the routes below.
const isValidId = id => mongoose.Types.ObjectId.isValid(id);
const sendError = (res, status, message) => res.status(status).json({ error: message });

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

/* ---------- Items: the main collection (artifacts) ---------- */

// GET /api/items  -> all items. Optional filters: ?category=Statues&search=mask&limit=3
app.get("/api/items", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
    if (req.query.search) filter.name = { $regex: req.query.search, $options: "i" };
    let query = Item.find(filter).sort({ no: 1, createdAt: 1 });
    if (req.query.limit) query = query.limit(Number(req.query.limit));
    res.json(await query);
  } catch (err) { next(err); }
});

// GET /api/items/:id  -> one item
app.get("/api/items/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return sendError(res, 400, "Invalid id");
    const item = await Item.findById(req.params.id);
    if (!item) return sendError(res, 404, "Item not found");
    res.json(item);
  } catch (err) { next(err); }
});

// POST /api/items  -> add an item
app.post("/api/items", async (req, res, next) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json(item);
  } catch (err) { next(err); }
});

// PUT /api/items/:id  -> edit an item
app.put("/api/items/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return sendError(res, 400, "Invalid id");
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return sendError(res, 404, "Item not found");
    res.json(item);
  } catch (err) { next(err); }
});

// DELETE /api/items/:id  -> delete an item
app.delete("/api/items/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return sendError(res, 400, "Invalid id");
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return sendError(res, 404, "Item not found");
    res.json({ message: "Item deleted" });
  } catch (err) { next(err); }
});

/* ---------- Bookings: the second collection (made by visitors) ---------- */

// GET /api/bookings  -> all bookings, newest first
app.get("/api/bookings", async (req, res, next) => {
  try {
    res.json(await Booking.find().sort({ createdAt: -1 }));
  } catch (err) { next(err); }
});

// POST /api/bookings  -> create a booking
app.post("/api/bookings", async (req, res, next) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (err) { next(err); }
});

// Extra routes for the admin page: change status / delete a booking.
app.put("/api/bookings/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return sendError(res, 400, "Invalid id");
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!booking) return sendError(res, 404, "Booking not found");
    res.json(booking);
  } catch (err) { next(err); }
});

app.delete("/api/bookings/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return sendError(res, 400, "Invalid id");
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return sendError(res, 404, "Booking not found");
    res.json({ message: "Booking deleted" });
  } catch (err) { next(err); }
});

/* ---------- Errors ---------- */

app.use("/api", (req, res) => sendError(res, 404, "Route not found"));

app.use((err, req, res, next) => {
  if (err.name === "ValidationError") return sendError(res, 400, Object.values(err.errors).map(e => e.message).join(", "));
  if (err.name === "CastError") return sendError(res, 400, "Invalid id");
  if (err.type === "entity.parse.failed") return sendError(res, 400, "Invalid JSON body");
  console.error(err);
  sendError(res, 500, "Server error");
});

// Connect to MongoDB, then start the server.
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });


  