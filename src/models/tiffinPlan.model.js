const mongoose = require("mongoose");

const TiffinPlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 3
  },
  providerId: {
    type: String
  },
  mealType: {
    type: String,
    enum: ["veg", "non-veg", "both"],
    required: true
  },
  description: {
    type: String,
    maxlength: 500
  },
  pricePerDay: {
    type: Number,
    required: true,
    min: 0
  },
  planTypes: {
    type: [String],
    enum: ["daily", "weekly", "monthly"],
    validate: {
      validator: function (arr) {
        return arr.length > 0;
      },
      message: "At least one plan type required"
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("TiffinPlan", TiffinPlanSchema);