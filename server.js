require("dotenv").config();

const express = require("express");
const connectDB = require("./config/database");

const app = express();


app.use(express.json());


connectDB();


const tiffinRoutes = require("./src/routes/tiffin.routes");
app.use("/api/tiffin", tiffinRoutes);


app.get("/api/status", (req, res) => {
  res.json({
    status: "OK",
    time: new Date()
  });
});


app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});