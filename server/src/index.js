import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health" , (req,res) =>{
    res.json({
        status: "success",
        message: "2AM CLUB API is awake",
    });
});

app.listen(PORT, () => {
    console.log(`2AM CLUB api running on http://localhost:${PORT}`);
});