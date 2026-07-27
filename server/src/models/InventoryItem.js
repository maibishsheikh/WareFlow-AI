import mongoose from "mongoose";

const inventoryItemSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: String,
    zone: String,
    stock: Number,
    capacity: Number,
    safetyStock: Number,
    unitWeight: Number,
    leadTimeDays: Number,
    supplier: String,
    demandHistory: [Number]
  },
  { timestamps: true }
);

export const InventoryItem = mongoose.model("InventoryItem", inventoryItemSchema);
