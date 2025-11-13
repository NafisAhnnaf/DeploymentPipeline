import express from "express";
import cors from "cors";
const PORT = 8005;
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Hello World" });
});
app.use(cors());
app.get("/health", (req, res) => {
  res.json({ message: "App running properly" });
});
app.listen(PORT, (error) => {
  console.log(`Server started at port ${PORT}`);
});
