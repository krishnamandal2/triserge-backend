require('dotenv').config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); 
const contactRoutes = require("./routes/contactRoutes");
const sellRoutes = require("./routes/sellRoutes");

const careerRoutes = require("./routes/careerRoutes");

const app = express();


connectDB();


app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use(
  cors({
    origin: "http://localhost:3005", 
    credentials: true,
  })
);

app.use((err, req, res, next) => {
  if (err.message === "Only PDF, DOC, DOCX allowed") {
    return res.status(400).json({ success: false, message: err.message });
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ success: false, message: "File too large (Max 2MB)" });
  }

  res.status(500).json({ success: false, message: err.message });
});

app.use("/api/contact", contactRoutes);
app.use("/api/sell", sellRoutes);
app.use("/api/careers", careerRoutes);

const PORT = process.env.PORT 

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});