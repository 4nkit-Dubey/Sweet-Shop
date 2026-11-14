import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    image1: { type: String, required: true },
    image2: { type: String, required: true },
    image3: { type: String, required: true },
    image4: { type: String, required: true },
    description: { type: String, required: true },
    // `price` is the lowest option price used by product listings. `basePrice`
    // is the admin-entered unit price (per piece or per kilogram).
    price: { type: Number, required: true },
    basePrice: { type: Number, required: true },
    sellingType: { type: String, enum: ["pieces", "weight"], required: true },
    prices: {
      type: [{ size: { type: String, required: true }, price: { type: Number, required: true } }],
      required: true,
    },
    category: { type: String, required: true },
    subCategory: { type: String, required: true },
    quantity: { type: [String], required: true },
    date: { type: Number, required: true },
    bestSeller: { type: Boolean, default: false },
  }, { timestamps: true }
)

const Product = mongoose.model("Product", productSchema);

export default Product;
