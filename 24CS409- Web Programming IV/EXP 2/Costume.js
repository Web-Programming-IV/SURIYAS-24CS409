import mongoose from "mongoose";

const costumeSchema = new mongoose.Schema(
  {
    costumeName: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Traditional Costumes", "Western Wear", "Party Wear", "Wedding Costumes", "Dance Costumes", "Custom Costumes"]
    },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    size: { type: [String], default: ["XS", "S", "M", "L", "XL"] },
    color: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model("Costume", costumeSchema);
