const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 🔥 Load Firebase Key
const serviceAccount = JSON.parse(process.env.FIREBASE_KEY);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// ✅ API 1: Sensor Data
app.post("/sensor", async (req, res) => {
  try {
    await db.collection("jalrakshak").doc("sensor").set(req.body);
    res.send("Sensor Updated");
  } catch (err) {
    console.log(err);
    res.send("Error");
  }
});

// ✅ API 2: Pump Update
app.post("/pump", async (req, res) => {
  try {
    await db.collection("jalrakshak").doc("pump").set(req.body, { merge: true });
    res.send("Pump Updated");
  } catch (err) {
    console.log(err);
    res.send("Error");
  }
});

// ✅ API 3: Get Pump Command
app.get("/pump", async (req, res) => {
  try {
    const doc = await db.collection("jalrakshak").doc("pump").get();
    res.json(doc.data());
  } catch (err) {
    console.log(err);
    res.send("Error");
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});