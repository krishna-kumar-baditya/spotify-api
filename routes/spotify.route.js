// routes/spotify.route.js
import express from "express";
import spotifyApi from "../config/spotify.config.js";
import {
  getTopTracks,
  getNowPlaying,
  getFollowedArtists,
  pausePlayback,
  playTrack,
} from "../controllers/spotify.controller.js";

const router = express.Router();

/* 🎯 Spotify API Functional Routes */
router.get("/top-tracks", getTopTracks);
router.get("/now-playing", getNowPlaying);
router.get("/followed-artists", getFollowedArtists);
router.put("/pause", pausePlayback);
router.put("/play", playTrack);

/* 🔐 Login and Callback Routes for OAuth */
router.get("/login", (req, res) => {
  const scopes = [
    "user-read-private",
    "user-read-email",
    "user-read-playback-state",
    "user-modify-playback-state",
    "user-top-read",
    "user-follow-read",
  ];
  const authorizeURL = spotifyApi.createAuthorizeURL(scopes);
  console.log(authorizeURL);
  
  res.redirect(authorizeURL);
});

router.get("/callback", async (req, res) => {
  const code = req.query.code;
  try {
    const data = await spotifyApi.authorizationCodeGrant(code);
    res.json({
      access_token: data.body.access_token,
      refresh_token: data.body.refresh_token,
      expires_in: data.body.expires_in,
    });
  } catch (err) {
    res.status(400).json({ error: "Callback error", details: err.message });
  }
});

export default router;
