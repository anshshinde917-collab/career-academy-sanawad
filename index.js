
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let inquiries = [];

app.post("/api/inquiry", (req, res) => {
  const inquiry = { id: uuidv4(), ...req.body, submittedAt: new Date() };
  inquiries.push(inquiry);
  res.json({ success: true });
});

app.get("/api/admin/inquiries", (req, res) => {
  res.json(inquiries);
});

app.listen(5000, () => console.log("Server running on port 5000"));
