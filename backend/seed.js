require("dotenv").config();
const mongoose = require("mongoose");
const Item = require("./models/Item");
const items = require("./data");

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/gem_museum");
    await Item.deleteMany({});
    const created = await Item.insertMany(items);
    console.log(`Seeded ${created.length} items (bookings are not touched).`);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();