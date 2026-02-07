const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// 🔥 ADD THIS LINE (cache disable) — routes se pehle
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/chat", require("./routes/chat.routes"));

app.listen(5000, () => console.log("Server running on 5000"));
