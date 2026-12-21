import "dotenv/config";
import { connectDB } from "./config/db.js";
import Costume from "./models/Costume.js";

const samples = [
  {
    costumeName: "Temple Bloom",
    category: "Traditional Costumes",
    description: "A hand-finished silk ensemble inspired by timeless South Indian craft.",
    price: 189,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    color: ["Ivory", "Gold", "Rose"]
  },
  {
    costumeName: "Midnight Muse",
    category: "Western Wear",
    description: "Sculpted tailoring and a fluid silhouette for after-dark moments.",
    price: 220,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
    color: ["Black", "Wine"]
  },
  {
    costumeName: "Golden Hour",
    category: "Party Wear",
    description: "A luminous statement piece made for the dance floor and beyond.",
    price: 165,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    color: ["Gold", "Champagne"]
  },
  {
    costumeName: "The Heirloom",
    category: "Wedding Costumes",
    description: "Romantic couture details, finished with a modern, graceful fit.",
    price: 490,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85",
    color: ["Ivory", "Blush"]
  },
  {
    costumeName: "Rhythm in Motion",
    category: "Dance Costumes",
    description: "Expressive movement, vivid color, and performance-ready comfort.",
    price: 145,
    image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1000&q=85",
    color: ["Cobalt", "Ruby"]
  },
  {
    costumeName: "Made for You",
    category: "Custom Costumes",
    description: "A considered custom silhouette, created around your own point of view.",
    price: 275,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
    color: ["On request"]
  }
];

try {
  await connectDB();
  const existing = await Costume.countDocuments();
  if (existing === 0) {
    await Costume.insertMany(samples);
    console.log("Sample collection added.");
  } else {
    console.log(`Seed skipped: ${existing} costume(s) already exist.`);
  }
  process.exit(0);
} catch (error) {
  console.error("Could not seed costumes:", error.message);
  process.exit(1);
}
