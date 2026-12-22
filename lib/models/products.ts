import mongoose, { Schema, type Model } from "mongoose";
import type { ProductRecord } from "@/types/product";

const productSchema = new Schema<ProductRecord>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: "UserModel", required: true },
    image: { type: String, required: true },
  },

  { timestamps: true },
);

const ProductModel: Model<ProductRecord> =
  (mongoose.models.Product as Model<ProductRecord>) ||
  mongoose.model<ProductRecord>("Product", productSchema);

export default ProductModel;
