import Costume from "../models/Costume.js";

export async function listCostumes(req, res, next) {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    return res.json(await Costume.find(filter).sort({ createdAt: -1 }));
  } catch (error) {
    return next(error);
  }
}

export async function getCostume(req, res, next) {
  try {
    const costume = await Costume.findById(req.params.id);
    if (!costume) return res.status(404).json({ message: "Costume not found." });
    return res.json(costume);
  } catch (error) {
    return next(error);
  }
}

export async function createCostume(req, res, next) {
  try {
    return res.status(201).json(await Costume.create(req.body));
  } catch (error) {
    return next(error);
  }
}

export async function updateCostume(req, res, next) {
  try {
    const costume = await Costume.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!costume) return res.status(404).json({ message: "Costume not found." });
    return res.json(costume);
  } catch (error) {
    return next(error);
  }
}

export async function deleteCostume(req, res, next) {
  try {
    const costume = await Costume.findByIdAndDelete(req.params.id);
    if (!costume) return res.status(404).json({ message: "Costume not found." });
    return res.json({ message: "Costume deleted." });
  } catch (error) {
    return next(error);
  }
}
