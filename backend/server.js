import express from "express";
import cors from "cors";
import fs from "fs";

const products = JSON.parse(fs.readFileSync("./data/products.json", "utf-8"));


const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/products", (req, res) => res.json(products));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
