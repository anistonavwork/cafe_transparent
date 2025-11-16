import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    sku: { type: String },       // optional future use
    name: { type: String },      // resolved human name if you want
    id:  { type: String, required: true }, // e.g., "espresso"
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    cafe:     { type: String, default: "Aniston Cafe", index: true },
    items:    { type: [OrderItemSchema], required: true, validate: v => v.length > 0 },
    quantity: { type: Number, default: 1, min: 1, max: 99 },
    status:   { type: String, default: "PLACED", enum: ["PLACED", "PREPARING", "READY", "COMPLETED", "CANCELLED"] },
  },
  { timestamps: true }
);

// Clean JSON output
OrderSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    return ret;
  }
});

export const Order = mongoose.model("Order", OrderSchema);
