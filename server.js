import express from "express";
import userRouters from "./routes/users.js";

const app = express();

app.use(express.json());

app.use("/api/users", userRouters);

app.get("/", (req, res) => {
  res.send("Api is running...");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
