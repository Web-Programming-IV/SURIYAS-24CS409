import CustomDesign from "../models/CustomDesign.js";

const categories = ["Traditional Costumes", "Western Wear", "Party Wear", "Wedding Costumes", "Dance Costumes", "Custom Costumes"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL", "Custom measurements"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createDesign(req, res, next) {
  try {
    const { customerName, email, category, size, color, designDescription } = req.body;
    if (!customerName?.trim() || !emailPattern.test(email || "") || !categories.includes(category) ||
      !sizes.includes(size) || !color?.trim() || !designDescription?.trim() || designDescription.trim().length < 10) {
      return res.status(400).json({ message: "Please complete every field with a valid email and at least 10 characters of design detail." });
    }
    const design = await CustomDesign.create({
      customerName: customerName.trim(), email: email.trim().toLowerCase(), category, size,
      color: color.trim(), designDescription: designDescription.trim(), user: req.user?.id || null
    });
    return res.status(201).json({ message: "Your design request has been received.", design });
  } catch (error) {
    return next(error);
  }
}

export async function listMyDesigns(req, res, next) {
  try {
    return res.json(await CustomDesign.find({ user: req.user.id }).sort({ createdAt: -1 }));
  } catch (error) {
    return next(error);
  }
}
