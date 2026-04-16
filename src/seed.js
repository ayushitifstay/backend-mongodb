require("dotenv").config();
const mongoose = require("mongoose");
const TiffinPlan = require("./models/tiffinPlan.model");

mongoose.connect(process.env.MONGODB_URI);

const seedData = [
  {
    name: "Veg Basic Plan",
    mealType: "veg",
    pricePerDay: 100,
    planTypes: ["daily"]
  },
  {
    name: "Non-Veg Premium",
    mealType: "non-veg",
    pricePerDay: 180,
    planTypes: ["weekly"]
  },
  {
    name: "Family Combo",
    mealType: "both",
    pricePerDay: 250,
    planTypes: ["monthly"]
  }
];

const seed = async () => {
  await TiffinPlan.deleteMany();
  await TiffinPlan.insertMany(seedData);

  console.log("Data seeded");
  process.exit();
};

seed();