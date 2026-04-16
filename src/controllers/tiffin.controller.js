const TiffinPlan = require("../models/tiffinPlan.model");
const handleError = require("../utils/errorHandler");


exports.createPlan = async (req, res) => {
  try {
    const plan = await TiffinPlan.create(req.body);
    res.status(201).json(plan);
  } catch (err) {
    handleError(err, res);
  }
};


exports.getPlans = async (req, res) => {
  try {
    const plans = await TiffinPlan.find()
      .sort({ pricePerDay: 1 })
      .lean();

    res.json(plans);
  } catch (err) {
    handleError(err, res);
  }
};


exports.getPlanById = async (req, res) => {
  try {
    const plan = await TiffinPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(plan);
  } catch (err) {
    handleError(err, res);
  }
};


exports.updatePlan = async (req, res) => {
  try {
    const plan = await TiffinPlan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(plan);
  } catch (err) {
    handleError(err, res);
  }
};


exports.deletePlan = async (req, res) => {
  try {
    await TiffinPlan.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    handleError(err, res);
  }
};