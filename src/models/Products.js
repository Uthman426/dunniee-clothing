import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    description: String,
    images: [String],
    slug: { type: String, unique: true },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category"
    },

    isJustIn: { type: Boolean, default: false }

  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);