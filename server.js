const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, "data");

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/data/:syncId", (req, res) => {
  const file = path.join(DATA_DIR, req.params.syncId + ".json");
  if (!fs.existsSync(file)) return res.json({});
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf-8"));
    res.json(data);
  } catch { res.json({}); }
});

app.post("/api/data/:syncId", (req, res) => {
  const file = path.join(DATA_DIR, req.params.syncId + ".json");
  fs.writeFileSync(file, JSON.stringify(req.body), "utf-8");
  res.json({ ok: true });
});

app.listen(PORT, () => console.log("Server on " + PORT));
