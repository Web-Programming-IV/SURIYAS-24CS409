import ContactMessage from "../models/ContactMessage.js";

export async function createContactMessage(req, res, next) {
  try {
    const { name, email, message } = req.body;
    if (!name?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "") ||
      !message?.trim() || message.trim().length < 10) {
      return res.status(400).json({ message: "Please enter your name, a valid email, and a message of at least 10 characters." });
    }
    await ContactMessage.create({ name: name.trim(), email: email.trim().toLowerCase(), message: message.trim() });
    return res.status(201).json({ message: "Your note is with our studio. We’ll be in touch soon." });
  } catch (error) {
    return next(error);
  }
}
