const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const createRoutes = require("./routes/createRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/movieBookingDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/create", createRoutes);
app.use("/analytics", analyticsRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
