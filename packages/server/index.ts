import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("hello hlaing min than");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
