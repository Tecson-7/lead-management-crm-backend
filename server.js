const express = require("express");
const cors = require("cors");

const db = require("./config/db");

const leadRoutes = require("./routes/LeadRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/leads", leadRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Lead CRM Backend Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});