// Usage: npm run seed          (adds only documents that are missing)
//        npm run seed:reset    (drops the seeded collections, then reseeds)
import mongoose from "mongoose";
import { MONGO_URL } from "./config.js";
import User from "./models/User.js";
import Product from "./models/Product.js";
import ProductStat from "./models/ProductStat.js";
import Transaction from "./models/Transaction.js";
import OverallStat from "./models/OverallStat.js";
import AffiliateStat from "./models/AffiliateStat.js";
import {
  dataUser,
  dataProduct,
  dataProductStat,
  dataTransaction,
  dataOverallStat,
  dataAffiliateStat,
} from "./data/index.js";

const reset = process.argv.includes("--reset");

const sets = [
  [User, dataUser],
  [Product, dataProduct],
  [ProductStat, dataProductStat],
  [Transaction, dataTransaction],
  [OverallStat, dataOverallStat],
  [AffiliateStat, dataAffiliateStat],
];

try {
  await mongoose.connect(MONGO_URL);

  for (const [Model, docs] of sets) {
    if (reset) await Model.deleteMany({});

    const existing = new Set(
      (await Model.find({}, "_id").lean()).map((d) => String(d._id))
    );
    const missing = docs.filter((d) => !existing.has(String(d._id)));
    if (missing.length > 0) await Model.insertMany(missing);

    console.log(
      `${Model.modelName}: ${missing.length} added, ${docs.length - missing.length} already present`
    );
  }
} catch (error) {
  console.error(`Seeding failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
