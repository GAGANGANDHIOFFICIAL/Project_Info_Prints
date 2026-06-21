require("dotenv").config();

const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");

const app = express();

// CORS PEHLE
app.use(cors({
 origin: "http://13.207.2.19:5173",
 methods: ["GET","POST"],
 credentials: true
}));

app.use(express.json());

console.log("Starting server...");

// Mongo
mongoose
.connect(process.env.MONGO_URI)
.then(()=>{
 console.log("✅ Mongo Connected");
})
.catch((err)=>{
 console.log("❌ Mongo Error:", err.message);
});

// Root
app.get("/", (req,res)=>{
 res.send("Backend Running");
});

// Routes
app.use(
 "/api/pdf",
 require("./routes/pdfRoutes")
);

// Server
app.listen(5000,"0.0.0.0",()=>{
 console.log("🚀 Server running on port 5000");
});
