const express = require("express");
const userRouter = require("./routes/users");

const app = express();
const PORT = 8000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/api/users", userRouter);

// Home Route
app.get("/", (req, res) => {
  res.send("REST API Running...");
});

// Server
app.listen(PORT, () => {
  console.log(`Server started at PORT: ${PORT}`);
});
