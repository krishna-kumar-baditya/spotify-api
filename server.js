// server.js
import express from "express";
import dotenv from "dotenv";
import spotifyRoutes from "./routes/spotify.route.js";
import { refreshAccessToken } from "./config/spotify.config.js";

dotenv.config();
const app = express();
app.use(express.json());

// Spotify routes
app.use("/spotify", spotifyRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`✅ Server running on http://127.0.0.1:${PORT}`);
  await refreshAccessToken(); // refresh token when server starts
});
