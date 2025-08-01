// backend/server.js
const express = require("express");
const cors = require("cors");
const leaveRoutes = require("./routes/leaveRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/leaves", leaveRoutes);

app.listen(3001, () => {
  console.log("Backend server running on http://localhost:3001");
});
