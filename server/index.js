import cors from "cors";
import express from "express";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      //   add production url
    ],
    credentials: true,
  })
);

// API route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from Bcakend" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log("Server is running on", PORT));
