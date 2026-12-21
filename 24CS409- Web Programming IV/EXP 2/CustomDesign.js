import mongoose from "mongoose";

const customDesignSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true },
    category: { type: String, required: true },
    size: { type: String, required: true },
    color: { type: String, required: true, trim: true },
    designDescription: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model("CustomDesign", customDesignSchema);
