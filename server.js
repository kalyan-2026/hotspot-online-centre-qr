const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hotspot Online Centre QR Manager is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});