// controllers/spotify.controller.js
import spotifyApi, { refreshAccessToken } from "../config/spotify.config.js";

const ensureToken = async () => {
  await refreshAccessToken();
};

// 🎵 Top 10 Tracks
export const getTopTracks = async (req, res) => {
  try {
    await ensureToken();
    const data = await spotifyApi.getMyTopTracks({ limit: 10 });
    const tracks = data.body.items.map((track) => ({
      name: track.name,
      artists: track.artists.map((a) => a.name).join(", "),
      album: track.album.name,
      uri: track.uri,
    }));
    res.json({ top_tracks: tracks });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch top tracks", details: err.message });
  }
};

// 🎧 Currently Playing
export const getNowPlaying = async (req, res) => {
  try {
    await ensureToken();
    const data = await spotifyApi.getMyCurrentPlayingTrack();
    if (!data.body || !data.body.item) return res.json({ message: "No song currently playing" });

    const track = data.body.item;
    res.json({
      name: track.name,
      artists: track.artists.map((a) => a.name).join(", "),
      album: track.album.name,
      is_playing: data.body.is_playing,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch now playing", details: err.message });
  }
};

// 👨‍🎤 Followed Artists
export const getFollowedArtists = async (req, res) => {
  try {
    await ensureToken();
    const data = await spotifyApi.getFollowedArtists({ limit: 10 });
    const artists = data.body.artists.items.map((artist) => ({
      name: artist.name,
      genres: artist.genres,
      followers: artist.followers.total,
    }));
    res.json({ followed_artists: artists });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch followed artists", details: err.message });
  }
};

// ⏸️ Pause Playback
export const pausePlayback = async (req, res) => {
  try {
    await ensureToken();
    await spotifyApi.pause();
    res.json({ message: "Playback paused" });
  } catch (err) {
    res.status(500).json({ error: "Failed to pause playback", details: err.message });
  }
};

// ▶️ Play Track
export const playTrack = async (req, res) => {
  const { uri } = req.body;
  if (!uri) return res.status(400).json({ error: "Track URI required" });

  try {
    await ensureToken();
    await spotifyApi.play({ uris: [uri] });
    res.json({ message: `Playing track: ${uri}` });
  } catch (err) {
    res.status(500).json({ error: "Failed to play track", details: err.message });
  }
};
