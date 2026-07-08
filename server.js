require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hotspot Online Centre QR Manager");
});

app.get("/test", (req, res) => {
        res.send("MongoDB is working!");
    });
    
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});