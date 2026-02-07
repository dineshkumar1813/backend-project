const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json()); // parse JSON body

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  console.log("Login API is running 🚀");
  res.send("Login API is running 🚀");
});

module.exports = app;