import mongoose from "mongoose";

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model("ContactMessage", contactMessageSchema);
